import { useEffect, useState } from "react";
import { allLessons } from "../content/course";
import { runPython } from "../lib/python";

type Row = { id: string; title: string; solution: string; starter: string };

/** Dev page (#/selftest): every solution must pass, every starter must fail. */
export function SelfTest() {
  const [rows, setRows] = useState<Row[]>([]);
  const [doneRun, setDoneRun] = useState(false);

  useEffect(() => {
    (async () => {
      const out: Row[] = [];
      for (const { lesson } of allLessons) {
        const check = async (code: string) => {
          for (const t of lesson.tests) {
            const r = await runPython(code, { inputs: t.inputs ?? [], pre: t.pre, check: t.check });
            if (r.error) return `ERROR ${r.error.type}: ${r.error.msg} (line ${r.error.line})`;
            if (r.fail) return `FAIL ${r.fail}`;
          }
          return "pass";
        };
        out.push({ id: lesson.id, title: lesson.title, solution: await check(lesson.solution), starter: await check(lesson.starter) });
        setRows([...out]);
      }
      setDoneRun(true);
    })();
  }, []);

  const bad = rows.filter((r) => r.solution !== "pass" || r.starter === "pass");
  return (
    <div className="p-6 font-mono text-sm">
      <h1 className="text-xl font-bold" id="selftest-status">
        {doneRun ? (bad.length ? `DONE: ${bad.length} problem(s)` : "DONE: all good") : `running ${rows.length}/${allLessons.length}`}
      </h1>
      <table className="mt-4">
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className={r.solution !== "pass" || r.starter === "pass" ? "text-red-600" : ""}>
              <td className="pr-4">{r.id}</td>
              <td className="pr-4">{r.title}</td>
              <td className="pr-4">solution: {r.solution}</td>
              <td>starter: {r.starter === "pass" ? "PASSES (bad)" : "fails (ok)"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
