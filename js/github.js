import { PROFILE, VERIFIED_REPOS_FALLBACK } from "./data.js";

const CACHE_KEY = "abhinav_gh_cache_v1";
const CACHE_TTL_MS = 15 * 60 * 1000;

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderRepos(repos, repoCountText, langsText, statusText) {
  const grid = document.getElementById("github-repos-grid");
  const countEl = document.getElementById("gh-repo-count");
  const langsEl = document.getElementById("gh-top-langs");
  const statusEl = document.getElementById("github-status-text");

  if (countEl && repoCountText) countEl.textContent = repoCountText;
  if (langsEl && langsText) langsEl.textContent = langsText;
  if (statusEl && statusText) statusEl.textContent = statusText;
  if (!grid) return;

  grid.innerHTML = repos
    .map(
      (repo) => `
      <a href="${escapeHtml(repo.url)}" target="_blank" rel="noopener noreferrer" class="gh-repo-card">
        <div>
          <div class="gh-repo-name">${escapeHtml(repo.name)}</div>
          <p class="gh-repo-desc">${escapeHtml(repo.description || "Open-source project repository.")}</p>
        </div>
        <div class="gh-repo-foot">
          <span>${escapeHtml(repo.language || "Web")}</span>
          <span>View Repo &rarr;</span>
        </div>
      </a>
    `
    )
    .join("");
}

export async function initGitHubSection() {
  // Always render verified fallback immediately so there is zero layout shift
  renderRepos(
    VERIFIED_REPOS_FALLBACK,
    "17",
    "TypeScript · JavaScript · PHP",
    `Public repositories and recent engineering work under @${PROFILE.githubHandle}.`
  );

  try {
    const cachedRaw = sessionStorage.getItem(CACHE_KEY);
    if (cachedRaw) {
      const cached = JSON.parse(cachedRaw);
      if (Date.now() - cached.ts < CACHE_TTL_MS && Array.isArray(cached.repos)) {
        renderRepos(cached.repos, cached.repoCount, cached.langs, cached.status);
        return;
      }
    }

    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${PROFILE.githubHandle}`, {
        headers: { Accept: "application/vnd.github+json" },
      }),
      fetch(`https://api.github.com/users/${PROFILE.githubHandle}/repos?sort=updated&per_page=6`, {
        headers: { Accept: "application/vnd.github+json" },
      }),
    ]);

    if (!userRes.ok || !reposRes.ok) return;

    const userData = await userRes.json();
    const reposData = await reposRes.json();
    if (!Array.isArray(reposData) || reposData.length === 0) return;

    const formatted = reposData.map((r) => ({
      name: r.name,
      language: r.language || "Web",
      description: r.description || "Public repository on GitHub.",
      url: r.html_url,
    }));

    const langCounts = {};
    reposData.forEach((r) => {
      if (r.language) langCounts[r.language] = (langCounts[r.language] || 0) + 1;
    });
    const topLangs =
      Object.entries(langCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .map(([l]) => l)
        .join(" · ") || "TypeScript · JavaScript · PHP";

    const repoCount = String(userData.public_repos ?? 17);
    const status = `Live GitHub data for @${PROFILE.githubHandle} · ${repoCount} public repositories.`;

    sessionStorage.setItem(
      CACHE_KEY,
      JSON.stringify({ ts: Date.now(), repos: formatted, repoCount, langs: topLangs, status })
    );
    renderRepos(formatted, repoCount, topLangs, status);
  } catch {
    // Keep verified static fallback silently without console errors
  }
}
