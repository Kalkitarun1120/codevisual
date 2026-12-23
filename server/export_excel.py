"""Zero-dependency Microsoft Excel (.xlsx) exporter for CodeVisual payments.

Reads JSON payload from stdin and writes a valid multi-sheet .xlsx workbook:
  1. Payments (submitted UTRs, status, dates, plan, amount, notes, reasons)
  2. Active Subscriptions (currently active paid plans)
  3. QR Orders (all generated UPI QR checkout notes)
"""
import json
import sys
import zipfile
from datetime import datetime, timezone, timedelta
from xml.sax.saxutils import escape

IST = timezone(timedelta(hours=5, minutes=30))


def fmt_ist(ts_ms):
    if not ts_ms:
        return ""
    try:
        dt = datetime.fromtimestamp(float(ts_ms) / 1000.0, tz=IST)
        return dt.strftime("%Y-%m-%d %H:%M:%S IST")
    except Exception:
        return ""


def col_letter(idx):
    out = ""
    n = idx + 1
    while n > 0:
        n, rem = divmod(n - 1, 26)
        out = chr(65 + rem) + out
    return out


def make_sheet_xml(headers, rows, col_widths):
    lines = [
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',
        '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">',
        '<sheetViews><sheetView workbookViewId="0">',
        '<pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/>',
        '</sheetView></sheetViews>',
        '<cols>',
    ]
    for i, w in enumerate(col_widths):
        lines.append(f'<col min="{i+1}" max="{i+1}" width="{w}" customWidth="1"/>')
    lines.append('</cols><sheetData>')

    # Header row (style index 1 = bold white on royal violet)
    lines.append('<row r="1" ht="24" customHeight="1">')
    for ci, h in enumerate(headers):
        ref = f"{col_letter(ci)}1"
        lines.append(f'<c r="{ref}" t="inlineStr" s="1"><is><t>{escape(str(h))}</t></is></c>')
    lines.append('</row>')

    for ri, row in enumerate(rows, start=2):
        lines.append(f'<row r="{ri}">')
        for ci, val in enumerate(row):
            ref = f"{col_letter(ci)}{ri}"
            if isinstance(val, (int, float)) and not isinstance(val, bool):
                lines.append(f'<c r="{ref}" s="2"><v>{val}</v></c>')
            else:
                text = "" if val is None else str(val)
                lines.append(f'<c r="{ref}" t="inlineStr" s="0"><is><t xml:space="preserve">{escape(text)}</t></is></c>')
        lines.append('</row>')

    lines.append('</sheetData>')
    last_col = col_letter(len(headers) - 1)
    last_row = max(1, len(rows) + 1)
    lines.append(f'<autoFilter ref="A1:{last_col}{last_row}"/>')
    lines.append('</worksheet>')
    return "\n".join(lines)


