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
    { token: "", foreground: "c9c2d6", background: "14111b" },
    { token: "comment", foreground: "5f586e", fontStyle: "italic" },
    { token: "keyword", foreground: "f07a9a", fontStyle: "bold" },
    { token: "constant", foreground: "fec98d" },
    { token: "number", foreground: "fec98d" },
    { token: "string", foreground: "fd9567" },
    { token: "delimiter", foreground: "6d6580" },
  ],
  colors: {
    "editor.foreground": "#c9c2d6",
    "editor.background": "#14111b",
    "editor.selectionBackground": "#4a1f4a",
    "editor.lineHighlightBackground": "#1b1724",
    "editor.lineHighlightBorder": "#1b1724",
    "editorCursor.foreground": "#fd9567",
    "editorWhitespace.foreground": "#2e2838",
    "editorLineNumber.foreground": "#4a4458",
    "editorLineNumber.activeForeground": "#a39bb5",
    "editorBracketHighlight.foreground1": "#a39bb5",
    "editorBracketHighlight.foreground2": "#e0618a",
    "editorBracketHighlight.foreground3": "#fd9567",
    "editorOverviewRuler.border": "#14111b",
    "scrollbar.shadow": "#00000000",
    "editorError.foreground": "#ff6b81",
    "scrollbarSlider.background": "#ffffff14",
    "scrollbarSlider.hoverBackground": "#ffffff24",
    "scrollbarSlider.activeBackground": "#ffffff33",
  },
};
monaco.editor.defineTheme("mug", theme);
monaco.editor.setTheme("mug");

window.monaco = monaco;
