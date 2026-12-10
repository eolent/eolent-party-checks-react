// Takes a newer OpenAPI description of the module for @eolent/party-checks: from a file (the golden file of eolent-party-checks-dotnet, openapi/party-checks.v1.json, at the release of the same
// version) or from the URL of a running backend that has the Party checks module (and Parties) (/openapi/v1.json).
//   node scripts/refresh-api-spec.ts <path or URL>
import { readFileSync, writeFileSync } from "node:fs";

const source = process.argv[2];
if (!source) {
  console.error("Usage: node scripts/refresh-api-spec.ts <path or URL of an OpenAPI 3.1 description>");
  process.exit(2);
}

const text = /^https?:\/\//.test(source) ? await (await fetch(source)).text() : readFileSync(source, "utf8");
const description = JSON.parse(text) as { openapi?: string };
if (!description.openapi?.startsWith("3.1")) {
  console.error("That is not an OpenAPI 3.1 description.");
  process.exit(1);
}

// Written as it came (after the check that it is OpenAPI 3.1), so the copy equals the golden file byte for byte.
writeFileSync(new URL("../packages/party-checks/openapi/party-checks.v1.json", import.meta.url), text);
console.log("packages/party-checks/openapi/party-checks.v1.json written. Run: pnpm api:generate");
