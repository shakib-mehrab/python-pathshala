// Runs Python in the browser with Pyodide (loaded from CDN).
const PYODIDE_URL = "https://cdn.jsdelivr.net/pyodide/v0.27.2/full/";

const HARNESS = String.raw`
import sys, io, json, traceback

class _PPTimeout(Exception):
    pass

def _pp_run(code, pre_code, check_code, read_input):
    buf = io.StringIO()
    g = {"__name__": "__main__"}

    def _input(prompt=""):
        prompt = str(prompt)
        buf.write(prompt)
        v = read_input(prompt, buf.getvalue())
        if v is None:
            raise EOFError("no more input")
        v = str(v)
        buf.write(v + "\n")
        return v

    g["input"] = _input
    count = [0]

    def _tr(frame, event, arg):
        count[0] += 1
        if count[0] > 3000000 or buf.tell() > 200000:
            raise _PPTimeout()
        return _tr

    result = {"out": "", "error": None, "fail": None}
    import random as _rnd
    saved_rnd = (_rnd.randint, _rnd.choice, _rnd.random)
    old_out = sys.stdout
    sys.stdout = buf
    try:
        if pre_code:
            exec(pre_code, g)
        sys.settrace(_tr)
        exec(compile(code, "main.py", "exec"), g)
    except _PPTimeout:
        result["error"] = {"type": "Timeout", "msg": "", "line": None}
    except SyntaxError as e:
        result["error"] = {"type": type(e).__name__, "msg": str(e.msg), "line": e.lineno}
    except BaseException as e:
        line = None
        for fr in traceback.extract_tb(e.__traceback__):
            if fr.filename == "main.py":
                line = fr.lineno
        result["error"] = {"type": type(e).__name__, "msg": str(e), "line": line}
    finally:
        sys.settrace(None)
        sys.stdout = old_out

    out = buf.getvalue()
    result["out"] = out
    if result["error"] is None and check_code:
        g["_out"] = out
        g["_code"] = code
        g["_lines"] = [l.strip() for l in out.strip().split("\n") if l.strip()]

        def _capture(fn, *args):
            b = io.StringIO()
            o = sys.stdout
            sys.stdout = b
            try:
                fn(*args)
            finally:
                sys.stdout = o
            return b.getvalue()

        g["_capture"] = _capture
        old_out = sys.stdout
        sys.stdout = io.StringIO()
        try:
            exec(check_code, g)
        except AssertionError as e:
            result["fail"] = str(e) or "উত্তর এখনো ঠিক হয়নি।"
        except Exception as e:
            result["fail"] = "উত্তর এখনো ঠিক হয়নি। (" + type(e).__name__ + ": " + str(e) + ")"
        finally:
            sys.stdout = old_out
    _rnd.randint, _rnd.choice, _rnd.random = saved_rnd
    return json.dumps(result, ensure_ascii=False)
`;

export type PyError = { type: string; msg: string; line: number | null };
export type RunResult = { out: string; error: PyError | null; fail: string | null };

type Pyodide = {
  runPython: (code: string) => unknown;
  globals: { get: (name: string) => (...args: unknown[]) => string };
};

let pyPromise: Promise<Pyodide> | null = null;

function loadScript(src: string) {
  return new Promise<void>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = src;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("Pyodide load failed"));
    document.head.appendChild(s);
  });
}

export function loadPython(): Promise<Pyodide> {
  if (!pyPromise) {
    pyPromise = (async () => {
      await loadScript(PYODIDE_URL + "pyodide.js");
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const py: Pyodide = await (window as any).loadPyodide({ indexURL: PYODIDE_URL });
      py.runPython(HARNESS);
      return py;
    })();
    pyPromise.catch(() => (pyPromise = null));
  }
  return pyPromise;
}

/**
 * inputs: if given, input() reads from this list (used by checks).
 * If not given, the browser asks with a popup.
 */
export async function runPython(
  code: string,
  opts: { inputs?: string[]; pre?: string; check?: string } = {},
): Promise<RunResult> {
  const py = await loadPython();
  const queue = opts.inputs ? [...opts.inputs] : null;
  const readInput = (prompt: string, soFar: string) => {
    if (queue) return queue.length ? queue.shift()! : null;
    const lastLine = soFar.split("\n").slice(-3).join("\n");
    const v = window.prompt(lastLine || prompt || "ইনপুট দাও:", "");
    return v === null ? null : v;
  };
  const fn = py.globals.get("_pp_run");
  const json = fn(code, opts.pre ?? "", opts.check ?? "", readInput);
  return JSON.parse(json) as RunResult;
}

