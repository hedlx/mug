import * as monaco from "monaco-editor/editor/editor.api.js";
import "monaco-editor/features/register.all.js";
import "monaco-editor/languages/definitions/clojure/register.js";

self.MonacoEnvironment = {
  getWorkerUrl: () => "js/editor.worker.js",
};

const theme = {
  base: "vs-dark",
  inherit: true,
  rules: [
    { token: "", foreground: "b0b0b0", background: "111111" },
    { token: "comment", foreground: "666666", fontStyle: "italic" },
    { token: "keyword", foreground: "eeeeee", fontStyle: "bold" },
    { token: "constant", foreground: "c9a26d" },
    { token: "number", foreground: "c9a26d" },
    { token: "string", foreground: "8fa876" },
    { token: "delimiter", foreground: "777777" },
  ],
  colors: {
    "editor.foreground": "#b0b0b0",
    "editor.background": "#111111",
    "editor.selectionBackground": "#3a3a3a",
    "editor.lineHighlightBackground": "#1a1a1a",
    "editor.lineHighlightBorder": "#1a1a1a",
    "editorCursor.foreground": "#eeeeee",
    "editorWhitespace.foreground": "#333333",
    "editorLineNumber.foreground": "#555555",
    "editorLineNumber.activeForeground": "#b0b0b0",
    "editorBracketHighlight.foreground1": "#999999",
    "editorBracketHighlight.foreground2": "#7f93a8",
    "editorBracketHighlight.foreground3": "#a88f7f",
    "editorOverviewRuler.border": "#111111",
    "scrollbar.shadow": "#00000000",
  },
};
monaco.editor.defineTheme("mug", theme);
monaco.editor.setTheme("mug");

window.monaco = monaco;
