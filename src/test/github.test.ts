import { describe, expect, it } from "vitest";

import { CACHE_TTL_MS, filterRepos, isCacheFresh, type Repo } from "@/lib/github";

const repo = (over: Partial<Repo>): Repo => ({
  id: 1,
  name: "repo",
  description: null,
  language: "Dart",
  stars: 0,
  forks: 0,
  updatedAt: "2026-01-01T00:00:00Z",
  url: "https://github.com/Rohan2002-33/repo",
  homepage: null,
  fork: false,
  archived: false,
  ...over,
});

const repos = [
  repo({ id: 1, name: "notes_app" }),
  repo({ id: 2, name: "a-fork", fork: true }),
  repo({ id: 3, name: "old", archived: true }),
  repo({ id: 4, name: "ContentCraft", language: "JavaScript" }),
];

describe("filterRepos", () => {
  it("hides forks and archived repositories by default", () => {
    const names = filterRepos(repos, { query: "", language: null, includeForksAndArchived: false });
    expect(names.map((r) => r.name)).toEqual(["notes_app", "ContentCraft"]);
  });

  it("shows forks and archived repositories when the option is on", () => {
    expect(
      filterRepos(repos, { query: "", language: null, includeForksAndArchived: true }),
    ).toHaveLength(4);
  });

  it("filters by language and search text", () => {
    expect(
      filterRepos(repos, { query: "craft", language: "JavaScript", includeForksAndArchived: false }),
    ).toHaveLength(1);
  });
});

describe("isCacheFresh", () => {
  it("keeps saved GitHub data for the cache window, then asks again", () => {
    expect(isCacheFresh(0, CACHE_TTL_MS - 1)).toBe(true);
    expect(isCacheFresh(0, CACHE_TTL_MS)).toBe(false);
  });
});
