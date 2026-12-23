interface __SWView {
    Object[] __swRead();
}

class __SW {
    private static final String TOKEN = "__SW_TOKEN__";
    private static final int MAX_STEPS = 400;
    private static final int MAX_BUDGET = 2500;
    private static final int MAX_ITEMS = 100;
    private static final java.util.List<String> CALLS = new java.util.ArrayList<>();
    private static int steps = 0;
    private static boolean limited = false;
    private static boolean active = false;

    static void enter(String name) {
        if (CALLS.size() < 64) CALLS.add(name == null ? "fn" : name);
    }

    static void exit() {
        if (!CALLS.isEmpty()) CALLS.remove(CALLS.size() - 1);
    }

    static boolean test(boolean result, int site, Object[] vars) {
        hit(site, result ? "true" : "false", vars);
        return result;
    }

    static void hit(int site, String action, Object[] vars) {
        if (active || limited) return;
        if (steps >= MAX_STEPS) {
            limited = true;
            System.out.print(TOKEN + "limit\n");
            System.out.flush();
            return;
        }
        active = true;
        try {
            steps++;
            Serializer s = new Serializer();
            StringBuilder out = new StringBuilder(256);
            out.append(TOKEN).append('[').append(site).append(',');
            quote(out, action == null ? "execute" : action);
            out.append(",[");
            for (int i = 0; i < CALLS.size(); i++) {
                if (i > 0) out.append(',');
                quote(out, CALLS.get(i));
            }
            out.append("],[");
            if (vars != null) {
                boolean first = true;
                for (int i = 0; i + 2 < vars.length; i += 3) {
                    if (!first) out.append(',');
                    first = false;
                    out.append('[');
                    quote(out, String.valueOf(vars[i]));
                    out.append(',');
                    quote(out, String.valueOf(vars[i + 1]));
                    out.append(',');
                    s.writeRef(out, vars[i + 2]);
                    out.append(']');
                }
            }
            out.append("],").append(s.heap()).append("]\n");
            System.out.print(out.toString());
            System.out.flush();
        } catch (Throwable ignored) {
        } finally {
            active = false;
        }
    }

    private static void quote(StringBuilder sb, String s) {
        sb.append('"');
        if (s != null) {
            for (int i = 0; i < s.length(); i++) {
                char c = s.charAt(i);
                switch (c) {
                    case '"': sb.append("\\\""); break;
                    case '\\': sb.append("\\\\"); break;
                    case '\b': sb.append("\\b"); break;
                    case '\f': sb.append("\\f"); break;
                    case '\n': sb.append("\\n"); break;
                    case '\r': sb.append("\\r"); break;
                    case '\t': sb.append("\\t"); break;
                    default:
                        if (c < 0x20) {
                            sb.append(String.format("\\u%04x", (int) c));
                        } else {
                            sb.append(c);
                        }
                }
            }
        }
        sb.append('"');
    }

    private static class Serializer {
        private final java.util.IdentityHashMap<Object, Integer> seen = new java.util.IdentityHashMap<>();
        private final java.util.List<String> entries = new java.util.ArrayList<>();
        private int budget = MAX_BUDGET;

        String heap() {
            StringBuilder sb = new StringBuilder("[");
            for (int i = 0; i < entries.size(); i++) {
                if (i > 0) sb.append(',');
                sb.append(entries.get(i));
            }
            sb.append(']');
            return sb.toString();
        }

        void writeRef(StringBuilder out, Object obj) {
            if (obj == null) {
                quote(out, "null");
                return;
            }
            if (obj instanceof String) {
                String str = (String) obj;
                if (str.length() > 120) str = str.substring(0, 117) + "...";
                quote(out, "\"" + str + "\"");
                return;
            }
            if (obj instanceof Character) {
                quote(out, "'" + obj + "'");
                return;
            }
            if (obj instanceof Number || obj instanceof Boolean) {
                quote(out, String.valueOf(obj));
                return;
            }
            if (obj instanceof Enum<?>) {
                quote(out, ((Enum<?>) obj).name());
                return;
            }
            if (obj instanceof StringBuilder || obj instanceof StringBuffer) {
                String str = obj.toString();
                if (str.length() > 120) str = str.substring(0, 117) + "...";
                quote(out, "\"" + str + "\"");
                return;
            }
            Integer existing = seen.get(obj);
            if (existing != null) {
                out.append(existing);
                return;
            }
            if (budget <= 0 || entries.size() >= 120) {
                quote(out, obj.getClass().getSimpleName());
                return;
            }
            int id = entries.size();
            seen.put(obj, id);
            entries.add("[\"object\",\"\",[],0]");
            entries.set(id, encodeHeapObject(obj));
            out.append(id);
        }

