// Single entry point for GitHub data: fetch, browser cache, conditional requests and fallback.
// Kept in one module so it can later move behind a server-side, token-authenticated fetch.

export interface Repo {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stars: number;
  forks: number;
  updatedAt: string;
  url: string;
  homepage: string | null;
  fork: boolean;
  archived: boolean;
}

export interface RepoResult {
  repos: Repo[];
  fetchedAt: number | null;
  /** True when GitHub could not be reached and older saved data is shown instead. */
  stale: boolean;
  error: string | null;
}

interface CacheEntry {
  etag: string | null;
  fetchedAt: number;
  repos: Repo[];
}

export const CACHE_TTL_MS = 45 * 60 * 1000;
export const MANUAL_REFRESH_COOLDOWN_MS = 60 * 1000;

const cacheKey = (username: string) => `github-repos:v1:${username}`;

export function isCacheFresh(fetchedAt: number, now: number): boolean {
  return now - fetchedAt < CACHE_TTL_MS;
}

export interface RepoFilter {
  query: string;
  language: string | null;
  includeForksAndArchived: boolean;
}

/** Forks and archived repositories are hidden unless explicitly included. */
export function filterRepos(repos: readonly Repo[], filter: RepoFilter): Repo[] {
  const q = filter.query.trim().toLowerCase();
  return repos.filter((repo) => {
    if (!filter.includeForksAndArchived && (repo.fork || repo.archived)) return false;
    if (filter.language && repo.language !== filter.language) return false;
    if (!q) return true;
    return (
      repo.name.toLowerCase().includes(q) || (repo.description ?? "").toLowerCase().includes(q)
    );
  });
}

function readCache(username: string): CacheEntry | null {
  try {
    const raw = window.localStorage.getItem(cacheKey(username));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CacheEntry;
    return Array.isArray(parsed.repos) && typeof parsed.fetchedAt === "number" ? parsed : null;
  } catch {
    return null;
  }
}

function writeCache(username: string, entry: CacheEntry) {
  try {
    window.localStorage.setItem(cacheKey(username), JSON.stringify(entry));
  } catch {
    // Storage may be full or blocked; the page still works without the cache.
  }
}

interface ApiRepo {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  html_url: string;
  homepage: string | null;
  fork: boolean;
  archived: boolean;
}

function toRepo(r: ApiRepo): Repo {
  return {
    id: r.id,
    name: r.name,
    description: r.description,
    language: r.language,
    stars: r.stargazers_count,
    forks: r.forks_count,
    updatedAt: r.updated_at,
    url: r.html_url,
    homepage: r.homepage && r.homepage.trim() ? r.homepage : null,
    fork: r.fork,
    archived: r.archived,
  };
}

export async function loadRepos(username: string, options: { force: boolean }): Promise<RepoResult> {
  const cached = readCache(username);
  const now = Date.now();
  if (cached && !options.force && isCacheFresh(cached.fetchedAt, now)) {
    return { repos: cached.repos, fetchedAt: cached.fetchedAt, stale: false, error: null };
  }

  const fallback = (message: string): RepoResult =>
    cached
      ? { repos: cached.repos, fetchedAt: cached.fetchedAt, stale: true, error: null }
      : { repos: [], fetchedAt: null, stale: false, error: message };

  try {
    const headers: Record<string, string> = { Accept: "application/vnd.github+json" };
    if (cached?.etag) headers["If-None-Match"] = cached.etag;
    const response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=100`,
      { headers },
    );

    if (response.status === 304 && cached) {
      const entry = { ...cached, fetchedAt: now };
      writeCache(username, entry);
      return { repos: entry.repos, fetchedAt: now, stale: false, error: null };
    }
    if (!response.ok) {
      return fallback("GitHub projects couldn't be loaded right now.");
    }

    const data = (await response.json()) as ApiRepo[];
    const repos = data.map(toRepo);
    writeCache(username, { etag: response.headers.get("ETag"), fetchedAt: now, repos });
    return { repos, fetchedAt: now, stale: false, error: null };
  } catch {
    return fallback("GitHub projects couldn't be loaded right now.");
  }
}
