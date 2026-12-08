import { cacheLife } from "next/cache";

export interface GitHubCommit {
  id: string;
  repo: string;
  repoUrl: string;
  message: string;
  sha: string;
  branch: string;
  createdAt: string;
}

export interface GitHubRepoSummary {
  name: string;
  description: string | null;
  language: string | null;
  stars: number;
  pushedAt: string;
  url: string;
  homepage: string | null;
}

export interface GitHubActivityData {
  username: string;
  commits: GitHubCommit[];
  repos: GitHubRepoSummary[];
  publicReposCount: number;
  followers: number;
  fetchedAt: string;
}

const GITHUB_USERNAME = "Vansh-Harit";

const FALLBACK_DATA: GitHubActivityData = {
  username: GITHUB_USERNAME,
  commits: [],
  repos: [],
  publicReposCount: 11,
  followers: 0,
  fetchedAt: "",
};

interface RawGitHubEvent {
  id: string;
  type: string;
  repo: { name: string };
  created_at: string;
  payload?: {
    ref?: string;
    head?: string;
    commits?: Array<{ sha: string; message: string }>;
  };
}

interface RawGitHubRepo {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  html_url: string;
  homepage: string | null;
  fork: boolean;
}

export async function getGitHubActivity(): Promise<GitHubActivityData> {
  "use cache";
  cacheLife("minutes");

  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "vansh-harit-portfolio",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const [userRes, eventsRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
        headers,
      }),
      fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/events/public?per_page=30`,
        {
          headers,
        }
      ),
      fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=pushed&per_page=12&type=owner`,
        {
          headers,
        }
      ),
    ]);

    const userJson = userRes.ok ? await userRes.json() : null;
    const eventsJson: RawGitHubEvent[] = eventsRes.ok
      ? await eventsRes.json()
      : [];
    const reposJson: RawGitHubRepo[] = reposRes.ok ? await reposRes.json() : [];

    const commits: GitHubCommit[] = [];
    for (const ev of eventsJson) {
      if (ev.type !== "PushEvent") continue;
      const repoShort = ev.repo.name.replace(`${GITHUB_USERNAME}/`, "");
      const branch = ev.payload?.ref?.replace("refs/heads/", "") || "main";
      const eventCommits = ev.payload?.commits || [];

      if (eventCommits.length > 0) {
        const latest = eventCommits[eventCommits.length - 1];
        const firstLine = latest.message.split("\n")[0].trim();
        commits.push({
          id: `${ev.id}-${latest.sha}`,
          repo: repoShort,
          repoUrl: `https://github.com/${ev.repo.name}/commit/${latest.sha}`,
          message: firstLine,
          sha: latest.sha.slice(0, 7),
          branch,
          createdAt: ev.created_at,
        });
      } else if (ev.payload?.head) {
        commits.push({
          id: ev.id,
          repo: repoShort,
          repoUrl: `https://github.com/${ev.repo.name}/commit/${ev.payload.head}`,
          message: `Pushed updates to ${branch}`,
          sha: ev.payload.head.slice(0, 7),
          branch,
          createdAt: ev.created_at,
        });
      }

      if (commits.length >= 6) break;
    }

    const repos: GitHubRepoSummary[] = reposJson
      .filter((r) => !r.fork && r.name !== GITHUB_USERNAME)
      .slice(0, 6)
      .map((r) => ({
        name: r.name,
        description: r.description,
        language: r.language,
        stars: r.stargazers_count,
        pushedAt: r.pushed_at,
        url: r.html_url,
        homepage: r.homepage,
      }));

    return {
      username: GITHUB_USERNAME,
      commits,
      repos,
      publicReposCount: userJson?.public_repos ?? FALLBACK_DATA.publicReposCount,
      followers: userJson?.followers ?? 0,
      fetchedAt: new Date().toISOString(),
    };
  } catch {
    return FALLBACK_DATA;
  }
}
