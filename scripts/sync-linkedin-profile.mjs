import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import nextEnv from "@next/env";

const { loadEnvConfig } = nextEnv;

const outputUrl = new URL(
  "../src/resources/linkedin-profile.generated.json",
  import.meta.url,
);

// Node does not load `.env.local` by itself. Reuse Next's loader so `npm run
// sync:linkedin` behaves locally just like the application does.
const projectDir = fileURLToPath(new URL("..", import.meta.url));
loadEnvConfig(projectDir);

const accessToken = process.env.LINKEDIN_ACCESS_TOKEN;

if (!accessToken) {
  console.log(
    "LINKEDIN_ACCESS_TOKEN is not configured; keeping the existing LinkedIn snapshot.",
  );
  process.exit(0);
}

const endpoints = [
  {
    url: "https://api.linkedin.com/v2/userinfo",
    // The legacy v2 endpoint must not receive the version header used by REST.
    headers: { Accept: "application/json" },
  },
  {
    url: "https://api.linkedin.com/rest/userinfo",
    headers: {
      Accept: "application/json",
      "LinkedIn-Version": "202401",
      "X-Restli-Protocol-Version": "2.0.0",
    },
  },
];

let response;
const statuses = [];

for (const endpoint of endpoints) {
  const attempt = await fetch(endpoint.url, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      ...endpoint.headers,
    },
  });

  statuses.push(`${new URL(endpoint.url).pathname}: ${attempt.status}`);

  if (attempt.ok) {
    response = attempt;
    break;
  }
}

if (!response) {
  throw new Error(
    `LinkedIn userinfo request failed (${statuses.join(", ")}). Check that the GitHub secret LINKEDIN_ACCESS_TOKEN is current and has the openid, profile, and email scopes.`,
  );
}

const profile = await response.json();
const currentSnapshot = JSON.parse(
  await readFile(fileURLToPath(outputUrl), "utf8"),
);

const snapshot = {
  source: "linkedin",
  syncedAt: new Date().toISOString(),
  profile: {
    name: profile.name ?? currentSnapshot.profile.name,
    givenName: profile.given_name ?? currentSnapshot.profile.givenName,
    familyName: profile.family_name ?? currentSnapshot.profile.familyName,
    // Headline is only available when the LinkedIn product grants it. Preserve
    // the previously curated fallback when the OpenID response omits it.
    headline: profile.headline ?? currentSnapshot.profile.headline,
    picture: profile.picture ?? currentSnapshot.profile.picture,
    locale: profile.locale ?? currentSnapshot.profile.locale,
  },
};

await writeFile(outputUrl, `${JSON.stringify(snapshot, null, 2)}\n`, "utf8");
console.log(`LinkedIn profile snapshot updated at ${snapshot.syncedAt}.`);
