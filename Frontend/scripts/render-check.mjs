/**
 * Renders the rich-text call sites through real React, in both locales.
 *
 * This exists because the request-level contract tests never rendered React and
 * so could not have caught the defect they missed: the broken branch sits behind
 * `hydrated && submittedEmail`, which is false during SSR. It only runs in the
 * browser after hydration — which is why fetching the page HTML looked fine
 * while the page threw on the client.
 *
 * Two failure modes are checked, because next-intl has two:
 *
 *   1. THROWING — a function supplied for a value placeholder is substituted
 *      into the tree and React throws "Functions are not valid as a React
 *      child". This was the reported bug.
 *   2. SILENT — a missing tag handler or missing argument does NOT throw.
 *      next-intl reports it to `onError` and returns fallback text, so the page
 *      renders while showing the wrong thing. Only catching throws would miss
 *      this entirely, so onError is treated as a failure too.
 *
 * Usage: node scripts/render-check.mjs
 */
import fs from "node:fs";
import path from "node:path";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createTranslator } from "next-intl";

const SRC = path.resolve(import.meta.dirname, "..", "src");
const messages = {
  en: JSON.parse(fs.readFileSync(path.join(SRC, "messages/en.json"), "utf8")),
  ar: JSON.parse(fs.readFileSync(path.join(SRC, "messages/ar.json"), "utf8")),
};

const EMAIL = "ahmed.mostafa@example.com";
const h = React.createElement;

/** Every t.rich() call site in the app, with the args its component passes. */
const CASES = [
  {
    name: "register/verify — bodyWithEmail",
    key: "auth.register.verify.bodyWithEmail",
    args: () => ({
      email: EMAIL,
      addr: (chunks) => h("span", { className: "font-medium text-text" }, chunks),
    }),
    expect: (html) => html.includes(EMAIL) && html.includes("<span"),
  },
];

let failed = 0;

/**
 * Renders while capturing every channel a defect can escape through.
 *
 * console.error is the load-bearing one. React 19 does NOT throw on a function
 * child — it logs "Functions are not valid as a React child" and drops the
 * value, so the page renders with a hole in it. A try/catch sees nothing and
 * next-intl's onError sees nothing either, because the argument WAS supplied;
 * it was just the wrong type. Intercepting console.error is what makes the
 * reported symptom detectable at all.
 */
function renderCapturing(node) {
  const consoleErrors = [];
  const original = console.error;
  console.error = (...args) => consoleErrors.push(String(args[0]));
  try {
    return { html: renderToStaticMarkup(node), threw: "", consoleErrors };
  } catch (error) {
    return { html: "", threw: error.message.split("\n")[0], consoleErrors };
  } finally {
    console.error = original;
  }
}

for (const locale of ["en", "ar"]) {
  for (const c of CASES) {
    const intlErrors = [];
    const t = createTranslator({
      locale,
      messages: messages[locale],
      onError: (error) => intlErrors.push(error.code ?? String(error)),
    });

    const { html, threw, consoleErrors } = renderCapturing(
      h(React.Fragment, null, t.rich(c.key, c.args())),
    );

    const ok =
      !threw &&
      intlErrors.length === 0 &&
      consoleErrors.length === 0 &&
      c.expect(html);
    if (!ok) failed++;
    console.log(`  [${locale}] ${ok ? "PASS" : "FAIL"}  ${c.name}`);
    if (threw) console.log(`         threw: ${threw}`);
    if (intlErrors.length) console.log(`         onError: ${intlErrors.join(", ")}`);
    if (consoleErrors.length)
      console.log(`         console.error: ${consoleErrors[0].slice(0, 90)}`);
    if (ok) console.log(`         ${html.replace(/\s+/g, " ").slice(0, 130)}`);
  }

  /**
   * Regression guard, pinned to a fixture rather than the catalogue.
   *
   * It reproduces the ORIGINAL defect shape — a value placeholder `{email}`
   * with a function supplied for it — so it keeps testing the real bug however
   * the catalogue is later reworded. Asserting against the live message instead
   * would quietly stop testing anything the moment the message changed, which
   * is precisely how the defect survived the first time.
   */
  const intlErrors = [];
  const guard = createTranslator({
    locale,
    messages: { fixture: "link to {email}." },
    onError: (error) => intlErrors.push(error.code ?? String(error)),
  });

  const result = renderCapturing(
    h(React.Fragment, null, guard.rich("fixture", { email: () => h("span", null, EMAIL) })),
  );

  const reproduced =
    Boolean(result.threw) ||
    intlErrors.length > 0 ||
    result.consoleErrors.some((e) => /not valid as a React child/.test(e));

  if (!reproduced) failed++;
  console.log(
    `  [${locale}] ${reproduced ? "PASS" : "FAIL"}  guard: function-for-placeholder is still detectable`,
  );
  console.log(
    `         detected via ${
      result.threw
        ? "throw"
        : result.consoleErrors.length
          ? "console.error"
          : "next-intl onError"
    } — output was "${result.html}" (value silently dropped)`,
  );
  console.log("");
}

console.log(failed === 0 ? "render check: all passed." : `render check: ${failed} failure(s).`);
process.exitCode = failed === 0 ? 0 : 1;