        private String encodeHeapObject(Object obj) {
            budget--;
            StringBuilder prev = this.b;
            StringBuilder b = new StringBuilder();
            this.b = b;
            try {
            String name = shortType(obj.getClass());
            int size = 0;

            if (obj instanceof Object[]) {
                Object[] a = (Object[]) obj;
                begin("array", name);
                size = a.length;
                for (int i = 0; i < size && i < MAX_ITEMS && budget > 0; i++) {
                    if (i > 0) b.append(',');
                    value(a[i]);
                }
            }
            /* PRIMITIVE_ARRAYS */
            else if (obj instanceof java.util.Map<?, ?>) {
                java.util.Map<?, ?> m = (java.util.Map<?, ?>) obj;
                begin("map", name);
                size = m.size();
                int i = 0;
                for (java.util.Map.Entry<?, ?> e : m.entrySet()) {
                    if (i >= MAX_ITEMS || budget <= 0) break;
                    if (i > 0) b.append(',');
                    value(e.getKey());
                    b.append(',');
                    value(e.getValue());
                    i++;
                }
            } else if (obj instanceof java.util.Stack<?>) {
                java.util.Stack<?> st = (java.util.Stack<?>) obj;
                begin("stack", name);
                size = st.size();
                for (int i = 0; i < size && i < MAX_ITEMS && budget > 0; i++) {
                    if (i > 0) b.append(',');
                    value(st.get(i));
                }
            } else if (obj instanceof java.util.Queue<?>) {
                java.util.Queue<?> q = (java.util.Queue<?>) obj;
                begin("queue", name);
                size = q.size();
                int i = 0;
                for (Object item : q) {
                    if (i >= MAX_ITEMS || budget <= 0) break;
                    if (i > 0) b.append(',');
                    value(item);
                    i++;
                }
            } else if (obj instanceof java.util.Set<?>) {
                java.util.Set<?> st = (java.util.Set<?>) obj;
                begin("set", name);
                size = st.size();
                int i = 0;
                for (Object item : st) {
                    if (i >= MAX_ITEMS || budget <= 0) break;
                    if (i > 0) b.append(',');
                    value(item);
                    i++;
                }
            } else if (obj instanceof java.util.Collection<?>) {
                java.util.Collection<?> col = (java.util.Collection<?>) obj;
                begin("array", name);
                size = col.size();
                int i = 0;
                for (Object item : col) {
                    if (i >= MAX_ITEMS || budget <= 0) break;
                    if (i > 0) b.append(',');
                    value(item);
                    i++;
                }
            } else if (obj instanceof __SWView) {
                Object[] fields = null;
                try { fields = ((__SWView) obj).__swRead(); } catch (Throwable ignored) {}
                begin("object", name);
                if (fields != null) {
                    size = fields.length / 2;
                    for (int i = 0; i + 1 < fields.length && i / 2 < MAX_ITEMS && budget > 0; i += 2) {
                        if (i > 0) b.append(',');
                        quote(b, String.valueOf(fields[i]));
                        b.append(',');
                        value(fields[i + 1]);
                    }
                }
            } else {
                String str = String.valueOf(obj);
                if (str.length() > 120) str = str.substring(0, 117) + "...";
                begin("object", name);
                quote(b, "value");
                b.append(',');
                quote(b, str);
                size = 1;
            }

            b.append("],").append(size).append(']');
            return b.toString();
            } finally {
                this.b = prev;
            }
        }

        private StringBuilder b;

        private void begin(String kind, String type) {
            b.append('[');
            quote(b, kind);
            b.append(',');
            quote(b, type);
            b.append(",[");
        }

        private void value(Object v) {
            budget--;
            writeRef(b, v);
        }

        private String shortType(Class<?> cls) {
            String n = cls.getSimpleName();
            return (n == null || n.isEmpty()) ? cls.getName() : n;
        }
    }
}
