const pages = [
  {
    description: "Workshop overview, daily flow, and the fastest way to get oriented.",
    file: "home.md",
    nav: "Start Here",
    title: "Seeker Week",
  },
  {
    description: "The June 15-19 workshop rhythm and daily themes.",
    file: "schedule.md",
    nav: "Schedule",
    title: "Schedule",
  },
  {
    description: "Environment checks and starter commands for mobile builders.",
    file: "setup.md",
    nav: "Setup",
    title: "Setup",
  },
  {
    description: "Pick the workshop path that matches your app and Friday demo.",
    file: "build-tracks.md",
    nav: "Build Tracks",
    title: "Build Tracks",
  },
  {
    description: "Turn a demo into a signed APK and dApp Store submission path.",
    file: "publishing.md",
    nav: "Publishing",
    title: "Publishing",
  },
  {
    description: "Longer context for building on Solana Mobile Seeker.",
    file: "seeker-context.md",
    nav: "Seeker Context",
    title: "Seeker Context",
  },
  {
    description: "Official docs, SDKs, support channels, and publishing links.",
    file: "resources.md",
    nav: "Resources",
    title: "Resources",
  },
];

const article = document.querySelector("[data-page]");
const content = document.querySelector("[data-content]");
const drawer = document.querySelector("[data-drawer]");
const drawerToggle = document.querySelector("[data-drawer-toggle]");
const globalProgress = document.querySelector("[data-global-progress]");
const globalProgressBar = document.querySelector("[data-global-progress-bar]");
const globalProgressLabel = document.querySelector("[data-global-progress-label]");
const globalProgressMeta = document.querySelector("[data-global-progress-meta]");
const nav = document.querySelector("[data-nav]");
const pageDescription = document.querySelector("[data-page-description]");
const pageProgress = document.querySelector("[data-page-progress]");
const pageProgressBar = document.querySelector("[data-page-progress-bar]");
const pageProgressCount = document.querySelector("[data-page-progress-count]");
const pageProgressMeter = document.querySelector("[data-page-progress-meter]");
const pageProgressTitle = document.querySelector("[data-page-progress-title]");
const pageTitle = document.querySelector("[data-page-title]");
const resetProgress = document.querySelector("[data-reset-progress]");

const markdownCache = new Map();
const storageKey = "seeker-week-progress-v1";
const taskCatalog = new Map();

let progressState = readProgressState();

function closeDrawer() {
  drawerToggle.setAttribute("aria-expanded", "false");
  drawer.removeAttribute("data-open");
}

function currentSlug() {
  const hash = window.location.hash.replace(/^#\/?/, "");
  return hash || "home";
}

function pageForSlug(slug) {
  return pages.find((page) => page.file.replace(/\.md$/, "") === slug) || pages[0];
}

function extractTasks(markdown, page) {
  const seen = new Map();
  const slug = slugForPage(page);
  const tasks = [];
  const taskPattern = /^\s*[-*+] \[( |x|X)\] (.+)$/;

  for (const line of markdown.split("\n")) {
    const match = line.match(taskPattern);

    if (!match) {
      continue;
    }

    const defaultDone = match[1].toLowerCase() === "x";
    const label = normalizeTaskText(match[2]);
    const name = slugify(label) || `task-${tasks.length + 1}`;
    const occurrence = (seen.get(name) || 0) + 1;

    seen.set(name, occurrence);

    tasks.push({
      defaultDone,
      id: `${slug}:${name}${occurrence > 1 ? `-${occurrence}` : ""}`,
      label,
    });
  }

  return tasks;
}

function globalStats() {
  const trackedPages = pages.filter((page) => pageStats(page).total > 0);
  const completedPages = trackedPages.filter((page) => pageStats(page).remaining === 0).length;
  const done = trackedPages.reduce((total, page) => total + pageStats(page).done, 0);
  const total = trackedPages.reduce((sum, page) => sum + pageStats(page).total, 0);

  return {
    completedPages,
    done,
    total,
    trackedPages: trackedPages.length,
  };
}

function hasSavedTask(task) {
  return Object.prototype.hasOwnProperty.call(progressState.tasks, task.id);
}

function isTaskDone(task) {
  return hasSavedTask(task) ? progressState.tasks[task.id] === true : task.defaultDone;
}

async function loadMarkdown(page) {
  const slug = slugForPage(page);

  if (markdownCache.has(slug)) {
    return markdownCache.get(slug);
  }

  const response = await fetch(`content/${page.file}`, { cache: "no-cache" });

  if (!response.ok) {
    throw new Error(`Could not load ${page.file}`);
  }

  const markdown = await response.text();
  markdownCache.set(slug, markdown);

  return markdown;
}

async function loadTaskCatalog() {
  await Promise.allSettled(
    pages.map(async (page) => {
      const markdown = await loadMarkdown(page);
      taskCatalog.set(slugForPage(page), extractTasks(markdown, page));
    }),
  );

  for (const page of pages) {
    const slug = slugForPage(page);

    if (!taskCatalog.has(slug)) {
      taskCatalog.set(slug, []);
    }
  }
}

function normalizeTaskText(text) {
  return text
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/[*_~]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function pageStats(page) {
  const tasks = taskCatalog.get(slugForPage(page)) || [];
  const done = tasks.filter((task) => isTaskDone(task)).length;

  return {
    done,
    remaining: tasks.length - done,
    total: tasks.length,
  };
}

function progressPercent(done, total) {
  if (total === 0) {
    return 0;
  }

  return Math.round((done / total) * 100);
}

function readProgressState() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));

    if (saved && typeof saved === "object" && saved.tasks && typeof saved.tasks === "object") {
      return {
        tasks: saved.tasks,
      };
    }
  } catch (error) {
    console.warn("Progress state could not be loaded.", error);
  }

  return {
    tasks: {},
  };
}

