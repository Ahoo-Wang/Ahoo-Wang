// Repository stats and latest releases, fetched once per build. GitHub is a
// build-time dependency only: if it is unreachable the site still builds,
// just without numbers.
import { allProjects } from "./content";

export type RepoRelease = { tag: string; prerelease: boolean; url: string };
export type RepoStats = { stars: number; forks: number; pushedAt: string; release?: RepoRelease };

type GitHubRepo = {
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
};

type GitHubRelease = {
  tag_name?: string;
  prerelease?: boolean;
  draft?: boolean;
  html_url?: string;
  published_at?: string;
  created_at?: string;
};

type ValidRelease = GitHubRelease & { tag_name: string; html_url: string };

const isValidRelease = (r: GitHubRelease): r is ValidRelease =>
  !r.draft &&
  typeof r.tag_name === "string" &&
  r.tag_name.length > 0 &&
  typeof r.html_url === "string" &&
  r.html_url.length > 0;

/** A prerelease older than this yields to a stable release when one exists. */
export const STALE_PRERELEASE_DAYS = 180;
const isStalePrerelease = (r: ValidRelease, now = Date.now()): boolean => {
  if (!r.prerelease) return false;
  const timestamp = Date.parse(r.published_at ?? r.created_at ?? "");
  return Number.isFinite(timestamp) && now - timestamp > STALE_PRERELEASE_DAYS * 24 * 60 * 60 * 1000;
};

const repoPath = (url: string) => new URL(url).pathname.slice(1);

function githubHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "i.ahoo.me-build",
  };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  return headers;
}

async function fetchJson<T>(url: string, label: string, attempts = 3): Promise<T | null> {
  const headers = githubHeaders();
  for (let attempt = 1; ; attempt++) {
    try {
      const response = await fetch(url, { headers, signal: AbortSignal.timeout(8000) });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return (await response.json()) as T;
    } catch (error) {
      // 4xx won't fix itself; network errors and 5xx get another try.
      const message = error instanceof Error ? error.message : String(error);
      const status = Number(/HTTP (\d+)/.exec(message)?.[1]);
      if (attempt >= attempts || (status >= 400 && status < 500)) {
        console.warn(`[github] ${label}: ${message}`);
        return null;
      }
      await new Promise((resolve) => setTimeout(resolve, 500 * attempt));
    }
  }
}

async function fetchRelease(path: string, attempts = 3): Promise<RepoRelease | undefined> {
  const releases = await fetchJson<GitHubRelease[]>(
    `https://api.github.com/repos/${path}/releases?per_page=5`,
    `${path} releases — omitted`,
    attempts,
  );
  if (!Array.isArray(releases)) return undefined;
  const valid = releases.filter(isValidRelease);
  const newest = valid[0];
  if (!newest) return undefined;
  const chosen = isStalePrerelease(newest) ? (valid.find((r) => !r.prerelease) ?? newest) : newest;
  return {
    tag: chosen.tag_name,
    prerelease: Boolean(chosen.prerelease),
    url: chosen.html_url,
  };
}

async function fetchRepo(path: string, attempts = 3): Promise<[string, RepoStats] | null> {
  const [repo, release] = await Promise.all([
    fetchJson<GitHubRepo>(`https://api.github.com/repos/${path}`, `${path} — stats omitted`, attempts),
    fetchRelease(path, attempts),
  ]);
  if (!repo) return null;
  const stats: RepoStats = {
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    pushedAt: repo.pushed_at,
    ...(release ? { release } : {}),
  };
  return [path, stats];
}

let cache: Promise<Map<string, RepoStats>> | undefined;

/** Stats keyed by repository URL; repos that failed to load are absent. */
export function loadStats(): Promise<Map<string, RepoStats>> {
  cache ??= Promise.all(allProjects.map((p) => fetchRepo(repoPath(p.repo)))).then(
    (entries) =>
      new Map(
        entries
          .filter((e): e is [string, RepoStats] => e !== null)
          .map(([path, stats]) => [`https://github.com/${path}`, stats]),
      ),
  );
  return cache;
}

/** Below this, a star count is not evidence of anything, so badges hide it. */
export const NOTABLE_STARS = 10;

/** A repository counts as active if it was pushed to within this window. */
export const ACTIVE_DAYS = 30;
export const isActive = (stats: RepoStats, now = Date.now()) =>
  now - Date.parse(stats.pushedAt) <= ACTIVE_DAYS * 24 * 60 * 60 * 1000;

/** 1134 → "1.1k" */
export const compact = (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}k` : String(n));
