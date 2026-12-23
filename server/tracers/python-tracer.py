"""CodeLens Python step-by-step execution tracer."""
import collections
import io
import json
import os
import sys
import traceback
import types

MAX_STEPS = 400
MAX_OUTPUT = 50000
MAX_ITEMS = 100
MAX_BUDGET = 2000


def _short_type(val):
    t = type(val)
    if t is list:
        return "list"
    if t is dict:
        return "dict"
    if t is set:
        return "set"
    if t is frozenset:
        return "frozenset"
    if t is tuple:
        return "tuple"
    if t is collections.deque:
        return "deque"
    return t.__name__


def _format_primitive(val):
    if val is None:
        return "None"
    if isinstance(val, bool):
        return "True" if val else "False"
    if isinstance(val, (int, float, complex)):
        return repr(val)
    if isinstance(val, str):
        s = val if len(val) <= 120 else val[:117] + "..."
        return json.dumps(s, ensure_ascii=False)
    if isinstance(val, bytes):
        s = repr(val)
        return s if len(s) <= 120 else s[:117] + "..."
    return None


class _Serializer:
    def __init__(self):
        self.seen = {}
        self.heap = []
        self.budget = MAX_BUDGET

    def encode(self, val):
        prim = _format_primitive(val)
        if prim is not None:
            return prim
        if isinstance(val, (types.ModuleType, types.FunctionType, types.BuiltinFunctionType, types.MethodType, type)):
            return None  # Skip modules/functions/classes from cluttering variable view
        oid = id(val)
        if oid in self.seen:
            return self.seen[oid]
        if self.budget <= 0 or len(self.heap) >= 120:
            return repr(val)[:80]
        idx = len(self.heap)
        self.seen[oid] = idx
        self.heap.append(["object", "", [], 0])
        self.heap[idx] = self._encode_obj(val)
        return idx

    def _encode_item(self, val):
        self.budget -= 1
        prim = _format_primitive(val)
        if prim is not None:
            return prim
        if isinstance(val, (types.ModuleType, types.FunctionType, types.BuiltinFunctionType, types.MethodType, type)):
            return f"<{type(val).__name__}>"
        oid = id(val)
        if oid in self.seen:
            return self.seen[oid]
        if self.budget <= 0 or len(self.heap) >= 120:
            return repr(val)[:80]
        idx = len(self.heap)
        self.seen[oid] = idx
        self.heap.append(["object", "", [], 0])
        self.heap[idx] = self._encode_obj(val)
        return idx

    def _encode_obj(self, val):
        self.budget -= 1
        tname = _short_type(val)
        if isinstance(val, (list, tuple)):
            items = [self._encode_item(x) for x in list(val)[:MAX_ITEMS] if self.budget > 0]
            return ["array", tname, items, len(val)]
        if isinstance(val, collections.deque):
            items = [self._encode_item(x) for x in list(val)[:MAX_ITEMS] if self.budget > 0]
            return ["queue", tname, items, len(val)]
        if isinstance(val, (set, frozenset)):
            items = [self._encode_item(x) for x in list(val)[:MAX_ITEMS] if self.budget > 0]
            return ["set", tname, items, len(val)]
        if isinstance(val, dict):
            items = []
            for i, (k, v) in enumerate(val.items()):
                if i >= MAX_ITEMS or self.budget <= 0:
                    break
                items.append(self._encode_item(k))
                items.append(self._encode_item(v))
            return ["map", tname, items, len(val)]
        if hasattr(val, "__dict__"):
            items = []
            attrs = [(k, v) for k, v in vars(val).items() if not k.startswith("__")]
            for i, (k, v) in enumerate(attrs):
                if i >= MAX_ITEMS or self.budget <= 0:
                    break
                if isinstance(v, (types.ModuleType, types.FunctionType, types.MethodType, type)):
                    continue
                items.append(str(k))
                items.append(self._encode_item(v))
            return ["object", tname, items, len(items) // 2]
        return ["object", tname, ["value", repr(val)[:120]], 1]


class _OutputCapture(io.TextIOBase):
    def __init__(self):
        self.parts = []
        self.length = 0
        self.truncated = False

    def write(self, s):
        if not s:
            return 0
        if self.length >= MAX_OUTPUT:
            self.truncated = True
            return len(s)
        rem = MAX_OUTPUT - self.length
        chunk = s[:rem]
        self.parts.append(chunk)
        self.length += len(chunk)
        if len(s) > rem:
            self.truncated = True
        return len(s)

    def flush(self):
        pass

    def getvalue(self):
        text = "".join(self.parts)
        if self.truncated:
            text += "\n… Output truncated"
        return text


def run_traced(source_path, stdin_text, trace_mode):
    with open(source_path, "r", encoding="utf-8") as f:
        source = f.read()
    lines = source.splitlines()
    code_obj = compile(source, source_path, "exec")

    capture = _OutputCapture()
    orig_stdout = sys.stdout
    orig_stdin = sys.stdin
    sys.stdout = capture
    sys.stdin = io.StringIO(stdin_text or "")

    frames = []
    limited = False
    error_msg = ""
    warning_msg = ""
    call_stack = []

    def record_step(frame, action):
        nonlocal limited
        if not trace_mode or limited:
            return
        if len(frames) >= MAX_STEPS:
            limited = True
            return
        lineno = frame.f_lineno
        code_line = lines[lineno - 1].strip() if 1 <= lineno <= len(lines) else ""
        ser = _Serializer()
        var_list = []
        for name, val in frame.f_locals.items():
            if name.startswith("__") and name.endswith("__"):
                continue
            enc = ser.encode(val)
            if enc is None:
                continue
            var_list.append({
                "name": str(name),
                "type": _short_type(val),
                "value": enc,
            })
        calls = list(call_stack) if call_stack else ["main"]
        frames.append({
            "line": lineno,
            "code": code_line[:400],
            "scope": [],
            "phase": "",
            "action": action,
            "calls": calls,
            "vars": var_list,
            "heap": ser.heap,
            "outputLength": capture.length,
        })

    def tracer(frame, event, arg):
        if limited:
            return None
        if os.path.abspath(frame.f_code.co_filename) != os.path.abspath(source_path):
            return None
        if event == "call":
            fn = frame.f_code.co_name
            call_stack.append("main" if fn == "<module>" else fn)
            if fn != "<module>":
                record_step(frame, "call")
            return tracer
        if event == "line":
            record_step(frame, "execute")
            return tracer
        if event == "return":
            if call_stack:
                call_stack.pop()
            return tracer
        if event == "exception":
            return tracer
        return tracer

    globals_ns = {"__name__": "__main__", "__file__": source_path}
    try:
        if trace_mode:
            sys.settrace(tracer)
        exec(code_obj, globals_ns)
    except SystemExit:
        pass
    except BaseException as exc:
        tb = traceback.extract_tb(exc.__traceback__)
        user_frames = [f for f in tb if os.path.abspath(f.filename) == os.path.abspath(source_path)]
        if user_frames:
            last = user_frames[-1]
            error_msg = f"main.py:{last.lineno}: {type(exc).__name__}: {exc}"
        else:
            error_msg = f"{type(exc).__name__}: {exc}"
    finally:
        sys.settrace(None)
        sys.stdout = orig_stdout
        sys.stdin = orig_stdin

    output = capture.getvalue()
    if frames and not limited:
        frames[-1]["outputLength"] = len(output)
    if limited:
        warning_msg = "Trace limit reached. The console still shows the final output at the last step."
    if capture.truncated:
        warning_msg = (warning_msg + " Output limited to 50,000 characters.").strip()

    return {
        "output": output,
        "frames": frames,
        "error": error_msg[:5000],
        "limited": limited,
        "warning": warning_msg,
    }


def main():
    payload = json.loads(sys.stdin.read())
    source = payload.get("source", "")
    stdin_text = payload.get("input", "")
    trace_mode = bool(payload.get("trace", True))

    import tempfile, time
    t0 = time.perf_counter()
    with tempfile.TemporaryDirectory() as td:
        src_path = os.path.join(td, "main.py")
        with open(src_path, "w", encoding="utf-8") as f:
            f.write(source)
        try:
            res = run_traced(src_path, stdin_text, trace_mode)
        except SyntaxError as exc:
            line = exc.lineno or 1
            res = {
                "output": "",
                "frames": [],
                "error": f"main.py:{line}: SyntaxError: {exc.msg}",
                "limited": False,
                "warning": "",
            }
    res["runMs"] = round((time.perf_counter() - t0) * 1000, 1)
    sys.stdout.write(json.dumps(res, ensure_ascii=False))


if __name__ == "__main__":
    main()
