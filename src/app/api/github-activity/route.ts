import { NextResponse } from "next/server";
import * as Sentry from "@sentry/nextjs";

const GITHUB_USERNAME = process.env.NEXT_PUBLIC_GITHUB_USERNAME || "strattegia-mp3";
const GITHUB_TOKEN = process.env.GITHUB_TOKEN;

type GitHubRepository = {
  name: string;
  description: string | null;
  url: string;
  stargazerCount: number;
  forkCount: number;
  primaryLanguage: { name: string; color: string | null } | null;
  isPrivate?: boolean;
};

type GitHubGraphQLResponse = {
  data?: {
    user?: {
      contributionsCollection: {
        contributionCalendar: {
          totalContributions: number;
          weeks: Array<{
            contributionDays: Array<{ contributionCount: number; date: string }>;
          }>;
        };
      };
      pinnedItems?: { nodes?: GitHubRepository[] };
      repositories?: { nodes?: GitHubRepository[] };
    };
  };
  errors?: unknown[];
};

/**
 * Busca contribuições dos últimos 52 semanas via GitHub GraphQL API
 * e os 6 repos públicos com mais stars.
 *
 * GET /api/github-activity
 * Cache: revalidate a cada 1h (edge-cached pelo Next.js)
 */
export const revalidate = 3600;

const GRAPHQL_QUERY = `
  query($login: String!) {
    user(login: $login) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              contributionCount
              date
            }
          }
        }
      }
      pinnedItems(first: 6, types: [REPOSITORY]) {
        nodes {
          ... on Repository {
            name
            description
            url
            stargazerCount
            forkCount
            primaryLanguage { name color }
            isPrivate
          }
        }
      }
      repositories(
        first: 6
        orderBy: { field: STARGAZERS, direction: DESC }
        privacy: PUBLIC
        isFork: false
      ) {
        nodes {
          name
          description
          url
          stargazerCount
          forkCount
          primaryLanguage { name color }
        }
      }
    }
  }
`;

export async function GET() {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(GITHUB_TOKEN ? { Authorization: `Bearer ${GITHUB_TOKEN}` } : {}),
  };

  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers,
      body: JSON.stringify({ query: GRAPHQL_QUERY, variables: { login: GITHUB_USERNAME } }),
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      Sentry.captureMessage("GitHub GraphQL request failed", {
        level: "warning",
        tags: { endpoint: "github-activity", status: String(res.status) },
      });
      return NextResponse.json({ error: "GitHub API error" }, { status: res.status });
    }

    const { data, errors } = (await res.json()) as GitHubGraphQLResponse;

    if (errors || !data?.user) {
      Sentry.captureMessage("GitHub GraphQL response had errors", {
        level: "warning",
        tags: { endpoint: "github-activity" },
      });
      return NextResponse.json({ error: "No data returned" }, { status: 502 });
    }

    const { contributionCalendar } = data.user.contributionsCollection;
    const pinnedRepos = data.user.pinnedItems?.nodes ?? [];
    const topRepos = data.user.repositories?.nodes ?? [];

    // Usa pinned se disponíveis, senão cai para top por stars
    const repos = (pinnedRepos.length > 0 ? pinnedRepos : topRepos)
      .filter((repository) => !repository.isPrivate)
      .slice(0, 6);

    return NextResponse.json(
      {
        totalContributions: contributionCalendar.totalContributions,
        weeks: contributionCalendar.weeks,
        repos,
      },
      {
        headers: {
          "Cache-Control":
            "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
        },
      },
    );
  } catch (error) {
    Sentry.captureException(error, {
      tags: { endpoint: "github-activity", operation: "request" },
    });
    return NextResponse.json({ error: "Fetch failed" }, { status: 500 });
  }
}
