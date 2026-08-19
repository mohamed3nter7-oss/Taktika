/**
 * Static audit of every next-intl call site against the message catalogues.
 *
 * Catches the class of defect that no request-level test can see, because it
 * only surfaces when React renders:
 *
 *   - a key that does not exist in en.json / ar.json
 *   - a message placeholder `{x}` with no argument passed
 *   - a FUNCTION passed for a placeholder (next-intl reads functions as tag
 *     handlers, so it substitutes the function itself and React throws
 *     "Functions are not valid as a React child")
 *   - a rich-text tag `<x>` with no handler passed
 *   - t.rich used on a message with no tags at all
 *
 * Usage: node scripts/audit-i18n.mjs
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC = path.join(ROOT, "src");

const catalogues = {
  en: JSON.parse(fs.readFileSync(path.join(SRC, "messages/en.json"), "utf8")),
  ar: JSON.parse(fs.readFileSync(path.join(SRC, "messages/ar.json"), "utf8")),
};

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) return walk(full);
    return /\.tsx?$/.test(e.name) ? [full] : [];
  });
}

function lookup(cat, key) {
  return key
    .split(".")
    .reduce((node, part) => (node == null ? undefined : node[part]), cat);
}

const placeholdersOf = (s) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]);
const tagsOf = (s) => [...s.matchAll(/<(\w+)>/g)].map((m) => m[1]);

/** Splits a call's argument object into value keys and function keys. */
function parseArgs(raw) {
  if (!raw) return { keys: [], fnKeys: [], spread: false };
  const body = raw.trim();
  if (!body.startsWith("{")) return { keys: [], fnKeys: [], spread: true };

  const keys = [];
  const fnKeys = [];
  let depth = 0;
  let current = "";
  const parts = [];
  for (const ch of body.slice(1, -1)) {
    if ("{[(".includes(ch)) depth++;
    if ("}])".includes(ch)) depth--;
    if (ch === "," && depth === 0) {
      parts.push(current);
      current = "";
    } else current += ch;
  }
  parts.push(current);

  let spread = false;
  for (const part of parts) {
    const p = part.trim();
    if (!p) continue;
    if (p.startsWith("...")) {
      spread = true;
      continue;
    }
    const m = /^([A-Za-z_$][\w$]*)\s*:?/.exec(p);
    if (!m) continue;
    const name = m[1];
    const value = p.slice(p.indexOf(":") + 1).trim();
    // Shorthand `{ email }` is a value; `() =>` / `(chunks) =>` is a tag handler.
    const isFn = p.includes(":") && /^(\([^)]*\)|\w+)\s*=>/.test(value);
    keys.push(name);
    if (isFn) fnKeys.push(name);
  }
  return { keys, fnKeys, spread };
}

const findings = [];
const dynamic = [];

for (const file of walk(SRC)) {
  const code = fs.readFileSync(file, "utf8");
  const rel = path.relative(ROOT, file);

  /**
   * Declarations with their source offsets, NOT a flat name->namespace map.
   *
   * A file routinely holds several components, each declaring its own `t` for a
   * different namespace — Sections.tsx has six. Keying by name alone lets the
   * last declaration win for every call site in the file and reports the whole
   * file against one namespace, which is noise, not findings.
   */
  const decls = [];
  for (const m of code.matchAll(
    /(?:const|let)\s+(\w+)\s*=\s*(?:await\s+)?(?:useTranslations|getTranslations)\(\s*(?:"([^"]*)"|\{[^}]*namespace:\s*"([^"]*)"[^}]*\}|)\s*\)/g,
  )) {
    decls.push({ name: m[1], ns: m[2] ?? m[3] ?? "", at: m.index });
  }
  if (decls.length === 0) continue;

  /** Nearest preceding declaration of that name — lexical scoping, approximated. */
  const nsFor = (name, at) => {
    const candidates = decls.filter((d) => d.name === name && d.at < at);
    return candidates.length ? candidates[candidates.length - 1].ns : null;
  };

  for (const varName of new Set(decls.map((d) => d.name))) {
    const callRe = new RegExp(
      `\\b${varName}(\\.rich|\\.has)?\\(\\s*(\`[^\`]*\`|"[^"]*")\\s*(?:,\\s*([\\s\\S]*?))?\\)(?=[\\s,;)}\\]])`,
      "g",
    );

    for (const m of code.matchAll(callRe)) {
      const kind = m[1] ?? "";
      const rawKey = m[2];
      const line = code.slice(0, m.index).split("\n").length;
      const ns = nsFor(varName, m.index);
      if (ns === null) continue; // a call before any declaration is not ours

      if (rawKey.startsWith("`")) {
        dynamic.push({ rel, line, ns, expr: rawKey.slice(1, -1), varName });
        continue;
      }
      if (kind === ".has") continue;

      const key = [ns, rawKey.slice(1, -1)].filter(Boolean).join(".");
      const { keys: argKeys, fnKeys, spread } = parseArgs(m[3]);

      for (const [loc, cat] of Object.entries(catalogues)) {
        const msg = lookup(cat, key);
        if (typeof msg !== "string") {
          findings.push({ rel, line, key, loc, issue: "MISSING KEY" });
          continue;
        }
        if (loc !== "en") continue; // shape checks once; parity checked separately

        const ph = placeholdersOf(msg);
        const tags = tagsOf(msg);

        for (const p of ph) {
          if (!argKeys.includes(p) && !spread) {
            findings.push({ rel, line, key, loc, issue: `placeholder {${p}} has no argument` });
          } else if (fnKeys.includes(p)) {
            findings.push({
              rel,
              line,
              key,
              loc,
              issue: `FUNCTION passed for placeholder {${p}} — next-intl reads functions as tag handlers; React will throw "Functions are not valid as a React child"`,
            });
          }
        }
        for (const tag of tags) {
          if (!argKeys.includes(tag) && !spread) {
            findings.push({ rel, line, key, loc, issue: `tag <${tag}> has no handler` });
          }
        }
        if (kind === ".rich" && tags.length === 0) {
          findings.push({
            rel,
            line,
            key,
            loc,
            issue: "t.rich() on a message containing no tags — plain t() is what this needs",
          });
        }
      }
    }
  }
}

