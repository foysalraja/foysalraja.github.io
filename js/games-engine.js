/* =========================================
   Foysal Raja - Universal 3D Game Engine
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {
  if (typeof GAMES_DB === "undefined") return;

  if (document.getElementById("gamesGrid")) {
    initGameHub();
  }

  if (document.getElementById("gameFrame")) {
    initFullscreenPlayer();
  }
});

/* ---------------- GAME HUB (game.html) ---------------- */
function initGameHub() {
  const grid = document.getElementById("gamesGrid");
  const searchInput = document.getElementById("gameSearch");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const countLabel = document.getElementById("gamesCount");

  let activeCategory = "all";
  let searchQuery = "";

  renderRecentGames();
  renderCards();

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.category;
      renderCards();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      renderCards();
    });
  }

  function renderCards() {
    const filtered = GAMES_DB.filter((game) => {
      const matchCat =
        activeCategory === "all" || game.category === activeCategory;
      const matchSearch =
        !searchQuery ||
        game.title.toLowerCase().includes(searchQuery) ||
        game.categoryLabel.toLowerCase().includes(searchQuery) ||
        game.desc.toLowerCase().includes(searchQuery);
      return matchCat && matchSearch;
    });

    if (countLabel) {
      countLabel.textContent = `Showing ${filtered.length} of ${GAMES_DB.length} 3D Games`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align:center; padding: 45px 20px; color: #94a3b8;">
          <h3>কোনো গেম পাওয়া যায়নি!</h3>
          <p style="margin-top:6px;">অন্য নাম বা ক্যাটাগরি দিয়ে চেষ্টা করো।</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.map((game) => createGameCardHTML(game)).join("");
  }
}

function createGameCardHTML(game) {
  return `
    <article class="game-card-3d">
      <div class="card-banner" style="background: ${game.gradient}">
        <span class="badge ${game.badgeType}">${game.badge}</span>
        <div class="card-banner-icon">${game.icon}</div>
        <span class="card-mode-tag">${game.mode}</span>
      </div>
      <div class="card-body">
        <span class="card-cat">${game.categoryLabel}</span>
        <h3>${game.title}</h3>
        <p>${game.desc}</p>
        <a href="play.html?game=${encodeURIComponent(game.id)}" class="card-play-btn">
          ▶ PLAY FULLSCREEN
        </a>
      </div>
    </article>
  `;
}

function renderRecentGames() {
  const section = document.getElementById("recentSection");
  const row = document.getElementById("recentRow");
  if (!section || !row) return;

  const recentIds = JSON.parse(localStorage.getItem("fr_recent_games") || "[]");
  const recentGames = recentIds
    .map((id) => GAMES_DB.find((g) => g.id === id))
    .filter(Boolean);

  if (recentGames.length === 0) return;

  section.classList.add("visible");
  row.innerHTML = recentGames
    .map(
      (g) => `
      <a href="play.html?game=${encodeURIComponent(g.id)}" class="recent-chip">
        <span style="font-size:1.35rem;">${g.icon}</span>
        <div>
          <strong style="display:block; font-size:0.86rem; color:#fff;">${g.title}</strong>
          <span style="font-size:0.74rem; color:#00d4ff;">${g.categoryLabel}</span>
        </div>
      </a>
    `
    )
    .join("");
}