def write_xlsx(out_path, store):
    reviews = store.get("reviews", []) or []
    subs = store.get("subscriptions", {}) or {}
    orders = store.get("orders", {}) or {}

    pay_headers = [
        "Review ID", "Status", "Name", "Email", "Plan", "Amount (INR)",
        "UTR (12 digits)", "Payment Note", "Instant Access",
        "Submitted (IST)", "Reviewed (IST)", "Expires (IST)", "Rejection Reason",
    ]
    pay_widths = [16, 12, 22, 30, 10, 14, 18, 16, 14, 24, 24, 24, 24]
    pay_rows = [
        [
            r.get("id", ""),
            str(r.get("status", "")).upper(),
            r.get("name", ""),
            r.get("email", ""),
            str(r.get("plan", "")).upper(),
            round((r.get("amount", 0) or 0) / 100.0, 2),
            f"'{r.get('utr', '')}" if r.get("utr") else "",
            r.get("note", ""),
            "YES" if r.get("instantAccess") else "NO",
            fmt_ist(r.get("submittedAt")),
            fmt_ist(r.get("reviewedAt")),
            fmt_ist(r.get("expiresAt")),
            r.get("reason", ""),
        ]
        for r in reviews
    ]
    # Remove leading apostrophe for inline string — Excel keeps inlineStr as text automatically!
    for row in pay_rows:
        if isinstance(row[6], str) and row[6].startswith("'"):
            row[6] = row[6][1:]

    # Build lookup for user names/emails from orders & reviews
    user_meta = {}
    for o in orders.values():
        if o.get("uid"):
            user_meta[o["uid"]] = (o.get("name", ""), o.get("email", ""))
    for r in reviews:
        if r.get("uid"):
            user_meta[r["uid"]] = (r.get("name", ""), r.get("email", ""))

    sub_headers = ["User ID", "Name", "Email", "Plan", "UTR", "Approved By", "Start (IST)", "Expires (IST)"]
    sub_widths = [24, 22, 30, 10, 18, 28, 24, 24]
    sub_rows = [
        [
            uid,
            user_meta.get(uid, ("", ""))[0],
            user_meta.get(uid, ("", ""))[1],
            str(s.get("plan", "")).upper(),
            s.get("utr", ""),
            s.get("approvedBy", ""),
            fmt_ist(s.get("start")),
            fmt_ist(s.get("end")),
        ]
        for uid, s in subs.items()
    ]

    ord_headers = ["Payment Note", "Status", "Name", "Email", "Plan", "Amount (INR)", "UTR", "Created (IST)"]
    ord_widths = [18, 13, 22, 30, 10, 14, 18, 24]
    ord_rows = [
        [
            o.get("note", ""),
            str(o.get("status", "")).upper(),
            o.get("name", ""),
            o.get("email", ""),
            str(o.get("plan", "")).upper(),
            round((o.get("amount", 0) or 0) / 100.0, 2),
            o.get("utr", ""),
            fmt_ist(o.get("createdAt")),
        ]
        for o in sorted(orders.values(), key=lambda x: x.get("createdAt", 0), reverse=True)
    ]

    sheets = [
        ("Payments", make_sheet_xml(pay_headers, pay_rows, pay_widths)),
        ("Active Subscriptions", make_sheet_xml(sub_headers, sub_rows, sub_widths)),
        ("QR Orders", make_sheet_xml(ord_headers, ord_rows, ord_widths)),
    ]

    content_types = (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
        '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'
        '<Default Extension="xml" ContentType="application/xml"/>'
        '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>'
        '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>'
        + "".join(
            f'<Override PartName="/xl/worksheets/sheet{i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>'
            for i in range(len(sheets))
        )
        + '</Types>'
    )

    root_rels = (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
        '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>'
        '</Relationships>'
    )

    workbook = (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" '
        'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">'
        '<sheets>'
        + "".join(
            f'<sheet name="{escape(name)}" sheetId="{i+1}" r:id="rId{i+1}"/>'
            for i, (name, _) in enumerate(sheets)
        )
        + '</sheets></workbook>'
    )

    wb_rels = (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
        + "".join(
            f'<Relationship Id="rId{i+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet{i+1}.xml"/>'
            for i in range(len(sheets))
        )
        + f'<Relationship Id="rId{len(sheets)+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>'
        + '</Relationships>'
    )

    styles = (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'
        '<fonts count="2">'
        '<font><sz val="11"/><name val="Calibri"/><color rgb="FF111111"/></font>'
        '<font><b/><sz val="11"/><name val="Calibri"/><color rgb="FFF8F6FC"/></font>'
        '</fonts>'
        '<fills count="3">'
        '<fill><patternFill patternType="none"/></fill>'
        '<fill><patternFill patternType="gray125"/></fill>'
        '<fill><patternFill patternType="solid"><fgColor rgb="FF7654B8"/><bgColor indexed="64"/></patternFill></fill>'
        '</fills>'
        '<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>'
        '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>'
        '<cellXfs count="3">'
        '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>'
        '<xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment vertical="center"/></xf>'
        '<xf numFmtId="4" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>'
        '</cellXfs>'
        '</styleSheet>'
    )

    with zipfile.ZipFile(out_path, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        zf.writestr("[Content_Types].xml", content_types)
        zf.writestr("_rels/.rels", root_rels)
        zf.writestr("xl/workbook.xml", workbook)
        zf.writestr("xl/_rels/workbook.xml.rels", wb_rels)
        zf.writestr("xl/styles.xml", styles)
        for i, (_, xml) in enumerate(sheets):
            zf.writestr(f"xl/worksheets/sheet{i+1}.xml", xml)


def main():
    if len(sys.argv) < 2:
        raise SystemExit("Usage: export_excel.py <output.xlsx>")
    out_path = sys.argv[1]
    payload = json.loads(sys.stdin.read() or "{}")
    write_xlsx(out_path, payload)


if __name__ == "__main__":
    main()
