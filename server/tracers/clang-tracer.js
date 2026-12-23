'use strict';

/**
 * CodeLens C & C++ Tracer / Instrumenter.
 * Inserts real tracing calls into C/C++ source code using a lightweight
 * runtime header that outputs JSON frames delimited by a unique token.
 * Works cleanly with MSVC cl.exe (/std:c++17 /EHsc for C++, /std:c11 for C).
 */

function cppHeader(token) {
  return `#ifndef __CODELENS_TRACE_HPP__
#define __CODELENS_TRACE_HPP__
#include <iostream>
#include <sstream>
#include <string>
#include <vector>
#include <array>
#include <map>
#include <unordered_map>
#include <set>
#include <unordered_set>
#include <stack>
#include <queue>
#include <deque>
#include <list>
#include <type_traits>
#include <cstdio>
#include <cmath>
#include <utility>

namespace __cl {
static constexpr const char* TOKEN = "${token}";
static constexpr int MAX_STEPS = 400;
static int steps = 0;
static bool limited = false;
static bool active = false;
static std::vector<std::string>& callStack() {
    static std::vector<std::string> cs;
    return cs;
}
inline void enter(const char* name) {
    if (callStack().size() < 64) callStack().push_back(name ? name : "fn");
}
inline void exit() {
    if (!callStack().empty()) callStack().pop_back();
}
struct Guard {
    Guard(const char* n) { enter(n); }
    ~Guard() { exit(); }
};
inline std::string esc(const std::string& s) {
    std::string o;
    o.reserve(s.size() + 2);
    for (unsigned char c : s) {
        switch (c) {
            case '"': o += "\\\\\\""; break;
            case '\\\\': o += "\\\\\\\\"; break;
            case '\\b': o += "\\\\b"; break;
            case '\\f': o += "\\\\f"; break;
            case '\\n': o += "\\\\n"; break;
            case '\\r': o += "\\\\r"; break;
            case '\\t': o += "\\\\t"; break;
            default:
                if (c < 0x20) {
                    char buf[8];
                    std::snprintf(buf, sizeof(buf), "\\\\u%04x", c);
                    o += buf;
                } else {
                    o += static_cast<char>(c);
                }
        }
    }
    return o;
}
inline std::string quote(const std::string& s) {
    return "\\"" + esc(s) + "\\"";
}

struct Ser {
    std::vector<std::string> heap;
    int budget = 1500;

    std::string encode(const bool& v) { return quote(v ? "true" : "false"); }
    std::string encode(const char& v) { return quote(std::string("'") + v + "'"); }
    std::string encode(const signed char& v) { return quote(std::to_string((int)v)); }
    std::string encode(const unsigned char& v) { return quote(std::to_string((int)v)); }
    std::string encode(const short& v) { return quote(std::to_string(v)); }
    std::string encode(const unsigned short& v) { return quote(std::to_string(v)); }
    std::string encode(const int& v) { return quote(std::to_string(v)); }
    std::string encode(const unsigned int& v) { return quote(std::to_string(v)); }
    std::string encode(const long& v) { return quote(std::to_string(v)); }
    std::string encode(const unsigned long& v) { return quote(std::to_string(v)); }
    std::string encode(const long long& v) { return quote(std::to_string(v)); }
    std::string encode(const unsigned long long& v) { return quote(std::to_string(v)); }
    std::string encode(const float& v) {
        std::ostringstream oss; oss << v; return quote(oss.str());
    }
    std::string encode(const double& v) {
        std::ostringstream oss; oss << v; return quote(oss.str());
    }
    std::string encode(const long double& v) {
        std::ostringstream oss; oss << v; return quote(oss.str());
    }
    std::string encode(const std::string& v) {
        std::string s = v.size() > 120 ? v.substr(0, 117) + "..." : v;
        return quote("\\"" + s + "\\"");
    }
    std::string encode(const char* v) {
        if (!v) return quote("null");
        std::string s(v);
        if (s.size() > 120) s = s.substr(0, 117) + "...";
        return quote("\\"" + s + "\\"");
    }
    template<typename T>
    std::string encode(T* const& p) {
        if (!p) return quote("null");
        std::ostringstream oss;
        oss << "0x" << std::hex << reinterpret_cast<uintptr_t>(p);
        return quote(oss.str());
    }
    template<typename T, size_t N>
    std::string encode(const T (&arr)[N]) {
        if (budget <= 0 || heap.size() >= 100) return quote("[array]");
        int id = (int)heap.size();
        heap.push_back("[]");
        std::ostringstream o;
        o << "[\\"array\\",\\"array[" << N << "]\\",[";
        for (size_t i = 0; i < N && i < 100 && budget > 0; ++i) {
            budget--;
            if (i > 0) o << ",";
            o << encode(arr[i]);
        }
        o << "]," << N << "]";
        heap[id] = o.str();
        return std::to_string(id);
    }
    template<typename T, size_t N>
    std::string encode(const std::array<T, N>& arr) {
        if (budget <= 0 || heap.size() >= 100) return quote("array");
        int id = (int)heap.size();
        heap.push_back("[]");
        std::ostringstream o;
        o << "[\\"array\\",\\"std::array\\",[";
        for (size_t i = 0; i < N && i < 100 && budget > 0; ++i) {
            budget--;
            if (i > 0) o << ",";
            o << encode(arr[i]);
        }
        o << "]," << N << "]";
        heap[id] = o.str();
        return std::to_string(id);
    }
    template<typename T, typename A>
    std::string encode(const std::vector<T, A>& v) {
        if (budget <= 0 || heap.size() >= 100) return quote("vector");
        int id = (int)heap.size();
        heap.push_back("[]");
        std::ostringstream o;
        o << "[\\"array\\",\\"vector\\",[";
        for (size_t i = 0; i < v.size() && i < 100 && budget > 0; ++i) {
            budget--;
            if (i > 0) o << ",";
            o << encode(v[i]);
        }
        o << "]," << v.size() << "]";
        heap[id] = o.str();
        return std::to_string(id);
    }
    template<typename T, typename A>
    std::string encode(const std::deque<T, A>& v) {
        if (budget <= 0 || heap.size() >= 100) return quote("deque");
        int id = (int)heap.size();
        heap.push_back("[]");
        std::ostringstream o;
        o << "[\\"queue\\",\\"deque\\",[";
        for (size_t i = 0; i < v.size() && i < 100 && budget > 0; ++i) {
            budget--;
            if (i > 0) o << ",";
            o << encode(v[i]);
        }
        o << "]," << v.size() << "]";
        heap[id] = o.str();
        return std::to_string(id);
    }
    template<typename T, typename A>
    std::string encode(const std::list<T, A>& v) {
        if (budget <= 0 || heap.size() >= 100) return quote("list");
        int id = (int)heap.size();
        heap.push_back("[]");
        std::ostringstream o;
        o << "[\\"array\\",\\"list\\",[";
        size_t i = 0;
        for (const auto& x : v) {
            if (i >= 100 || budget <= 0) break;
            budget--;
            if (i > 0) o << ",";
            o << encode(x);
            i++;
        }
        o << "]," << v.size() << "]";
        heap[id] = o.str();
        return std::to_string(id);
    }
    template<typename K, typename V, typename C, typename A>
    std::string encode(const std::map<K, V, C, A>& m) {
        if (budget <= 0 || heap.size() >= 100) return quote("map");
        int id = (int)heap.size();
        heap.push_back("[]");
        std::ostringstream o;
        o << "[\\"map\\",\\"map\\",[";
        size_t i = 0;
        for (const auto& kv : m) {
            if (i >= 100 || budget <= 0) break;
            budget--;
            if (i > 0) o << ",";
            o << encode(kv.first) << "," << encode(kv.second);
            i++;
        }
        o << "]," << m.size() << "]";
        heap[id] = o.str();
        return std::to_string(id);
    }
    template<typename K, typename V, typename H, typename E, typename A>
    std::string encode(const std::unordered_map<K, V, H, E, A>& m) {
        if (budget <= 0 || heap.size() >= 100) return quote("unordered_map");
        int id = (int)heap.size();
        heap.push_back("[]");
        std::ostringstream o;
        o << "[\\"map\\",\\"unordered_map\\",[";
        size_t i = 0;
        for (const auto& kv : m) {
            if (i >= 100 || budget <= 0) break;
            budget--;
            if (i > 0) o << ",";
            o << encode(kv.first) << "," << encode(kv.second);
            i++;
        }
        o << "]," << m.size() << "]";
        heap[id] = o.str();
        return std::to_string(id);
    }
    template<typename K, typename C, typename A>
    std::string encode(const std::set<K, C, A>& s) {
        if (budget <= 0 || heap.size() >= 100) return quote("set");
        int id = (int)heap.size();
        heap.push_back("[]");
        std::ostringstream o;
        o << "[\\"set\\",\\"set\\",[";
        size_t i = 0;
        for (const auto& x : s) {
            if (i >= 100 || budget <= 0) break;
            budget--;
            if (i > 0) o << ",";
            o << encode(x);
            i++;
        }
        o << "]," << s.size() << "]";
        heap[id] = o.str();
        return std::to_string(id);
    }
    template<typename K, typename H, typename E, typename A>
    std::string encode(const std::unordered_set<K, H, E, A>& s) {
        if (budget <= 0 || heap.size() >= 100) return quote("unordered_set");
        int id = (int)heap.size();
        heap.push_back("[]");
        std::ostringstream o;
        o << "[\\"set\\",\\"unordered_set\\",[";
        size_t i = 0;
        for (const auto& x : s) {
            if (i >= 100 || budget <= 0) break;
            budget--;
            if (i > 0) o << ",";
            o << encode(x);
            i++;
        }
        o << "]," << s.size() << "]";
        heap[id] = o.str();
        return std::to_string(id);
    }
    template<typename T, typename C>
    std::string encode(const std::stack<T, C>& st) {
        if (budget <= 0 || heap.size() >= 100) return quote("stack");
        std::stack<T, C> copy = st;
        std::vector<T> elems;
        while (!copy.empty() && elems.size() < 100) {
            elems.push_back(copy.top());
            copy.pop();
        }
        int id = (int)heap.size();
        heap.push_back("[]");
        std::ostringstream o;
        o << "[\\"stack\\",\\"stack\\",[";
        for (size_t i = 0; i < elems.size() && budget > 0; ++i) {
            budget--;
            if (i > 0) o << ",";
            o << encode(elems[elems.size() - 1 - i]);
        }
        o << "]," << st.size() << "]";
        heap[id] = o.str();
        return std::to_string(id);
    }
    template<typename T, typename C>
    std::string encode(const std::queue<T, C>& q) {
        if (budget <= 0 || heap.size() >= 100) return quote("queue");
        std::queue<T, C> copy = q;
        int id = (int)heap.size();
        heap.push_back("[]");
        std::ostringstream o;
        o << "[\\"queue\\",\\"queue\\",[";
        size_t i = 0;
        while (!copy.empty() && i < 100 && budget > 0) {
            budget--;
            if (i > 0) o << ",";
            o << encode(copy.front());
            copy.pop();
            i++;
        }
        o << "]," << q.size() << "]";
        heap[id] = o.str();
        return std::to_string(id);
    }
    template<typename A, typename B>
    std::string encode(const std::pair<A, B>& p) {
        if (budget <= 0 || heap.size() >= 100) return quote("pair");
        int id = (int)heap.size();
        heap.push_back("[]");
        std::ostringstream o;
        o << "[\\"object\\",\\"pair\\",[\\"first\\"," << encode(p.first) << ",\\"second\\"," << encode(p.second) << "],2]";
        heap[id] = o.str();
        return std::to_string(id);
    }
    template<typename T>
    std::string encode(const T&) {
        return quote("<object>");
    }

    std::string heapJson() const {
        std::ostringstream o;
        o << "[";
        for (size_t i = 0; i < heap.size(); ++i) {
            if (i > 0) o << ",";
            o << heap[i];
        }
        o << "]";
        return o.str();
    }
};

struct VarItem {
    std::string name;
    std::string type;
    std::string encoded;
};

template<typename T>
VarItem mkVar(Ser& s, const char* name, const char* type, const T& val) {
    return VarItem{name, type, s.encode(val)};
}

inline void hit(int line, const char* code, const char* action, Ser& s, const std::vector<VarItem>& vars) {
    if (active || limited) return;
    if (steps >= MAX_STEPS) {
        limited = true;
        std::cout << TOKEN << "limit\\n" << std::flush;
        return;
    }
    active = true;
    steps++;
    std::ostringstream o;
    o << TOKEN << "{"
      << "\\"line\\":" << line << ","
      << "\\"code\\":" << quote(code ? code : "") << ","
      << "\\"action\\":" << quote(action ? action : "execute") << ","
      << "\\"calls\\":[";
    auto& cs = callStack();
    if (cs.empty()) o << "\\"main\\"";
    else {
        for (size_t i = 0; i < cs.size(); ++i) {
            if (i > 0) o << ",";
            o << quote(cs[i]);
        }
    }
    o << "],\\"vars\\":[";
    for (size_t i = 0; i < vars.size(); ++i) {
        if (i > 0) o << ",";
        o << "[" << quote(vars[i].name) << "," << quote(vars[i].type) << "," << vars[i].encoded << "]";
    }
    o << "],\\"heap\\":" << s.heapJson() << "}\\n";
    std::cout << o.str() << std::flush;
    active = false;
}
}
#endif
`;
}

