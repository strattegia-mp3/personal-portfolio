import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const outputUrl = new URL(
  "../src/resources/linkedin-profile.generated.json",
  import.meta.url,
);
const accessToken = process.env.LINKEDIN_ACCESS_TOKEN;

if (!accessToken) {
  console.log(
    "LINKEDIN_ACCESS_TOKEN is not configured; keeping the existing LinkedIn snapshot.",
  );
  process.exit(0);
}

const response = await fetch("https://api.linkedin.com/rest/userinfo", {
  headers: {
    Authorization: `Bearer ${accessToken}`,
    "LinkedIn-Version": "202401",
  },
});

if (!response.ok) {
  throw new Error(
    `LinkedIn userinfo request failed with HTTP ${response.status}. Refresh the access token and verify the profile scope.`,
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
