import { Play } from "lucide-react";
import { useState } from "react";
import { runPython } from "../lib/python";
import { Output, type OutputState } from "./Output";

/** Example code in the lesson, with an optional "run" button. */
export function CodeBlock({ code, run }: { code: string; run?: boolean }) {
  const [out, setOut] = useState<OutputState | null>(null);

  async function onRun() {
    setOut({ kind: "loading", text: "চলছে..." });
    try {
      const result = await runPython(code);
      setOut({ kind: "run", result });
    } catch {
      setOut({ kind: "loading", text: "Python চালু হয়নি। ইন্টারনেট আছে তো?" });
    }
  }

  return (
    <div className="rounded-2xl border-2 border-line bg-surface2 overflow-hidden">
      <div className="flex items-start">
        <pre className="flex-1 font-mono text-[15px] p-4 overflow-x-auto leading-relaxed">{code}</pre>
        {run && (
          <button
            onClick={onRun}
            className="m-2 shrink-0 inline-flex items-center gap-1 rounded-xl bg-blue/10 text-blue-dark font-semibold text-sm px-3 py-1.5 hover:bg-blue/20 cursor-pointer"
          >
            <Play className="size-3.5" /> চালাও
          </button>
        )}
      </div>
      {out && (
        <div className="px-3 pb-3">
          <Output state={out} compact />
        </div>
      )}
    </div>
  );
}