function cHeader(token) {
  return `#ifndef __CODELENS_TRACE_H__
#define __CODELENS_TRACE_H__
#include <stdio.h>
#include <string.h>
#include <stdint.h>

#define __CL_TOKEN "${token}"
#define __CL_MAX_STEPS 400

static int __cl_steps = 0;
static int __cl_limited = 0;
static const char* __cl_calls[64];
static int __cl_depth = 0;

static void __cl_enter(const char* name) {
    if (__cl_depth < 64) __cl_calls[__cl_depth++] = name ? name : "fn";
}
static void __cl_exit(void) {
    if (__cl_depth > 0) __cl_depth--;
}
static void __cl_quote(const char* s) {
    putchar('"');
    if (s) {
        for (const unsigned char* p = (const unsigned char*)s; *p; ++p) {
            switch (*p) {
                case '"': fputs("\\\\\\"", stdout); break;
                case '\\\\': fputs("\\\\\\\\", stdout); break;
                case '\\b': fputs("\\\\b", stdout); break;
                case '\\f': fputs("\\\\f", stdout); break;
                case '\\n': fputs("\\\\n", stdout); break;
                case '\\r': fputs("\\\\r", stdout); break;
                case '\\t': fputs("\\\\t", stdout); break;
                default:
                    if (*p < 0x20) printf("\\\\u%04x", *p);
                    else putchar(*p);
            }
        }
    }
    putchar('"');
}
static int __cl_begin(int line, const char* code, const char* action) {
    if (__cl_limited) return 0;
    if (__cl_steps >= __CL_MAX_STEPS) {
        __cl_limited = 1;
        printf("%slimit\\n", __CL_TOKEN);
        fflush(stdout);
        return 0;
    }
    __cl_steps++;
    printf("%s{\\"line\\":%d,\\"code\\":", __CL_TOKEN, line);
    __cl_quote(code);
    fputs(",\\"action\\":", stdout);
    __cl_quote(action);
    fputs(",\\"calls\\":[", stdout);
    if (__cl_depth == 0) fputs("\\"main\\"", stdout);
    else {
        for (int i = 0; i < __cl_depth; ++i) {
            if (i > 0) putchar(',');
            __cl_quote(__cl_calls[i]);
        }
    }
    fputs("],\\"vars\\":[", stdout);
    return 1;
}
static void __cl_end(const char* heapJson) {
    printf("],\\"heap\\":[%s]}\\n", heapJson ? heapJson : "");
    fflush(stdout);
}
#endif
`;
}