/** Turns a Python error into a friendly Bangla explanation. */
export function explainError(e: PyError): string {
  const m = e.msg;
  switch (e.type) {
    case "Timeout":
      return "প্রোগ্রাম থামছেই না! মনে হয় লুপটা কখনো শেষ হচ্ছে না। লুপ থামার শর্তটা দেখো।";
    case "SyntaxError":
      if (/unterminated string|EOL while scanning/.test(m))
        return "একটা কোটেশন \" খুলেছো কিন্তু বন্ধ করোনি।";
      if (/was never closed/.test(m)) return "একটা ব্র্যাকেট ( খুলেছো কিন্তু ) দিয়ে বন্ধ করোনি।";
      if (/unmatched/.test(m)) return "একটা বাড়তি ব্র্যাকেট ) আছে।";
      if (/expected ':'/.test(m)) return "লাইনের শেষে কোলন : দিতে ভুলে গেছো।";
      if (/Maybe you meant '==' /.test(m) || /cannot assign/.test(m))
        return "তুলনা করতে = না, == (দুইটা সমান চিহ্ন) লাগে।";
      if (/invalid character/.test(m)) return "কোডে এমন একটা চিহ্ন আছে যেটা Python চেনে না। বাংলা চিহ্ন বা “বাঁকা কোটেশন” থাকলে সোজা \" দাও।";
      return "লেখায় একটা ভুল আছে। ব্র্যাকেট ( ), কোটেশন \" \" আর কোলন : ঠিক আছে কিনা দেখো।";
    case "IndentationError":
    case "TabError":
      if (/expected an indented block/.test(m))
        return "কোলন : এর পরের লাইনটা একটু ভেতরে (৪টা স্পেস) সরিয়ে লিখতে হবে।";
      if (/unexpected indent/.test(m)) return "এই লাইনটা অকারণে ভেতরে সরানো। লাইনের শুরুর স্পেস মুছে দাও।";
      return "লাইনের শুরুর স্পেসগুলো ঠিক নেই। একই দলের লাইনগুলো সমান ভেতরে থাকতে হবে।";
    case "NameError": {
      const name = m.match(/name '(.+?)' is not defined/)?.[1];
      return name
        ? `'${name}' — এই নামটা Python চেনে না। বানান ঠিক আছে? লেখা হলে কোটেশন " " দিতে ভুলে গেছো?`
        : "একটা নাম Python চেনে না। বানান দেখো।";
    }
    case "TypeError":
      if (/can only concatenate str|unsupported operand type.*'str'|must be str, not int/.test(m))
        return "লেখা (str) আর সংখ্যা (int) সরাসরি জোড়া যায় না। str() বা int() দিয়ে একই রকম বানাও।";
      if (/not supported between instances of 'str' and 'int'|'>' not supported|'<' not supported/.test(m))
        return "লেখার সাথে সংখ্যার তুলনা করা যায় না। input() এর উত্তরকে int() দিয়ে সংখ্যা বানাও।";
      if (/missing \d+ required positional argument/.test(m))
        return "ফাংশনটা ডাকার সময় যত জিনিস দেওয়ার কথা, তত দাওনি।";
      if (/takes \d+ positional argument/.test(m)) return "ফাংশনে বেশি জিনিস দিয়ে ফেলেছো।";
      if (/not callable/.test(m)) return "যেটা ফাংশন না, সেটাকে ( ) দিয়ে ডাকছো।";
      return "ভুল ধরনের জিনিস দিয়ে কাজ করছো (যেমন লেখা দিয়ে অংক)।";
    case "ValueError":
      if (/invalid literal for int|could not convert string to float/.test(m))
        return "int()/float() শুধু সংখ্যা চেনে। এমন কিছু দিয়েছো যেটা সংখ্যা না।";
      return "জিনিসটার ধরন ঠিক আছে, কিন্তু মানটা চলবে না।";
    case "ZeroDivisionError":
      return "শূন্য (0) দিয়ে ভাগ করা যায় না!";
    case "IndexError":
      return "লিস্টে ওই নম্বরের ঘরটা নেই। মনে রেখো, গোনা শুরু হয় 0 থেকে।";
    case "KeyError":
      return `ডিকশনারিতে ${m} নামে কোনো key নেই। বানান দেখো।`;
    case "AttributeError":
      return "এই জিনিসের সাথে ওই কাজটা (ডট . এর পরের নাম) করা যায় না। বানান দেখো।";
    case "EOFError":
      return "প্রোগ্রাম আরো ইনপুট চাইছিল, কিন্তু পায়নি।";
    case "ModuleNotFoundError":
      return "এই নামে কোনো মডিউল নেই। import এর বানান দেখো।";
    default:
      return "প্রোগ্রাম চালাতে গিয়ে একটা সমস্যা হয়েছে।";
  }
}
