/* =========================================
   Foysal Raja - Universal 3D Game Engine
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {
  if (typeof GAMES_DB === "undefined") return;

  if (document.getElementById("gamesGrid")) {
    initGameHub();
  }

  if (document.getElementById("gameFrame")) {
    initGamePlayer();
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
        <div style="grid-column: 1 / -1; text-align:center; padding: 50px 20px; color: #94a3b8;">
          <h3>কোনো গেম পাওয়া যায়নি!</h3>
          <p style="margin-top:8px;">অন্য নাম বা ক্যাটাগরি দিয়ে চেষ্টা করো।</p>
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
          ▶ PLAY 3D NOW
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
        <span style="font-size:1.4rem;">${g.icon}</span>
        <div>
          <strong style="display:block; font-size:0.88rem; color:#fff;">${g.title}</strong>
          <span style="font-size:0.75rem; color:#00d4ff;">${g.categoryLabel}</span>
        </div>
      </a>
    `
    )
    .join("");
}

/* ---------------- PRO PLAYER (play.html) ---------------- */
function initGamePlayer() {
  const params = new URLSearchParams(window.location.search);
  const gameId = params.get("game");
  const game = GAMES_DB.find((g) => g.id === gameId) || GAMES_DB[0];

  // Save to Recently Played
  saveRecentGame(game.id);

  // Update Page Info
  document.title = `${game.title} | Foysal Raja 3D Game Zone`;
  document.getElementById("playerGameTitle").textContent = `${game.icon} ${game.title}`;
  document.getElementById("playerCategory").textContent = game.categoryLabel;
  document.getElementById("playerMode").textContent = game.mode;
  document.getElementById("playerDesc").textContent = game.desc;

  // Render Controls HUD
  const controlsBox = document.getElementById("controlsList");
  controlsBox.innerHTML = game.controls
    .map(
      (c) => `
      <div class="control-row">
        <kbd>${c.key}</kbd>
        <span>${c.action}</span>
      </div>
    `
    )
    .join("");

  // Load Game in Iframe
  const iframe = document.getElementById("gameFrame");
  const loader = document.getElementById("stageLoader");
  const stageBox = document.getElementById("stageBox");
  const container = document.getElementById("playerContainer");

  const hideLoader = () => loader.classList.add("hidden");

  iframe.onload = hideLoader;
  iframe.src = game.url;
  setTimeout(hideLoader, 4500); // Fallback hide

  // Fullscreen Button
  document.getElementById("btnFullscreen").addEventListener("click", () => {
    if (!document.fullscreenElement) {
      if (stageBox.requestFullscreen) stageBox.requestFullscreen();
      else if (stageBox.webkitRequestFullscreen) stageBox.webkitRequestFullscreen();
    } else {
      if (document.exitFullscreen) document.exitFullscreen();
    }
  });

  // Theater Mode Button
  const theaterBtn = document.getElementById("btnTheater");
  theaterBtn.addEventListener("click", () => {
    container.classList.toggle("theater-mode");
    theaterBtn.textContent = container.classList.contains("theater-mode")
      ? "🗗 Normal View"
      : "🖥️ Theater Mode";
  });

  // Reload Game Button
  document.getElementById("btnReload").addEventListener("click", () => {
    loader.classList.remove("hidden");
    iframe.src = game.url;
    setTimeout(hideLoader, 3500);
  });

  // Open Direct Full-Tab Link
  const popoutLink = document.getElementById("btnPopout");
  popoutLink.href = game.url;

  // Related Games (Same category first, then others)
  const relatedGrid = document.getElementById("relatedGrid");
  const sameCat = GAMES_DB.filter(
    (g) => g.category === game.category && g.id !== game.id
  );
  const others = GAMES_DB.filter(
    (g) => g.category !== game.category && g.id !== game.id
  );
  const related = [...sameCat, ...others].slice(0, 4);

  relatedGrid.innerHTML = related.map((g) => createGameCardHTML(g)).join("");
}

function saveRecentGame(id) {
  let list = JSON.parse(localStorage.getItem("fr_recent_games") || "[]");
  list = [id, ...list.filter((item) => item !== id)].slice(0, 5);
  localStorage.setItem("fr_recent_games", JSON.stringify(list));
}

