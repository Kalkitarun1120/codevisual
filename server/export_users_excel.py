"""Zero-dependency Microsoft Excel (.xlsx) exporter for CodeVisual users & login history.

Creates a 2-sheet .xlsx workbook:
  1. Users (one row per Google/Gmail account with plan & trial status)
  2. Login History (every individual sign-in event with IST timestamp)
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


def write_xlsx(out_path, payload):
    users = payload.get("users", []) or []
    logins = payload.get("logins", []) or []

    user_headers = [
        "User ID", "Name", "Email", "Provider", "Email Verified",
        "Sign-In Count", "First Login (IST)", "Last Login (IST)", "Last Active (IST)",
        "Plan", "Plan Expires (IST)", "Free Trials Used", "Free Trials Left",
    ]
    user_widths = [26, 22, 32, 15, 14, 14, 24, 24, 24, 12, 24, 16, 16]
    user_rows = [
        [
            u.get("uid", ""),
            u.get("displayName", ""),
            u.get("email", ""),
            u.get("provider", ""),
            "YES" if u.get("emailVerified") else "NO",
            int(u.get("signInCount", 0) or 0),
            fmt_ist(u.get("createdAt")),
            fmt_ist(u.get("lastLoginAt")),
            fmt_ist(u.get("lastActiveAt")),
            str(u.get("plan", "FREE")).upper(),
            fmt_ist(u.get("planExpiresAt")),
            int(u.get("trialsUsed", 0) or 0),
            int(u.get("trialsRemaining", 0) or 0),
        ]
        for u in users
    ]

    log_headers = ["Login Time (IST)", "Name", "Email", "Provider", "Email Verified", "User ID"]
    log_widths = [24, 22, 32, 15, 14, 26]
    log_rows = [
        [
            fmt_ist(e.get("timestamp")),
            e.get("displayName", ""),
            e.get("email", ""),
            e.get("provider", ""),
            "YES" if e.get("emailVerified") else "NO",
            e.get("uid", ""),
        ]
        for e in logins
    ]

    sheets = [
        ("Users", make_sheet_xml(user_headers, user_rows, user_widths)),
        ("Login History", make_sheet_xml(log_headers, log_rows, log_widths)),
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
        '<xf numFmtId="1" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>'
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
        raise SystemExit("Usage: export_users_excel.py <output.xlsx>")
    out_path = sys.argv[1]
    payload = json.loads(sys.stdin.read() or "{}")
    write_xlsx(out_path, payload)


if __name__ == "__main__":
    main()
