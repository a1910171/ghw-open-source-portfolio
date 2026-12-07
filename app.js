const IDEAS = [
  {
    title: "Open Source Issue Triage Checklist",
    level: "Beginner",
    stack: "HTML / CSS / JavaScript",
    description:
      "A clean web checklist that helps first-time contributors verify reproducible steps, tests, and PR formatting before opening a GitHub pull request."
  },
  {
    title: "README Badge & Section Builder",
    level: "Beginner",
    stack: "Vanilla JS / Markdown",
    description:
      "Generate a ready-to-paste open-source README.md with Shields.io badges, installation steps, and an MIT license snippet."
  },
  {
    title: "Pomodoro Focus Timer for Hackathons",
    level: "Beginner",
    stack: "HTML / CSS / Web Audio API",
    description:
      "A distraction-free sprint timer with customizable coding/break intervals and a session log stored in LocalStorage."
  },
  {
    title: "Git Command Cheat-Sheet Search",
    level: "Beginner",
    stack: "JavaScript / JSON",
    description:
      "Instant fuzzy search over everyday Git commands (branching, rebasing, stashing, undoing commits) with copyable examples."
  },
  {
    title: "Campus Study Room Availability Board",
    level: "Intermediate",
    stack: "TypeScript / REST API",
    description:
      "A lightweight dashboard where students can check quiet rooms, filter by power outlets and whiteboards, and share live crowd levels."
  },
  {
    title: "CLI Choose-Your-Own-Adventure Debugger",
    level: "Beginner",
    stack: "Node.js / Python",
    description:
      "An interactive text adventure where players fix production bugs, merge conflicting branches, and ship a release before the hackathon deadline."
  },
  {
    title: "Open Source License Picker",
    level: "Beginner",
    stack: "HTML / CSS / JS",
    description:
      "Answer three quick questions about your repo to compare MIT, Apache 2.0, and GPLv3 in plain language and download a LICENSE file."
  },
  {
    title: "Live API Latency & Uptime Ping Board",
    level: "Intermediate",
    stack: "JavaScript / Fetch API / Chart.js",
    description:
      "Monitor public APIs from the browser, plot response-time trends, and export incident summaries as JSON or CSV."
  }
];

const FAVORITES_KEY = "ghw_saved_ideas_v1";
const THEME_KEY = "ghw_theme_v1";

const themeToggle = document.getElementById("theme-toggle");
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll("#project-grid .card");
const difficultySelect = document.getElementById("difficulty-select");
const generateBtn = document.getElementById("generate-btn");
const ideaLevel = document.getElementById("idea-level");
const ideaStack = document.getElementById("idea-stack");
const ideaTitle = document.getElementById("idea-title");
const ideaDesc = document.getElementById("idea-desc");
const saveIdeaBtn = document.getElementById("save-idea-btn");
const copyIdeaBtn = document.getElementById("copy-idea-btn");
const favoritesList = document.getElementById("favorites-list");
const favCount = document.getElementById("fav-count");
const clearFavBtn = document.getElementById("clear-fav-btn");

let currentIdea = null;
let lastIndex = -1;

// Theme setup
function applyTheme(mode) {
  const isLight = mode === "light";
  document.body.classList.toggle("light", isLight);
  themeToggle.textContent = isLight ? "☀️" : "🌙";
  localStorage.setItem(THEME_KEY, mode);
}

applyTheme(localStorage.getItem(THEME_KEY) || "dark");

themeToggle.addEventListener("click", () => {
  const next = document.body.classList.contains("light") ? "dark" : "light";
  applyTheme(next);
});

// Project filter
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    projectCards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !match);
    });
  });
});

// Favorites storage
function loadFavorites() {
  try {
    return JSON.parse(localStorage.getItem(FAVORITES_KEY)) || [];
  } catch {
    return [];
  }
}

function saveFavorites(items) {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(items));
  renderFavorites();
}

function renderFavorites() {
  const items = loadFavorites();
  favCount.textContent = String(items.length);
  favoritesList.innerHTML = "";

  if (items.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty-state";
    empty.textContent = 'No saved ideas yet. Generate one and click "Save to Favorites".';
    favoritesList.appendChild(empty);
    return;
  }

  items.forEach((item, idx) => {
    const li = document.createElement("li");
    const text = document.createElement("span");
    text.textContent = `${item.title} (${item.level} · ${item.stack})`;

    const removeBtn = document.createElement("button");
    removeBtn.className = "text-btn";
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", () => {
      const updated = loadFavorites().filter((_, i) => i !== idx);
      saveFavorites(updated);
    });

    li.append(text, removeBtn);
    favoritesList.appendChild(li);
  });
}

// Idea generation
function pickIdea() {
  const levelFilter = difficultySelect.value;
  const pool =
    levelFilter === "all"
      ? IDEAS
      : IDEAS.filter((idea) => idea.level === levelFilter);

  if (pool.length === 0) return;

  let idx = Math.floor(Math.random() * pool.length);
  if (pool.length > 1 && idx === lastIndex) {
    idx = (idx + 1) % pool.length;
  }
  lastIndex = idx;
  currentIdea = pool[idx];

  ideaLevel.textContent = currentIdea.level;
  ideaStack.textContent = currentIdea.stack;
  ideaTitle.textContent = currentIdea.title;
  ideaDesc.textContent = currentIdea.description;
  saveIdeaBtn.disabled = false;
  copyIdeaBtn.disabled = false;
}

generateBtn.addEventListener("click", pickIdea);

saveIdeaBtn.addEventListener("click", () => {
  if (!currentIdea) return;
  const items = loadFavorites();
  const exists = items.some((i) => i.title === currentIdea.title);
  if (!exists) {
    items.unshift(currentIdea);
    saveFavorites(items);
  }
});

copyIdeaBtn.addEventListener("click", async () => {
  if (!currentIdea) return;
  const text = `${currentIdea.title} [${currentIdea.level} | ${currentIdea.stack}] - ${currentIdea.description}`;
  try {
    await navigator.clipboard.writeText(text);
    const original = copyIdeaBtn.textContent;
    copyIdeaBtn.textContent = "Copied!";
    setTimeout(() => {
      copyIdeaBtn.textContent = original;
    }, 1500);
  } catch {
    copyIdeaBtn.textContent = "Copy failed";
  }
});

clearFavBtn.addEventListener("click", () => saveFavorites([]));

renderFavorites();