/**
 * Strip comments and replace string/char literals with spaces (preserving offsets & newlines)
 * for safe structural scanning.
 */
function maskSource(src) {
  let out = '';
  let i = 0;
  while (i < src.length) {
    const ch = src[i];
    const next = src[i + 1];
    if (ch === '/' && next === '/') {
      out += '  ';
      i += 2;
      while (i < src.length && src[i] !== '\n') { out += ' '; i++; }
    } else if (ch === '/' && next === '*') {
      out += '  ';
      i += 2;
      while (i < src.length && !(src[i] === '*' && src[i + 1] === '/')) {
        out += src[i] === '\n' ? '\n' : ' ';
        i++;
      }
      if (i < src.length) { out += '  '; i += 2; }
    } else if (ch === '"' || ch === "'") {
      const q = ch;
      out += ' ';
      i++;
      while (i < src.length && src[i] !== q) {
        if (src[i] === '\\' && i + 1 < src.length) {
          out += src[i + 1] === '\n' ? ' \n' : '  ';
          i += 2;
        } else {
          out += src[i] === '\n' ? '\n' : ' ';
          i++;
        }
      }
      if (i < src.length) { out += ' '; i++; }
    } else {
      out += ch;
      i++;
    }
  }
  return out;
}

/**
 * Simple, reliable line-based C++ instrumenter:
 * - Tracks local variables declared in each block scope
 * - Tracks function entry/exit with __cl::Guard
 * - Inserts __cl::hit(...) after simple declarations, assignments, and output statements
 */