/* ---------------- FULLSCREEN PLAYER (play.html) ---------------- */
function initFullscreenPlayer() {
  const params = new URLSearchParams(window.location.search);
  const gameId = params.get("game");
  const game = GAMES_DB.find((g) => g.id === gameId) || GAMES_DB[0];

  saveRecentGame(game.id);
  document.title = `${game.title} | Foysal Raja`;

  const stageBox = document.getElementById("stageBox");
  const iframe = document.getElementById("gameFrame");
  const loader = document.getElementById("stageLoader");
  const loaderTitle = document.getElementById("loaderTitle");
  const floatingHud = document.getElementById("floatingHud");

  const btnBack = document.getElementById("btnBack");
  const loaderBackBtn = document.getElementById("loaderBackBtn");
  const btnFullscreen = document.getElementById("btnFullscreen");
  const btnReload = document.getElementById("btnReload");
  const btnControls = document.getElementById("btnControls");
  const btnMinimize = document.getElementById("btnMinimize");
  const hudRestoreBtn = document.getElementById("hudRestoreBtn");

  const controlsPopup = document.getElementById("controlsPopup");
  const popupGameTitle = document.getElementById("popupGameTitle");
  const controlsList = document.getElementById("controlsList");
  const btnClosePopup = document.getElementById("btnClosePopup");

  // Populate loader & controls popup
  loaderTitle.textContent = `${game.icon} ${game.title}`;
  popupGameTitle.textContent = `${game.icon} ${game.title} — Controls`;
  controlsList.innerHTML = game.controls
    .map(
      (c) => `
      <div class="control-row">
        <kbd>${c.key}</kbd>
        <span>${c.action}</span>
      </div>
    `
    )
    .join("");

  // Load game directly into 100% fullscreen viewport
  const hideLoader = () => loader.classList.add("hidden");
  iframe.onload = hideLoader;
  iframe.src = game.url;
  setTimeout(hideLoader, 4500);

  // Back to Game List (Exits fullscreen + unlocks rotation safely)
  async function goBackToHub() {
    if (document.fullscreenElement) {
      try {
        await document.exitFullscreen();
      } catch (e) {}
    }
    if (screen.orientation && screen.orientation.unlock) {
      try {
        screen.orientation.unlock();
      } catch (e) {}
    }
    window.location.href = "game.html";
  }

  btnBack.addEventListener("click", goBackToHub);
  loaderBackBtn.addEventListener("click", goBackToHub);

  // Native Fullscreen + Auto Landscape on Mobile
  btnFullscreen.addEventListener("click", async () => {
    if (!document.fullscreenElement) {
      try {
        if (stageBox.requestFullscreen) {
          await stageBox.requestFullscreen();
        } else if (stageBox.webkitRequestFullscreen) {
          stageBox.webkitRequestFullscreen();
        }
        // মোবাইলে ফুলস্ক্রিন করলে অটো-ল্যান্ডস্কেপ করার চেষ্টা করবে
        if (window.innerWidth <= 900 && screen.orientation && screen.orientation.lock) {
          try {
            await screen.orientation.lock("landscape");
          } catch (e) {}
        }
      } catch (e) {}
    } else {
      try {
        if (document.exitFullscreen) await document.exitFullscreen();
        if (screen.orientation && screen.orientation.unlock) {
          try {
            screen.orientation.unlock();
          } catch (e) {}
        }
      } catch (e) {}
    }
  });

  document.addEventListener("fullscreenchange", () => {
    btnFullscreen.textContent = document.fullscreenElement ? "🗗" : "⛶";
  });

  // Reload Game
  btnReload.addEventListener("click", () => {
    loader.classList.remove("hidden");
    iframe.src = game.url;
    setTimeout(hideLoader, 3500);
  });

  // Minimize / Restore Floating HUD
  btnMinimize.addEventListener("click", () => {
    floatingHud.classList.add("minimized");
  });

  hudRestoreBtn.addEventListener("click", () => {
    floatingHud.classList.remove("minimized");
  });

  // Controls Popup Toggle
  btnControls.addEventListener("click", () => {
    controlsPopup.classList.add("open");
  });

  btnClosePopup.addEventListener("click", () => {
    controlsPopup.classList.remove("open");
  });

  controlsPopup.addEventListener("click", (e) => {
    if (e.target === controlsPopup) {
      controlsPopup.classList.remove("open");
    }
  });
}

function saveRecentGame(id) {
  let list = JSON.parse(localStorage.getItem("fr_recent_games") || "[]");
  list = [id, ...list.filter((item) => item !== id)].slice(0, 5);
  localStorage.setItem("fr_recent_games", JSON.stringify(list));
}

