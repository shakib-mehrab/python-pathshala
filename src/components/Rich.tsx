import { Fragment } from "react";
import { useProgress } from "../lib/progress";

/** Renders **bold**, `code` and {name}. */
export function Rich({ text }: { text: string }) {
  const { name } = useProgress();
  const t = text.replaceAll("{name}", name || "বন্ধু");
  const parts = t.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith("`") && p.endsWith("`") && p.length > 1)
          return <code key={i} className="inline">{p.slice(1, -1)}</code>;
        if (p.startsWith("**") && p.endsWith("**"))
          return <strong key={i} className="font-bold">{p.slice(2, -2)}</strong>;
        return <Fragment key={i}>{p}</Fragment>;
      })}
    </>
  );
}
