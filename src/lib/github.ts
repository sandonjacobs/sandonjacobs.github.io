/**
 * Repo details pulled from the GitHub API at build time, so the demo pages show the current
 * description, stars, language and last push without anyone editing them.
 *
 * Set GITHUB_TOKEN to avoid the 60 requests/hour limit for anonymous calls (the deploy workflow does).
 * Any failure returns null and the page falls back to what's in the Markdown file.
 */
export interface RepoInfo {
  url: string;
  description: string | null;
  stars: number;
  language: string | null;
  pushedAt: Date;
  topics: string[];
  archived: boolean;
}

const cache = new Map<string, Promise<RepoInfo | null>>();

export function getRepo(fullName: string): Promise<RepoInfo | null> {
  let hit = cache.get(fullName);
  if (!hit) {
    hit = fetchRepo(fullName);
    cache.set(fullName, hit);
  }
  return hit;
}

async function fetchRepo(fullName: string): Promise<RepoInfo | null> {
  const token = process.env.GITHUB_TOKEN;
  try {
    const res = await fetch(`https://api.github.com/repos/${fullName}`, {
      headers: {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'sandonjacobs.github.io build',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });
    if (!res.ok) {
      console.warn(`[github] ${fullName}: HTTP ${res.status}`);
      return null;
    }
    const r = await res.json();
    return {
      url: r.html_url,
      description: r.description,
      stars: r.stargazers_count,
      language: r.language,
      pushedAt: new Date(r.pushed_at),
      topics: r.topics ?? [],
      archived: r.archived,
    };
  } catch (err) {
    console.warn(`[github] ${fullName}: ${(err as Error).message}`);
    return null;
  }
}

export const repoUrl = (fullName: string) => `https://github.com/${fullName}`;
