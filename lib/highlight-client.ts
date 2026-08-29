import type { HighlighterCore, LanguageRegistration } from "shiki/core";

type LangModule = { default: LanguageRegistration[] };

// クライアントバンドルを肥大化させないため、対応言語を明示して遅延ロードする
const LANG_IMPORTS: Record<string, () => Promise<LangModule>> = {
  python: () => import("shiki/langs/python.mjs"),
  py: () => import("shiki/langs/python.mjs"),
  javascript: () => import("shiki/langs/javascript.mjs"),
  js: () => import("shiki/langs/javascript.mjs"),
  typescript: () => import("shiki/langs/typescript.mjs"),
  ts: () => import("shiki/langs/typescript.mjs"),
  tsx: () => import("shiki/langs/tsx.mjs"),
  jsx: () => import("shiki/langs/jsx.mjs"),
  java: () => import("shiki/langs/java.mjs"),
  c: () => import("shiki/langs/c.mjs"),
  cpp: () => import("shiki/langs/cpp.mjs"),
  go: () => import("shiki/langs/go.mjs"),
  rust: () => import("shiki/langs/rust.mjs"),
  sql: () => import("shiki/langs/sql.mjs"),
  bash: () => import("shiki/langs/bash.mjs"),
  sh: () => import("shiki/langs/bash.mjs"),
  shell: () => import("shiki/langs/bash.mjs"),
  json: () => import("shiki/langs/json.mjs"),
  html: () => import("shiki/langs/html.mjs"),
  css: () => import("shiki/langs/css.mjs"),
};

let corePromise: Promise<HighlighterCore> | null = null;

function getCore(): Promise<HighlighterCore> {
  if (!corePromise) {
    corePromise = (async () => {
      const [{ createHighlighterCore }, { createJavaScriptRegexEngine }, light, dark] = await Promise.all([
        import("shiki/core"),
        import("shiki/engine/javascript"),
        import("shiki/themes/github-light.mjs"),
        import("shiki/themes/github-dark.mjs"),
      ]);
      return createHighlighterCore({
        themes: [light.default, dark.default],
        langs: [],
        engine: createJavaScriptRegexEngine(),
      });
    })();
  }
  return corePromise;
}

export async function highlightClient(
  code: string,
  lang: string,
): Promise<{ light: string; dark: string } | null> {
  const importLang = LANG_IMPORTS[lang];
  if (!importLang) return null;
  try {
    const core = await getCore();
    if (!core.getLoadedLanguages().includes(lang)) {
      await core.loadLanguage((await importLang()).default);
    }
    return {
      light: core.codeToHtml(code, { lang, theme: "github-light" }),
      dark: core.codeToHtml(code, { lang, theme: "github-dark" }),
    };
  } catch {
    return null;
  }
}
