import CodeMirror from "@uiw/react-codemirror";
import { python } from "@codemirror/lang-python";
import { EditorView } from "@codemirror/view";
import { useDark } from "../lib/theme";

const theme = EditorView.theme({
  "&": { fontSize: "16px", backgroundColor: "var(--color-surface) !important" },
  ".cm-content": { fontFamily: "var(--font-mono)", padding: "12px 0" },
  ".cm-gutters": { backgroundColor: "var(--color-surface2) !important", border: "none", color: "var(--color-soft)" },
  ".cm-activeLine": { backgroundColor: "color-mix(in srgb, var(--color-tint) 55%, transparent) !important" },
  ".cm-activeLineGutter": { backgroundColor: "var(--color-tint) !important" },
  ".cm-line": { padding: "0 12px" },
});

const extensions = [python(), theme, EditorView.lineWrapping];

export function CodeEditor({
  value,
  onChange,
  readOnly,
}: {
  value: string;
  onChange?: (v: string) => void;
  readOnly?: boolean;
}) {
  const dark = useDark();
  return (
    <CodeMirror
      value={value}
      theme={dark ? "dark" : "light"}
      onChange={onChange}
      readOnly={readOnly}
      editable={!readOnly}
      extensions={extensions}
      height="100%"
      style={{ height: "100%" }}
      basicSetup={{
        foldGutter: false,
        autocompletion: false,
        highlightActiveLine: !readOnly,
        highlightActiveLineGutter: !readOnly,
        searchKeymap: false,
      }}
    />
  );
}
