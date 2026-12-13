// Lists public repos that are not already featured, so new work appears automatically.
const USER = "andoescode";
const HIDDEN = new Set([
  "andoescode.github.io",
  "autonomous-sar-ops-core",
  "RFML",
  "deep-ml",
]);

document.getElementById("year").textContent = new Date().getFullYear();

async function loadRepos() {
  const status = document.getElementById("repo-status");
  const list = document.getElementById("repo-list");
  try {
    const res = await fetch(`https://api.github.com/users/${USER}/repos?per_page=100&sort=updated`);
    if (!res.ok) throw new Error(res.status);
    const repos = (await res.json()).filter((r) => !r.fork && !r.archived && !HIDDEN.has(r.name));

    if (repos.length === 0) {
      status.textContent = "Nothing else yet.";
      return;
    }
    status.remove();

    for (const r of repos) {
      const li = document.createElement("li");
      const left = document.createElement("div");
      const link = document.createElement("a");
      link.href = r.html_url;
      link.textContent = r.name;
      left.append(link);
      if (r.description) {
        const desc = document.createElement("span");
        desc.className = "desc";
        desc.textContent = r.description;
        left.append(desc);
      }
      const lang = document.createElement("span");
      lang.className = "lang";
      lang.textContent = r.language || "";
      li.append(left, lang);
      list.append(li);
    }
  } catch {
    status.innerHTML = `See all repositories on <a href="https://github.com/${USER}?tab=repositories">GitHub</a>.`;
  }
}

loadRepos();
