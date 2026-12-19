import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ExternalLink, GitFork, RefreshCw, Search, Star } from "lucide-react";
import { useMemo, useState } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import {
  MANUAL_REFRESH_COOLDOWN_MS,
  filterRepos,
  loadRepos,
  type Repo,
  type RepoResult,
} from "@/lib/github";
import { site } from "@/lib/site-config";

import { GithubIcon } from "./icons";
import { Section } from "./Section";

const PAGE_SIZE = 9;
const ALL = "all";
const queryKey = ["github-repos", site.githubUsername] as const;

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

function RepoCard({ repo }: { repo: Repo }) {
  return (
    <article className="flex flex-col rounded-2xl border bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-primary/50">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
        <h3 className="truncate text-lg font-semibold" title={repo.name}>
          {repo.name}
        </h3>
        {repo.fork || repo.archived ? (
          <span className="rounded-full border px-2.5 py-0.5 text-xs text-muted-foreground">
            {repo.fork ? "Fork" : "Archived"}
          </span>
        ) : null}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        {repo.description ?? "No description provided on GitHub."}
      </p>
      <dl className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
        {repo.language ? (
          <div className="flex items-center gap-1.5">
            <dt className="sr-only">Language</dt>
            <dd className="flex items-center gap-1.5 font-medium text-foreground">
              <span aria-hidden="true" className="bg-gradient-brand size-2 rounded-full" />
              {repo.language}
            </dd>
          </div>
        ) : null}
        <div className="flex items-center gap-1">
          <dt>
            <Star className="size-3.5" aria-hidden="true" />
            <span className="sr-only">Stars</span>
          </dt>
          <dd>{repo.stars}</dd>
        </div>
        <div className="flex items-center gap-1">
          <dt>
            <GitFork className="size-3.5" aria-hidden="true" />
            <span className="sr-only">Forks</span>
          </dt>
          <dd>{repo.forks}</dd>
        </div>
        <div className="flex items-center gap-1">
          <dt>Updated</dt>
          <dd>{formatDate(repo.updatedAt)}</dd>
        </div>
      </dl>
      <div className="mt-auto flex flex-wrap gap-2 pt-6">
        <a
          href={repo.url}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary/60 hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
        >
          <GithubIcon className="size-4" />
          Repository
          <span className="sr-only"> {repo.name} (opens in a new tab)</span>
        </a>
        {repo.homepage ? (
          <a
            href={repo.homepage}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary/60 hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
          >
            <ExternalLink className="size-4" />
            Live demo
            <span className="sr-only"> of {repo.name} (opens in a new tab)</span>
          </a>
        ) : null}
      </div>
    </article>
  );
}

export function AllProjects() {
  const queryClient = useQueryClient();
  const { data, isPending } = useQuery<RepoResult>({
    queryKey,
    queryFn: () => loadRepos(site.githubUsername, { force: false }),
    staleTime: Infinity,
    refetchOnWindowFocus: false,
    retry: false,
  });

  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState(ALL);
  const [includeAll, setIncludeAll] = useState(false);
  const [shown, setShown] = useState(PAGE_SIZE);
  const [refreshing, setRefreshing] = useState(false);
  const [coolingDown, setCoolingDown] = useState(false);

  const repos = useMemo(() => data?.repos ?? [], [data]);
  const languages = useMemo(
    () =>
      [...new Set(repos.flatMap((repo) => (repo.language ? [repo.language] : [])))].sort((a, b) =>
        a.localeCompare(b),
      ),
    [repos],
  );
  const filtered = useMemo(
    () =>
      filterRepos(repos, {
        query,
        language: language === ALL ? null : language,
        includeForksAndArchived: includeAll,
      }),
    [repos, query, language, includeAll],
  );
  const visible = filtered.slice(0, shown);

  const refresh = async () => {
    setRefreshing(true);
    const result = await loadRepos(site.githubUsername, { force: true });
    queryClient.setQueryData(queryKey, result);
    setRefreshing(false);
    setCoolingDown(true);
    window.setTimeout(() => setCoolingDown(false), MANUAL_REFRESH_COOLDOWN_MS);
  };

  return (
    <Section
      id="projects"
      eyebrow="GitHub"
      title="All projects"
      description="Loaded live from my public GitHub repositories, so new projects appear here automatically."
      tinted
    >
      <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_14rem]">
        <div className="relative">
          <Label htmlFor="repo-search" className="sr-only">
            Search projects
          </Label>
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            id="repo-search"
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setShown(PAGE_SIZE);
            }}
            placeholder="Search projects"
            className="h-11 rounded-full bg-card pl-11"
          />
        </div>
        <Select
          value={language}
          onValueChange={(value) => {
            setLanguage(value);
            setShown(PAGE_SIZE);
          }}
        >
          <SelectTrigger aria-label="Filter by language" className="h-11 w-full rounded-full bg-card">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>All languages</SelectItem>
            {languages.map((item) => (
              <SelectItem key={item} value={item}>
                {item}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Switch id="include-all" checked={includeAll} onCheckedChange={setIncludeAll} />
          <Label htmlFor="include-all" className="text-sm text-muted-foreground">
            Include forks and archived
          </Label>
        </div>
        <button
          type="button"
          onClick={refresh}
          disabled={refreshing || coolingDown || isPending}
          className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden disabled:cursor-not-allowed disabled:opacity-50"
        >
          <RefreshCw className={`size-4 ${refreshing ? "animate-spin" : ""}`} />
          {refreshing ? "Refreshing…" : coolingDown ? "Just refreshed" : "Refresh"}
        </button>
      </div>

      <div aria-live="polite">
        {data?.stale ? (
          <p className="mt-5 text-sm text-muted-foreground">
            Showing recently synchronized GitHub projects.{" "}
            <a
              href={site.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              View GitHub Profile
            </a>
          </p>
        ) : null}
      </div>

      <div className="mt-8">
        {isPending ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-label="Loading projects">
            {Array.from({ length: 6 }, (_, index) => (
              <Skeleton key={index} className="h-52 rounded-2xl" />
            ))}
          </div>
        ) : data?.error ? (
          <div className="rounded-2xl border bg-card p-8 text-center">
            <p className="text-base text-foreground">{data.error}</p>
            <p className="mt-2 text-sm text-muted-foreground">
              You can still browse everything directly on GitHub.
            </p>
            <a
              href={site.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
            >
              <GithubIcon className="size-4" /> View GitHub Profile
            </a>
          </div>
        ) : filtered.length === 0 ? (
          <p className="rounded-2xl border bg-card p-8 text-center text-sm text-muted-foreground">
            No projects match these filters.
          </p>
        ) : (
          <>
            <p className="mb-5 text-sm text-muted-foreground">
              Showing {visible.length} of {filtered.length} projects
            </p>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((repo) => (
                <RepoCard key={repo.id} repo={repo} />
              ))}
            </div>
            {filtered.length > shown ? (
              <div className="mt-10 text-center">
                <button
                  type="button"
                  onClick={() => setShown((value) => value + PAGE_SIZE)}
                  className="inline-flex h-11 items-center rounded-full border bg-card px-6 text-sm font-semibold text-foreground transition hover:-translate-y-0.5 hover:border-primary/60 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
                >
                  Load more
                </button>
              </div>
            ) : null}
          </>
        )}
      </div>
    </Section>
  );
}
