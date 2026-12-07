export type TokenType =
  | "comment"
  | "string"
  | "number"
  | "keyword"
  | "function"
  | "type"
  | "property"
  | "tag"
  | "attr"
  | "variable"
  | "operator"
  | "plain";

export interface Token {
  type: TokenType;
  text: string;
}

type Rule = [TokenType, RegExp];

// ============================================
// RULES
// ============================================

const words = (list: string) =>
  new RegExp(`\\b(?:${list.split(" ").join("|")})\\b`);

const COMMENT_C: Rule = ["comment", /\/\/[^\n]*|\/\*[\s\S]*?\*\//];
const COMMENT_HASH: Rule = ["comment", /#[^\n]*/];
const COMMENT_BLOCK: Rule = ["comment", /\/\*[\s\S]*?\*\//];
const STRING_QUOTES: Rule = [
  "string",
  /"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/,
];
const STRING_SCRIPT: Rule = [
  "string",
  /`(?:\\.|[^`\\])*`|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/,
];
const NUMBER: Rule = ["number", /\b0x[\da-fA-F]+\b|\b\d+(?:\.\d+)?\b/];

const SCRIPT_KEYWORDS =
  "const let var function return if else for while do switch case break continue new this class extends import export from default async await try catch finally throw typeof instanceof in of void delete yield static interface type enum implements public private protected readonly as null undefined true false super";

const script = (jsx: boolean): Rule[] => [
  COMMENT_C,
  STRING_SCRIPT,
  NUMBER,
  ["keyword", words(SCRIPT_KEYWORDS)],
  ...(jsx ? ([["tag", /<\/?[A-Za-z][\w.]*(?=[\s>/])|\/>/]] as Rule[]) : []),
  ["function", /\b[A-Za-z_$][\w$]*(?=\s*\()/],
  ["type", /\b[A-Z][\w$]*\b/],
  ["operator", /=>|\.\.\.|[=!<>]=*|[+\-*/%&|^~?:]+/],
];

const JSON_RULES: Rule[] = [
  ["property", /"(?:\\.|[^"\\\n])*"(?=\s*:)/],
  ["string", /"(?:\\.|[^"\\\n])*"/],
  ["number", /-?\b\d+(?:\.\d+)?(?:[eE][+-]?\d+)?\b/],
  ["keyword", /\b(?:true|false|null)\b/],
];

const CSS_RULES: Rule[] = [
  COMMENT_BLOCK,
  STRING_QUOTES,
  [
    "number",
    /#[\da-fA-F]{3,8}\b|(?<![\w-])-?\d*\.?\d+(?:px|r?em|%|vh|vw|vmin|vmax|ms|s|deg|fr|ch)?(?![\w-])/,
  ],
  ["variable", /--[\w-]+/],
  ["keyword", /@[\w-]+/],
  ["property", /[a-z-]+(?=\s*:\s)/],
  ["function", /[\w-]+(?=\()/],
  ["type", /[.#][A-Za-z_][\w-]*/],
];

const HTML_RULES: Rule[] = [
  ["comment", /<!--[\s\S]*?-->/],
  STRING_QUOTES,
  ["tag", /<\/?[A-Za-z][\w:-]*|\/?>/],
  ["attr", /[\w:@.-]+(?==)/],
];

const BASH_RULES: Rule[] = [
  COMMENT_HASH,
  STRING_QUOTES,
  NUMBER,
  ["variable", /\$\{?[\w@#?*]+\}?/],
  [
    "keyword",
    words(
      "if then else elif fi for do done while case esac function in echo export source return exit",
    ),
  ],
  [
    "function",
    words("npm pnpm yarn npx git node cd ls mkdir rm cp mv cat curl sudo"),
  ],
  ["attr", /(?<=\s)--?[A-Za-z][\w-]*/],
];

const PYTHON_RULES: Rule[] = [
  COMMENT_HASH,
  [
    "string",
    /"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/,
  ],
  NUMBER,
  [
    "keyword",
    words(
      "def class return if elif else for while in not and or is import from as with try except finally raise pass break continue lambda yield None True False async await global nonlocal",
    ),
  ],
  ["function", /\b[A-Za-z_]\w*(?=\()/],
  ["type", /\b[A-Z]\w*\b/],
  ["operator", /[=!<>]=*|[+\-*/%&|^~:]+/],
];

// ============================================
// LANGUAGES
// ============================================

const LANGUAGES: Record<string, Rule[]> = {};

const register = (names: string[], rules: Rule[]) =>
  names.forEach((name) => {
    LANGUAGES[name] = rules;
  });

register(["js", "javascript", "ts", "typescript"], script(false));
register(["jsx", "tsx"], script(true));
register(["json"], JSON_RULES);
register(["css"], CSS_RULES);
register(["html", "xml", "svg"], HTML_RULES);
register(["bash", "sh", "shell", "zsh"], BASH_RULES);
register(["py", "python"], PYTHON_RULES);

const LABELS: Record<string, string> = {
  js: "JavaScript",
  javascript: "JavaScript",
  ts: "TypeScript",
  typescript: "TypeScript",
  jsx: "JSX",
  tsx: "TSX",
  json: "JSON",
  css: "CSS",
  html: "HTML",
  xml: "XML",
  svg: "SVG",
  bash: "Bash",
  sh: "Shell",
  shell: "Shell",
  zsh: "Zsh",
  py: "Python",
  python: "Python",
};

const sources = new WeakMap<Rule[], string>();

const sourceOf = (rules: Rule[]) => {
  let source = sources.get(rules);
  if (!source) {
    source = rules.map(([, rule]) => `(${rule.source})`).join("|");
    sources.set(rules, source);
  }
  return source;
};

export const getLanguageLabel = (language: string) =>
  LABELS[language.toLowerCase().trim()] ?? language.toUpperCase();

/**
 * Splits code into typed tokens for the given language
 */
export const tokenize = (code: string, language: string): Token[] => {
  const rules = LANGUAGES[language.toLowerCase().trim()];
  if (!rules) return [{ type: "plain", text: code }];

  const pattern = new RegExp(sourceOf(rules), "g");
  const tokens: Token[] = [];
  let last = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(code)) !== null) {
    if (match[0] === "") {
      pattern.lastIndex += 1;
      continue;
    }

    if (match.index > last) {
      tokens.push({ type: "plain", text: code.slice(last, match.index) });
    }

    const found = match;
    const index = rules.findIndex((_, i) => found[i + 1] !== undefined);
    tokens.push({ type: rules[index][0], text: match[0] });
    last = match.index + match[0].length;
  }

  if (last < code.length) {
    tokens.push({ type: "plain", text: code.slice(last) });
  }

  return tokens;
};

/**
 * Groups tokens into lines, tokens that span several lines are split
 */
export const splitLines = (tokens: Token[]): Token[][] => {
  const lines: Token[][] = [[]];

  tokens.forEach((token) => {
    token.text.split("\n").forEach((part, index) => {
      if (index > 0) lines.push([]);
      if (part) lines[lines.length - 1].push({ type: token.type, text: part });
    });
  });

  return lines;
};
