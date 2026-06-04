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
const nav = document.querySelector("[data-nav]");
const pageDescription = document.querySelector("[data-page-description]");
const pageTitle = document.querySelector("[data-page-title]");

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

function renderNav(activePage) {
  nav.innerHTML = "";

  for (const page of pages) {
    const slug = page.file.replace(/\.md$/, "");
    const link = document.createElement("a");
    link.className = "nav-link";
    link.href = `#/${slug}`;
    link.textContent = page.nav;

    if (page.file === activePage.file) {
      link.setAttribute("aria-current", "page");
    }

    nav.append(link);
  }
}

async function renderPage() {
  const page = pageForSlug(currentSlug());

  renderNav(page);
  pageDescription.textContent = page.description;
  pageTitle.textContent = page.title;
  content.innerHTML = '<p class="loading">Loading page...</p>';
  document.title = `${page.title} | Seeker Week`;

  try {
    const response = await fetch(`content/${page.file}`, { cache: "no-cache" });

    if (!response.ok) {
      throw new Error(`Could not load ${page.file}`);
    }

    const markdown = await response.text();
    const html = marked.parse(markdown, {
      gfm: true,
      headerIds: true,
      mangle: false,
    });

    content.innerHTML = DOMPurify.sanitize(html, {
      ADD_ATTR: ["target"],
    });

    content.querySelectorAll("a[href^='http']").forEach((link) => {
      link.rel = "noopener noreferrer";
      link.target = "_blank";
    });

    content.querySelectorAll("pre code").forEach((block) => {
      hljs.highlightElement(block);
    });

    article.scrollTo({ top: 0 });
    closeDrawer();
  } catch (error) {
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

window.addEventListener("hashchange", renderPage);

renderPage();