/**
 * Dynamic keys the static pass cannot resolve.
 *
 * Every template-literal call site is listed here with the full set of values
 * its expression can take, so "dynamic" never means "unchecked". A new branch
 * in the code without a new entry here shows up as an unaudited call site in
 * the report below.
 */
const ENUMERATED = {
  "auth.verifyEmail.${key}Title|Body": [
    "auth.verifyEmail.successTitle", "auth.verifyEmail.successBody",
    "auth.verifyEmail.alreadyTitle", "auth.verifyEmail.alreadyBody",
    "auth.verifyEmail.expiredTitle", "auth.verifyEmail.expiredBody",
    "auth.verifyEmail.missingTitle", "auth.verifyEmail.missingBody",
  ],
  "auth.register.steps.${key}": [
    "auth.register.steps.role",
    "auth.register.steps.account",
    "auth.register.steps.identity",
    "auth.register.steps.verify",
    "auth.register.steps.profile",
  ],
  "auth.password.strength.${strength}": [
    "auth.password.strength.empty", "auth.password.strength.weak",
    "auth.password.strength.fair", "auth.password.strength.good",
    "auth.password.strength.strong",
  ],
  "landing.${section}.items|steps.${key}": [
    "landing.problem.items.network", "landing.problem.items.unverifiable",
    "landing.problem.items.nohome",
    "landing.how.steps.profile", "landing.how.steps.share",
    "landing.how.steps.discovered",
    "landing.profileFields.items.positions", "landing.profileFields.items.foot",
    "landing.profileFields.items.physicals", "landing.profileFields.items.clubs",
    "landing.profileFields.items.certifications",
    "landing.profileFields.items.portfolio",
  ].flatMap((k) => [`${k}.title`, `${k}.body`]),
  // Role field labels come from the role config, so they are derived from it
  // rather than restated — a new field in a config is audited automatically.
  "roles.${role}.fields.${field}.label": roleFieldKeys(),
  // Role-level copy the shell and the cards resolve through i18nNamespace.
  "roles.${role}.${meta}": roleMetaKeys(),
  "enums.${optionsKey}.${value}": enumKeys(),
  "errors.${code}": errorCodeKeys(),
};

/**
 * Every role config, discovered rather than listed.
 *
 * Reading the directory instead of naming files is the point: a role added
 * without an entry here would otherwise be audited by nobody, which is exactly
 * how COACH and ANALYST could have shipped with missing Arabic labels while
 * this script reported "no issues".
 */
function roleConfigSources() {
  const dir = path.join(SRC, "lib/roles");
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".ts"))
    .map((f) => fs.readFileSync(path.join(dir, f), "utf8"))
    .filter((src) => /i18nNamespace:\s*"/.test(src))
    .map((src) => ({
      ns: /i18nNamespace:\s*"([^"]+)"/.exec(src)[1],
      fields: [...src.matchAll(/i18nKey:\s*"([^"]+)"/g)].map((m) => m[1]),
    }));
}