function renderGlobalProgress() {
  const stats = globalStats();
  const percent = progressPercent(stats.done, stats.total);

  globalProgress.hidden = stats.total === 0;
  globalProgressBar.style.width = `${percent}%`;
  globalProgressLabel.textContent = `${stats.done}/${stats.total} tasks done`;
  globalProgressMeta.textContent = `${stats.completedPages}/${stats.trackedPages} pages complete`;
  resetProgress.disabled = stats.done === 0 && Object.keys(progressState.tasks).length === 0;
}

function renderNav(activePage) {
  nav.innerHTML = "";

  for (const page of pages) {
    const slug = page.file.replace(/\.md$/, "");
    const stats = pageStats(page);
    const link = document.createElement("a");
    const label = document.createElement("span");

    link.className = "nav-link";
    link.href = `#/${slug}`;
    label.className = "nav-label";
    label.textContent = page.nav;
    link.append(label);

    if (page.file === activePage.file) {
      link.setAttribute("aria-current", "page");
    }

    if (stats.total > 0) {
      const status = document.createElement("span");

      link.classList.toggle("is-page-complete", stats.remaining === 0);
      status.className = "nav-status";
      status.textContent = stats.remaining === 0 ? "Done" : `${stats.remaining} left`;
      link.append(status);
    }

    nav.append(link);
  }
}

function renderPageProgress(page) {
  const stats = pageStats(page);
  const percent = progressPercent(stats.done, stats.total);

  pageProgress.hidden = stats.total === 0;

  if (stats.total === 0) {
    return;
  }

  pageProgress.classList.toggle("is-complete", stats.remaining === 0);
  pageProgressBar.style.width = `${percent}%`;
  pageProgressCount.textContent =
    stats.remaining === 0
      ? `${stats.total}/${stats.total} tasks done`
      : `${stats.done}/${stats.total} tasks done, ${stats.remaining} left`;
  pageProgressMeter.setAttribute("aria-valuenow", String(percent));
  pageProgressTitle.textContent = stats.remaining === 0 ? `${page.title} complete` : `${page.title} progress`;
}

function renderProgressSurfaces(activePage) {
  renderNav(activePage);
  renderGlobalProgress();
  renderPageProgress(activePage);
}

function resetProgressState() {
  progressState = {
    tasks: {},
  };

  try {
    localStorage.removeItem(storageKey);
  } catch (error) {
    console.warn("Progress state could not be reset.", error);
  }

  renderPage();
}

function saveProgressState() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(progressState));
  } catch (error) {
    console.warn("Progress state could not be saved.", error);
  }
}

function setTaskState(taskId, isDone) {
  progressState.tasks[taskId] = isDone;
  saveProgressState();
}

function slugForPage(page) {
  return page.file.replace(/\.md$/, "");
}

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
}

function wireTaskInputs(page) {
  const inputs = Array.from(content.querySelectorAll("input[type='checkbox']"));
  const tasks = taskCatalog.get(slugForPage(page)) || [];

  inputs.forEach((input, index) => {
    const task = tasks[index];

    if (!task) {
      return;
    }

    const item = input.closest("li");

    input.checked = isTaskDone(task);
    input.dataset.taskId = task.id;
    input.disabled = false;

    item?.classList.add("checklist-task");
    item?.toggleAttribute("data-complete", input.checked);

    input.addEventListener("change", () => {
      setTaskState(task.id, input.checked);
      item?.toggleAttribute("data-complete", input.checked);
      renderProgressSurfaces(page);
    });
  });
}

async function renderPage() {
  const page = pageForSlug(currentSlug());

  pageDescription.textContent = page.description;
  pageTitle.textContent = page.title;
  content.innerHTML = '<p class="loading">Loading page...</p>';
  document.title = `${page.title} | Seeker Week`;

  try {
    await progressReady;

    const markdown = await loadMarkdown(page);
    const html = marked.parse(markdown, {
      gfm: true,
      headerIds: true,
      mangle: false,
    });

    content.innerHTML = DOMPurify.sanitize(html, {
      ADD_ATTR: ["checked", "class", "disabled", "target", "type"],
      ADD_TAGS: ["input"],
    });

    content.querySelectorAll("a[href^='http']").forEach((link) => {
      link.rel = "noopener noreferrer";
      link.target = "_blank";
    });

    content.querySelectorAll("pre code").forEach((block) => {
      hljs.highlightElement(block);
    });

    wireTaskInputs(page);
    renderProgressSurfaces(page);
    article.scrollTo({ top: 0 });
    closeDrawer();
  } catch (error) {
    renderProgressSurfaces(page);
    content.innerHTML = `
      <div class="error-state">
        <h2>Page unavailable</h2>
        <p>${error.message}</p>
      </div>
    `;
  }
}

drawerToggle.addEventListener("click", () => {
  const isOpen = drawerToggle.getAttribute("aria-expanded") === "true";
  drawerToggle.setAttribute("aria-expanded", String(!isOpen));
  drawer.toggleAttribute("data-open", !isOpen);
});

resetProgress.addEventListener("click", () => {
  if (window.confirm("Reset all Seeker Week progress?")) {
    resetProgressState();
  }
});

window.addEventListener("hashchange", renderPage);

const progressReady = loadTaskCatalog();

renderPage();
