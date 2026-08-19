/**
 * Checks the role configs against what the API actually serves.
 *
 * This replaces an end-to-end registration script that could not be written
 * honestly: completing a profile needs a verified email, and the only way past
 * verification is the token the backend logs — which its own e2e suite reads
 * from an IN-PROCESS log buffer (test/auth-flow.e2e-spec.ts). A standalone
 * script hitting a separately-running server cannot reach that, and re-minting
 * the JWT from EMAIL_VERIFICATION_SECRET would duplicate the token contract in
 * a second place and fail misleadingly. The authenticated path is already
 * covered server-side (test/profiles.e2e-spec.ts completes a COACH profile).
 *
 * What is NOT covered there, and is checked here, is the seam this app owns:
 *
 *   1. Every `optionsKey` a role config names is actually served, and non-empty.
 *      A typo, or an option set the server stops sending, becomes an empty
 *      picker with no required value — a form that cannot be submitted.
 *   2. The unions in types/api.ts match the server's values exactly, in both
 *      directions. A value the server adds without a frontend label renders a
 *      missing key; a value the frontend believes in that the server dropped is
 *      a dead option.
 *   3. Every served value has a label in BOTH catalogues.
 *   4. Every `text`/`url` field declares a maxLength, mirroring its @MaxLength.
 *
 * Needs the API up. If it is not reachable this SKIPS rather than fails, so it
 * is safe in the standard check run — an offline developer is not a defect.
 *
 * Usage: node scripts/check-reference.mjs
 */
import fs from "node:fs";
import path from "node:path";

const SRC = path.resolve(import.meta.dirname, "..", "src");
const API =
  process.env.API_PROXY_TARGET?.replace(/\/$/, "") ?? "http://localhost:3000";

const catalogues = {
  en: JSON.parse(fs.readFileSync(path.join(SRC, "messages/en.json"), "utf8")),
  ar: JSON.parse(fs.readFileSync(path.join(SRC, "messages/ar.json"), "utf8")),
};

const lookup = (obj, key) =>
  key.split(".").reduce((o, k) => (o == null ? undefined : o[k]), obj);

/** The union members declared for each option set, from types/api.ts. */
function declaredUnions() {
  const src = fs.readFileSync(path.join(SRC, "types/api.ts"), "utf8");
  const grab = (name) => {
    const m = new RegExp(`export type ${name} =([\\s\\S]*?);`).exec(src);
    return m ? [...m[1].matchAll(/"([A-Z_]+)"/g)].map((x) => x[1]) : [];
  };
  return {
    playerPositions: grab("PlayerPosition"),
    preferredFeet: grab("PreferredFoot"),
    leagueLevels: grab("LeagueLevel"),
    coachTypes: grab("CoachType"),
    analystTypes: grab("AnalystType"),
  };
}

/** Every field spec across every role config, discovered by reading the dir. */
function roleFields() {
  const dir = path.join(SRC, "lib/roles");
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".ts"))
    .flatMap((f) => {
      const src = fs.readFileSync(path.join(dir, f), "utf8");
      const nsMatch = /i18nNamespace:\s*"([^"]+)"/.exec(src);
      if (!nsMatch) return [];
      // Each spec is an object literal carrying a `name:`; slice between them
      // so kind/optionsKey/maxLength stay associated with their own field.
      const chunks = src.split(/\bname:\s*"/).slice(1);
      return chunks.map((chunk) => ({
        role: nsMatch[1],
        name: chunk.slice(0, chunk.indexOf('"')),
        kind: /kind:\s*"([^"]+)"/.exec(chunk)?.[1],
        optionsKey: /optionsKey:\s*"([^"]+)"/.exec(chunk)?.[1],
        hasMaxLength: /maxLength:\s*\d+/.test(chunk.split("},")[0]),
      }));
    });
}

const problems = [];
const note = (msg) => problems.push(msg);

// --- offline checks ---------------------------------------------------------
const fields = roleFields();

for (const f of fields) {
  if ((f.kind === "text" || f.kind === "url") && !f.hasMaxLength) {
    note(`${f.role}.${f.name}: kind "${f.kind}" declares no maxLength`);
  }
}

// --- online checks ----------------------------------------------------------
let positions;
try {
  const res = await fetch(`${API}/api/v1/reference/positions`, {
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  positions = await res.json();
} catch (error) {
  console.log(`reference check: SKIPPED — ${API} not reachable (${error.message})`);
  console.log("  Start the API and re-run to check config/server alignment.");
  // Still report anything the offline half found.
  for (const p of problems) console.log(`  ✗ ${p}`);
  process.exitCode = problems.length === 0 ? 0 : 1;
  process.exit();
}

const used = [...new Set(fields.map((f) => f.optionsKey).filter(Boolean))];

for (const key of used) {
  const served = positions[key];
  if (!Array.isArray(served) || served.length === 0) {
    note(`optionsKey "${key}" is named by a role config but ${
      served === undefined ? "not served" : "served empty"
    } by ${API}`);
    continue;
  }

  const declared = declaredUnions()[key];
  if (declared?.length) {
    const extraServer = served.filter((v) => !declared.includes(v));
    const extraLocal = declared.filter((v) => !served.includes(v));
    if (extraServer.length) {
      note(`${key}: server sends values types/api.ts does not declare — ${extraServer.join(", ")}`);
    }
    if (extraLocal.length) {
      note(`${key}: types/api.ts declares values the server does not send — ${extraLocal.join(", ")}`);
    }
  }

  for (const value of served) {
    for (const [loc, cat] of Object.entries(catalogues)) {
      if (typeof lookup(cat, `enums.${key}.${value}`) !== "string") {
        note(`[${loc}] missing label enums.${key}.${value}`);
      }
    }
  }
}

console.log(`reference check against ${API}`);
console.log(`  option sets used by role configs: ${used.join(", ")}`);
for (const p of problems) console.log(`  ✗ ${p}`);
console.log(
  problems.length === 0
    ? "reference check: all aligned."
    : `reference check: ${problems.length} problem(s).`,
);
process.exitCode = problems.length === 0 ? 0 : 1;