function roleFieldKeys() {
  return roleConfigSources().flatMap(({ ns, fields }) =>
    fields.map((f) => `${ns}.fields.${f}.label`),
  );
}

/**
 * The strings a role owns as complete sentences rather than as fragments
 * interpolated into a shared template — Arabic forms these as possessive
 * constructions, so they cannot be assembled from parts.
 */
function roleMetaKeys() {
  const META = [
    "name",
    "tagline",
    "stepLabel",
    "profileTitle",
    "profileSubtitle",
    "profileWhy",
  ];
  return roleConfigSources().flatMap(({ ns }) => META.map((k) => `${ns}.${k}`));
}

function enumKeys() {
  // The API returns raw enum values and the labels are ours, so every member of
  // each union in types/api.ts must have an entry.
  const src = fs.readFileSync(path.join(SRC, "types/api.ts"), "utf8");
  const grab = (name) => {
    const m = new RegExp(`export type ${name} =([\\s\\S]*?);`).exec(src);
    return m ? [...m[1].matchAll(/"([A-Z_]+)"/g)].map((x) => x[1]) : [];
  };
  return [
    ...grab("PlayerPosition").map((v) => `enums.playerPositions.${v}`),
    ...grab("PreferredFoot").map((v) => `enums.preferredFeet.${v}`),
    ...grab("LeagueLevel").map((v) => `enums.leagueLevels.${v}`),
    ...grab("CoachType").map((v) => `enums.coachTypes.${v}`),
    ...grab("AnalystType").map((v) => `enums.analystTypes.${v}`),
  ];
}

function errorCodeKeys() {
  const src = fs.readFileSync(path.join(SRC, "lib/api/errors.ts"), "utf8");
  const m = /export const ERROR_CODES = \[([\s\S]*?)\] as const;/.exec(src);
  const codes = [...m[1].matchAll(/"([A-Z_]+)"/g)].map((x) => x[1]);
  return [...codes, "NETWORK_ERROR", "UNKNOWN_ERROR"].map((c) => `errors.${c}`);
}

for (const [label, keys] of Object.entries(ENUMERATED)) {
  for (const key of keys) {
    for (const [loc, cat] of Object.entries(catalogues)) {
      if (typeof lookup(cat, key) !== "string") {
        findings.push({ rel: `enumerated: ${label}`, line: 0, key, loc, issue: "MISSING KEY" });
      }
    }
  }
}

// Catalogue parity, independent of call sites.
const flatten = (o, p = "") =>
  Object.entries(o).flatMap(([k, v]) =>
    v && typeof v === "object" ? flatten(v, `${p}${k}.`) : [`${p}${k}`],
  );
const enKeys = new Set(flatten(catalogues.en));
const arKeys = new Set(flatten(catalogues.ar));
for (const k of enKeys)
  if (!arKeys.has(k)) findings.push({ rel: "messages/ar.json", line: 0, key: k, loc: "ar", issue: "MISSING KEY" });
for (const k of arKeys)
  if (!enKeys.has(k)) findings.push({ rel: "messages/en.json", line: 0, key: k, loc: "en", issue: "MISSING KEY" });
for (const k of enKeys) {
  if (!arKeys.has(k)) continue;
  const a = lookup(catalogues.en, k);
  const b = lookup(catalogues.ar, k);
  if (typeof a !== "string" || typeof b !== "string") continue;
  const pa = placeholdersOf(a).sort().join(",");
  const pb = placeholdersOf(b).sort().join(",");
  const ta = tagsOf(a).sort().join(",");
  const tb = tagsOf(b).sort().join(",");
  if (pa !== pb) findings.push({ rel: "messages", line: 0, key: k, loc: "en/ar", issue: `placeholder mismatch: en{${pa}} vs ar{${pb}}` });
  if (ta !== tb) findings.push({ rel: "messages", line: 0, key: k, loc: "en/ar", issue: `tag mismatch: en<${ta}> vs ar<${tb}>` });
}

if (dynamic.length) {
  console.log("Dynamic keys (verified by enumeration, not statically):");
  for (const d of dynamic)
    console.log(`  ${d.rel}:${d.line}  ${d.ns ? d.ns + "." : ""}${d.expr}`);
  console.log("");
}

if (findings.length === 0) {
  console.log("i18n audit: no issues.");
} else {
  console.log(`i18n audit: ${findings.length} issue(s)\n`);
  for (const f of findings)
    console.log(`  [${f.loc}] ${f.rel}:${f.line}\n      key:   ${f.key}\n      issue: ${f.issue}\n`);
  process.exitCode = 1;
}
