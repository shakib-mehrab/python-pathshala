import { Bug, CircleAlert } from "lucide-react";
import { explainError, type RunResult } from "../lib/python";

export type OutputState =
  | { kind: "empty" }
  | { kind: "loading"; text: string }
  | { kind: "run"; result: RunResult }
  | { kind: "fail"; result: RunResult; message: string }
  | { kind: "pass" };

/** The console box under the editor. */
export function Output({ state, compact }: { state: OutputState; compact?: boolean }) {
  const box = `rounded-2xl bg-[#1d2038] text-[#e9ebff] font-mono text-[15px] p-4 overflow-auto whitespace-pre-wrap ${compact ? "max-h-48" : "h-full"}`;

  if (state.kind === "empty")
    return <div className={box}><span className="text-[#7c80a8]">চালাও চাপলে এখানে আউটপুট দেখাবে</span></div>;
  if (state.kind === "loading")
    return <div className={box}><span className="text-sun animate-pulse">{state.text}</span></div>;
  if (state.kind === "pass")
    return <div className={box}><span className="text-mint">সব ঠিক আছে!</span></div>;

  const r = state.result;
  return (
    <div className={box}>
      {r.out ? <div>{r.out}</div> : !r.error && state.kind === "run" && <span className="text-[#7c80a8]">(কিছু দেখায়নি — print() লিখেছো?)</span>}
      {r.error && (
        <div className="mt-3 rounded-xl bg-[#3a2233] border border-coral/40 p-3 font-sans text-[16px] whitespace-normal">
          <div className="font-bold text-coral mb-1">
            <Bug className="inline size-4 -mt-0.5 mr-1.5" />ভুল আছে{r.error.line ? ` — লাইন ${r.error.line}` : ""}
          </div>
          <div className="text-[#ffe3e3]">{explainError(r.error)}</div>
          {r.error.type !== "Timeout" && (
            <div className="text-[#a98a9a] text-xs mt-2 font-mono">{r.error.type}: {r.error.msg}</div>
          )}
        </div>
      )}
      {state.kind === "fail" && !r.error && (
        <div className="mt-3 rounded-xl bg-[#3a3322] border border-sun/40 p-3 font-sans text-[16px] whitespace-normal">
          <div className="font-bold text-sun mb-1"><CircleAlert className="inline size-4 -mt-0.5 mr-1.5" />প্রায় হয়ে গেছে!</div>
          <div className="text-[#fff4d6]">{state.message}</div>
        </div>
      )}
    </div>
  );
}