function instrumentCpp(source, token) {
  const lines = source.split('\n');
  const maskedLines = maskSource(source).split('\n');
  const out = [];
  const header = cppHeader(token);

  // Scopes: stack of { vars: Map<name, {type}>, isFunc: bool, depth: int }
  const scopes = [];
  let braceDepth = 0;

  const cppTypeRe = /^\s*(?:const\s+|static\s+|unsigned\s+|signed\s+|long\s+)*(?:int|double|float|char|bool|long\s+long|long|short|size_t|auto|string|std::string|vector<[^>]+>|std::vector<[^>]+>|map<[^>]+>|std::map<[^>]+>|unordered_map<[^>]+>|std::unordered_map<[^>]+>|set<[^>]+>|std::set<[^>]+>|unordered_set<[^>]+>|std::unordered_set<[^>]+>|stack<[^>]+>|std::stack<[^>]+>|queue<[^>]+>|std::queue<[^>]+>|deque<[^>]+>|std::deque<[^>]+>|list<[^>]+>|std::list<[^>]+>|array<[^>]+>|std::array<[^>]+>|pair<[^>]+>|std::pair<[^>]+>)\s+/;
  const funcDefRe = /^\s*(?:inline\s+|static\s+|virtual\s+|constexpr\s+)*[\w:<>*&\s]+\b([A-Za-z_]\w*)\s*\([^;]*\)\s*(?:const\s*)?\{\s*$/;
  const reserved = new Set(['if', 'else', 'for', 'while', 'do', 'switch', 'case', 'default', 'return', 'break', 'continue', 'try', 'catch', 'struct', 'class', 'namespace', 'enum', 'typedef', 'using', 'public', 'private', 'protected', 'new', 'delete', 'sizeof', 'true', 'false', 'nullptr', 'NULL', 'std', 'cout', 'cin', 'cerr', 'endl']);

  function currentVars() {
    const map = new Map();
    for (const sc of scopes) {
      for (const [k, v] of sc.vars) map.set(k, v);
    }
    return [...map.entries()].slice(-16);
  }

  function makeHitCall(lineNo, rawLine, action) {
    const codeStr = JSON.stringify(rawLine.trim().slice(0, 200));
    const vars = currentVars();
    const varExprs = vars.map(([name, info]) => `__cl::mkVar(__cl_s, ${JSON.stringify(name)}, ${JSON.stringify(info.type)}, ${name})`).join(', ');
    return `{ __cl::Ser __cl_s; __cl::hit(${lineNo}, ${codeStr}, "${action}", __cl_s, {${varExprs}}); }`;
  }

  function extractDeclaredVars(trimmed) {
    const decls = [];
    // Skip function prototypes / control headers
    if (/^(?:return|if|for|while|switch|else|using|typedef|class|struct|enum|namespace|#)/.test(trimmed)) return decls;
    const m = trimmed.match(cppTypeRe);
    if (!m) return decls;
    const typeText = m[0].trim().replace(/\s+/g, ' ');
    let rest = trimmed.slice(m[0].length);
    if (rest.endsWith(';')) rest = rest.slice(0, -1);
    // Split on top-level commas
    let part = '', angle = 0, paren = 0, brace = 0, bracket = 0;
    const parts = [];
    for (const c of rest) {
      if (c === '<') angle++;
      else if (c === '>') angle = Math.max(0, angle - 1);
      else if (c === '(') paren++;
      else if (c === ')') paren = Math.max(0, paren - 1);
      else if (c === '{') brace++;
      else if (c === '}') brace = Math.max(0, brace - 1);
      else if (c === '[') bracket++;
      else if (c === ']') bracket = Math.max(0, bracket - 1);
      if (c === ',' && angle === 0 && paren === 0 && brace === 0 && bracket === 0) {
        parts.push(part);
        part = '';
      } else {
        part += c;
      }
    }
    if (part.trim()) parts.push(part);

    for (const p of parts) {
      const vm = p.match(/^\s*[*&\s]*([A-Za-z_]\w*)\s*(\[[^\]]*\])?\s*(?:=|\{|\(|$)/);
      if (!vm) continue;
      const name = vm[1];
      if (reserved.has(name)) continue;
      if (vm[2] !== undefined) {
        // C-style array: check if initialized or fixed size
        decls.push({ name, type: typeText + '[]', isArr: true });
      } else {
        // Only record initialized variables or safe STL containers to avoid uninitialized reads
        const hasInit = p.includes('=') || p.includes('{') || p.includes('(') ||
          /(?:string|vector|map|unordered_map|set|unordered_set|stack|queue|deque|list|array|pair)/.test(typeText);
        if (hasInit && !typeText.includes('*')) {
          decls.push({ name, type: typeText, isArr: false });
        }
      }
    }
    return decls;
  }

  let pendingFuncGuard = null;

  out.push('#include "codelens_trace.hpp"');

  for (let idx = 0; idx < lines.length; idx++) {
    const lineNo = idx + 1;
    const raw = lines[idx];
    const masked = maskedLines[idx];
    const trimmed = masked.trim();

    // Check preprocessor or empty or comment lines
    if (!trimmed || trimmed.startsWith('#') || trimmed.startsWith('using ') || trimmed === 'public:' || trimmed === 'private:' || trimmed === 'protected:') {
      out.push(raw);
      continue;
    }

    // Track single-line for header variable
    let forHeaderVar = null;
    const forMatch = trimmed.match(/^for\s*\(\s*(?:(?:const\s+)?(?:int|long(?:\s+long)?|size_t|unsigned\s+int|short|auto))\s+([A-Za-z_]\w*)\s*=/);
    if (forMatch && !reserved.has(forMatch[1])) {
      forHeaderVar = { name: forMatch[1], type: 'int' };
    }

    // Check function definition opening brace
    const fm = trimmed.match(funcDefRe);
    if (fm && braceDepth === 0 && !reserved.has(fm[1]) && !/\b(?:struct|class|namespace)\b/.test(trimmed)) {
      const fnName = fm[1];
      out.push(raw);
      braceDepth++;
      const sc = { vars: new Map(), isFunc: true, depth: braceDepth };
      // Parse simple parameters
      const pm = raw.match(/\(([^)]*)\)/);
      if (pm && pm[1].trim()) {
        for (const p of pm[1].split(',')) {
          const pp = p.trim();
          const vm = pp.match(/([\w:<>\s]+?)\s*&?\s*([A-Za-z_]\w*)$/);
          if (vm && !vm[1].includes('*') && !reserved.has(vm[2])) {
            const pt = vm[1].trim().replace(/^const\s+/, '');
            if (/^(?:int|double|float|char|bool|long|long long|short|size_t|string|std::string|vector<.*>|std::vector<.*>)$/.test(pt)) {
              sc.vars.set(vm[2], { type: pt });
            }
          }
        }
      }
      scopes.push(sc);
      out.push(`__cl::Guard __cl_guard_${idx}(${JSON.stringify(fnName)});`);
      if (fnName !== 'main' && sc.vars.size > 0) {
        out.push(makeHitCall(lineNo, raw, 'call'));
      }
      continue;
    }

    const opens = (masked.match(/\{/g) || []).length;
    const closes = (masked.match(/\}/g) || []).length;

    // Emit line before closing brace? Handle return statement!
    if (braceDepth > 0 && /^return\b.*;$/.test(trimmed) && scopes.length > 0) {
      out.push(makeHitCall(lineNo, raw, 'return'));
      out.push(raw);
      continue;
    }

    // Emit line before break/continue
    if (braceDepth > 0 && /^(?:break|continue)\s*;$/.test(trimmed) && scopes.length > 0) {
      out.push(makeHitCall(lineNo, raw, trimmed.startsWith('break') ? 'break' : 'continue'));
      out.push(raw);
      continue;
    }

    // If entering a `for (int i = ...; ...) {` block on the same line:
    if (forHeaderVar && opens > closes) {
      out.push(raw);
      braceDepth += opens - closes;
      const sc = { vars: new Map(), isFunc: false, depth: braceDepth };
      sc.vars.set(forHeaderVar.name, { type: forHeaderVar.type });
      scopes.push(sc);
      out.push(makeHitCall(lineNo, raw, 'loop'));
      continue;
    }

    // If entering a regular block inside a function
    if (opens > closes) {
      out.push(raw);
      for (let k = 0; k < opens - closes; k++) {
        braceDepth++;
        scopes.push({ vars: new Map(), isFunc: false, depth: braceDepth });
      }
      continue;
    }

    // If closing a block
    if (closes > opens) {
      out.push(raw);
      for (let k = 0; k < closes - opens; k++) {
        if (scopes.length && scopes[scopes.length - 1].depth === braceDepth) {
          scopes.pop();
        }
        braceDepth = Math.max(0, braceDepth - 1);
      }
      continue;
    }

    // Regular single-line statement inside a function
    if (braceDepth > 0 && scopes.length > 0 && trimmed.endsWith(';') && !trimmed.startsWith('for') && !trimmed.startsWith('if') && !trimmed.startsWith('while')) {
      const decls = extractDeclaredVars(trimmed);
      if (decls.length > 0) {
        out.push(raw);
        for (const d of decls) {
          scopes[scopes.length - 1].vars.set(d.name, { type: d.type });
        }
        out.push(makeHitCall(lineNo, raw, 'declare'));
        continue;
      }
      // Assignment, increment, method call, cout/printf
      if (/(\bcout\b|\bprintf\b|\bputs\b|\+\+|--|[^=!<>]=[^=]|\.\w+\()/.test(trimmed)) {
        out.push(raw);
        out.push(makeHitCall(lineNo, raw, 'execute'));
        continue;
      }
    }

    out.push(raw);
  }

  return {
    headerName: 'codelens_trace.hpp',
    headerContent: header,
    source: out.join('\n'),
  };
}

/**
 * Simple, reliable line-based C instrumenter.
 */
function instrumentC(source, token) {
  const lines = source.split('\n');
  const maskedLines = maskSource(source).split('\n');
  const out = [];
  const header = cHeader(token);

  const scopes = [];
  let braceDepth = 0;

  const cTypeRe = /^\s*(?:const\s+|static\s+|unsigned\s+|signed\s+|long\s+)*(?:int|double|float|char|long\s+long|long|short|size_t)\s+/;
  const funcDefRe = /^\s*(?:static\s+|inline\s+)*[\w*\s]+\b([A-Za-z_]\w*)\s*\([^;]*\)\s*\{\s*$/;
  const reserved = new Set(['if', 'else', 'for', 'while', 'do', 'switch', 'case', 'default', 'return', 'break', 'continue', 'struct', 'union', 'enum', 'typedef', 'sizeof', 'NULL', 'printf', 'scanf', 'puts']);

  function currentVars() {
    const map = new Map();
    for (const sc of scopes) {
      for (const [k, v] of sc.vars) map.set(k, v);
    }
    return [...map.entries()].slice(-14);
  }

  function makeHitCall(lineNo, rawLine, action) {
    const vars = currentVars();
    const codeStr = JSON.stringify(rawLine.trim().slice(0, 200));
    let body = `{ if (__cl_begin(${lineNo}, ${codeStr}, "${action}")) { `;
    const heapParts = [];
    let firstVar = true;
    for (const [name, info] of vars) {
      if (!firstVar) body += `putchar(','); `;
      firstVar = false;
      if (info.isArr) {
        const hid = heapParts.length;
        heapParts.push(hid);
        body += `printf("[\\"%s\\",\\"%s\\",%d]", ${JSON.stringify(name)}, ${JSON.stringify(info.type)}, ${hid}); `;
      } else if (info.type.includes('double') || info.type.includes('float')) {
        body += `printf("[\\"%s\\",\\"%s\\",\\"%g\\"]", ${JSON.stringify(name)}, ${JSON.stringify(info.type)}, (double)(${name})); `;
      } else if (info.type === 'char') {
        body += `printf("[\\"%s\\",\\"char\\",\\"'%c'\\"]", ${JSON.stringify(name)}, (char)(${name})); `;
      } else if (info.type.includes('long long')) {
        body += `printf("[\\"%s\\",\\"%s\\",\\"%lld\\"]", ${JSON.stringify(name)}, ${JSON.stringify(info.type)}, (long long)(${name})); `;
      } else if (info.type.includes('unsigned')) {
        body += `printf("[\\"%s\\",\\"%s\\",\\"%lu\\"]", ${JSON.stringify(name)}, ${JSON.stringify(info.type)}, (unsigned long)(${name})); `;
      } else {
        body += `printf("[\\"%s\\",\\"%s\\",\\"%d\\"]", ${JSON.stringify(name)}, ${JSON.stringify(info.type)}, (int)(${name})); `;
      }
    }
    body += `fputs("],\\"heap\\":[", stdout); `;
    let hi = 0;
    for (const [name, info] of vars) {
      if (!info.isArr) continue;
      if (hi > 0) body += `putchar(','); `;
      hi++;
      body += `{ int __cl_n = (int)(sizeof(${name})/sizeof(${name}[0])); if (__cl_n > 100) __cl_n = 100; printf("[\\"array\\",\\"%s\\",[", ${JSON.stringify(info.type)}); for (int __cl_i=0; __cl_i<__cl_n; ++__cl_i) { if (__cl_i>0) putchar(','); `;
      if (info.baseType.includes('double') || info.baseType.includes('float')) {
        body += `printf("\\"%g\\"", (double)(${name}[__cl_i])); `;
      } else if (info.baseType === 'char') {
        body += `printf("\\"'%c'\\"", (char)(${name}[__cl_i])); `;
      } else {
        body += `printf("\\"%d\\"", (int)(${name}[__cl_i])); `;
      }
      body += `} printf("],%d]", (int)(sizeof(${name})/sizeof(${name}[0]))); } `;
    }
    body += `fputs("]}\\n", stdout); fflush(stdout); } }`;
    return body;
  }

  out.push('#include "codelens_trace.h"');

  for (let idx = 0; idx < lines.length; idx++) {
    const lineNo = idx + 1;
    const raw = lines[idx];
    const masked = maskedLines[idx];
    const trimmed = masked.trim();

    if (!trimmed || trimmed.startsWith('#')) {
      out.push(raw);
      continue;
    }

    const fm = trimmed.match(funcDefRe);
    if (fm && braceDepth === 0 && !reserved.has(fm[1]) && !/\bstruct\b/.test(trimmed)) {
      const fnName = fm[1];
      out.push(raw);
      braceDepth++;
      const sc = { vars: new Map(), isFunc: true, depth: braceDepth };
      const pm = raw.match(/\(([^)]*)\)/);
      if (pm && pm[1].trim() && pm[1].trim() !== 'void') {
        for (const p of pm[1].split(',')) {
          const vm = p.trim().match(/^((?:const\s+|unsigned\s+|signed\s+|long\s+)*(?:int|double|float|char|long\s+long|long|short|size_t))\s+([A-Za-z_]\w*)$/);
          if (vm && !reserved.has(vm[2])) {
            sc.vars.set(vm[2], { type: vm[1].trim(), baseType: vm[1].trim(), isArr: false });
          }
        }
      }
      scopes.push(sc);
      out.push(`__cl_enter(${JSON.stringify(fnName)});`);
      if (fnName !== 'main' && sc.vars.size > 0) {
        out.push(makeHitCall(lineNo, raw, 'call'));
      }
      continue;
    }

    const opens = (masked.match(/\{/g) || []).length;
    const closes = (masked.match(/\}/g) || []).length;

    const forMatch = trimmed.match(/^for\s*\(\s*(int|size_t|long(?:\s+long)?)\s+([A-Za-z_]\w*)\s*=/);
    if (forMatch && opens > closes && !reserved.has(forMatch[2])) {
      out.push(raw);
      braceDepth += opens - closes;
      const sc = { vars: new Map(), isFunc: false, depth: braceDepth };
      sc.vars.set(forMatch[2], { type: forMatch[1], baseType: forMatch[1], isArr: false });
      scopes.push(sc);
      out.push(makeHitCall(lineNo, raw, 'loop'));
      continue;
    }

    if (braceDepth > 0 && /^return\b.*;$/.test(trimmed) && scopes.length > 0) {
      out.push(makeHitCall(lineNo, raw, 'return'));
      if (scopes.some(s => s.isFunc)) out.push(`__cl_exit();`);
      out.push(raw);
      continue;
    }

    if (opens > closes) {
      out.push(raw);
      for (let k = 0; k < opens - closes; k++) {
        braceDepth++;
        scopes.push({ vars: new Map(), isFunc: false, depth: braceDepth });
      }
      continue;
    }

    if (closes > opens) {
      out.push(raw);
      for (let k = 0; k < closes - opens; k++) {
        const popped = scopes[scopes.length - 1];
        if (popped && popped.depth === braceDepth) scopes.pop();
        braceDepth = Math.max(0, braceDepth - 1);
      }
      continue;
    }

    if (braceDepth > 0 && scopes.length > 0 && trimmed.endsWith(';') && !trimmed.startsWith('for') && !trimmed.startsWith('if') && !trimmed.startsWith('while')) {
      const m = trimmed.match(cTypeRe);
      if (m) {
        const baseType = m[0].trim().replace(/\s+/g, ' ');
        const rest = trimmed.slice(m[0].length, -1);
        const vm = rest.match(/^\s*([A-Za-z_]\w*)\s*(\[[^\]]*\])?\s*(=|\s|$)/);
        if (vm && !reserved.has(vm[1])) {
          const isArr = !!vm[2];
          if (isArr || vm[3] === '=') {
            out.push(raw);
            scopes[scopes.length - 1].vars.set(vm[1], {
              type: isArr ? `${baseType}[]` : baseType,
              baseType,
              isArr,
            });
            out.push(makeHitCall(lineNo, raw, 'declare'));
            continue;
          }
        }
      }
      if (/(\bprintf\b|\bputs\b|\+\+|--|[^=!<>]=[^=])/.test(trimmed)) {
        out.push(raw);
        out.push(makeHitCall(lineNo, raw, 'execute'));
        continue;
      }
    }

    out.push(raw);
  }

  return {
    headerName: 'codelens_trace.h',
    headerContent: header,
    source: out.join('\n'),
  };
}

function parseTraceOutput(rawStdout, token) {
  const parts = rawStdout.split(token);
  let output = parts[0] || '';
  const frames = [];
  let limited = false;

  for (let i = 1; i < parts.length; i++) {
    const chunk = parts[i];
    const nl = chunk.indexOf('\n');
    if (nl < 0) {
      limited = true;
      break;
    }
    const line = chunk.slice(0, nl).trim();
    if (line === 'limit') {
      limited = true;
    } else if (line) {
      try {
        const obj = JSON.parse(line);
        frames.push({
          line: obj.line || 1,
          code: obj.code || '',
          scope: [],
          phase: obj.phase || '',
          action: obj.action || 'execute',
          calls: Array.isArray(obj.calls) ? obj.calls : ['main'],
          vars: Array.isArray(obj.vars)
            ? obj.vars.map(([name, type, value]) => ({ name, type, value }))
            : [],
          heap: Array.isArray(obj.heap) ? obj.heap : [],
          outputLength: output.length,
        });
      } catch {}
    }
    output += chunk.slice(nl + 1);
  }

  if (frames.length && !limited) {
    frames[frames.length - 1].outputLength = output.length;
  }

  return { output, frames, limited };
}

module.exports = { instrumentCpp, instrumentC, parseTraceOutput };
