/* =========================================
   Foysal Raja - Gallery & Direct Upload App
   ========================================= */

const GH_OWNER = "foysalraja";
const GH_REPO = "foysalraja.github.io";
const DATA_PATH = "data/gallery.json";

function toBase64UTF8(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin);
}

function fromBase64UTF8(b64) {
  const bin = atob(b64.replace(/\n/g, ""));
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

function formatPrettyDate(rawDate) {
  if (!rawDate) {
    return new Date().toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  }
  const parts = rawDate.split("-");
  if (parts.length === 3) {
    const dt = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    if (!isNaN(dt)) {
      return dt.toLocaleDateString("en-US", {
        day: "numeric",
        month: "short",
        year: "numeric"
      });
    }
  }
  return rawDate;
}

function compressImage(file, maxW = 1000, quality = 0.75) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        const w = img.naturalWidth || img.width || 1000;
        const h = img.naturalHeight || img.height || 1000;
        const scale = Math.min(1, maxW / w);
        const c = document.createElement("canvas");
        c.width = Math.max(1, Math.round(w * scale));
        c.height = Math.max(1, Math.round(h * scale));
        const ctx = c.getContext("2d");
        ctx.drawImage(img, 0, 0, c.width, c.height);
        const dataUrl = c.toDataURL("image/jpeg", quality);
        URL.revokeObjectURL(url);
        const parts = dataUrl.split(",");
        if (!parts[1]) {
          reject(new Error("ছবি প্রসেস করা যায়নি"));
          return;
        }
        resolve({ dataUrl, base64: parts[1] });
      } catch (err) {
        URL.revokeObjectURL(url);
        reject(new Error(err && err.message ? err.message : "ছবি কমপ্রেস করা যায়নি"));
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("ছবিটি লোড করা যায়নি, অন্য একটি ছবি দিয়ে চেষ্টা করো"));
    };
    img.src = url;
  });
}

async function ghApi(path, method = "GET", body = null, token = "") {
  const sep = path.includes("?") ? "&" : "?";
  const url = method === "GET"
    ? `https://api.github.com/repos/${GH_OWNER}/${GH_REPO}/${path}${sep}t=${Date.now()}`
    : `https://api.github.com/repos/${GH_OWNER}/${GH_REPO}/${path}`;
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json"
  };
  if (body) headers["Content-Type"] = "application/json";
  const res = await fetch(url, {
    method,
    cache: "no-store",
    headers,
    body: body ? JSON.stringify(body) : null
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || `Error ${res.status}`);
  return data;
}

document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("masonryGrid");
  const btnOpenLogin = document.getElementById("btnOpenLogin");
  const btnOpenUpload = document.getElementById("btnOpenUpload");
  const btnLogout = document.getElementById("btnLogout");
  const loginModal = document.getElementById("loginModal");
  const uploadModal = document.getElementById("uploadModal");
  const upDateEl = document.getElementById("upDate");

  // Default date = today
  if (upDateEl && !upDateEl.value) {
    upDateEl.value = new Date().toISOString().slice(0, 10);
  }

  // Lightbox elements
  const lb = document.getElementById("lightbox");
  const lbStage = document.getElementById("lbStage");
  const lbImg = document.getElementById("lbImg");
  const lbTitle = document.getElementById("lbTitle");
  const lbDesc = document.getElementById("lbDesc");
  const lbMeta = document.getElementById("lbMeta");
  const lbCounter = document.getElementById("lbCounter");
  const lbZoomBtn = document.getElementById("lbZoomBtn");

  let allPhotos = [];
  let currentIndex = 0;
  let zoomed = false;
  let selectedFile = null;

  const getToken = () => localStorage.getItem("fr_gh_token") || "";
  const isAdmin = () => Boolean(getToken());

  function updateAdminUI() {
    const logged = isAdmin();
    btnOpenLogin.style.display = logged ? "none" : "inline-block";
    btnOpenUpload.style.display = logged ? "inline-block" : "none";
    btnLogout.style.display = logged ? "inline-block" : "none";
    renderGrid();
  }

  async function loadPhotos() {
    grid.innerHTML = `<p style="column-span:all;text-align:center;color:#94a3b8;padding:40px;">গ্যালারি লোড হচ্ছে...</p>`;
    try {
      const res = await fetch(`${DATA_PATH}?t=${Date.now()}`);
      allPhotos = await res.json();
    } catch {
      allPhotos = [];
    }
    updateAdminUI();
  }

  function renderGrid() {
    if (!allPhotos.length) {
      grid.innerHTML = `<p style="column-span:all;text-align:center;color:#94a3b8;padding:40px 10px;">গ্যালারিতে এখনো কোনো ছবি নেই।</p>`;
      return;
    }
    const admin = isAdmin();
    grid.innerHTML = allPhotos.map((item, idx) => `
      <article class="masonry-item" data-idx="${idx}">
        ${admin ? `<button class="card-del-btn" data-del-id="${item.id}" title="Delete Photo">🗑️</button>` : ""}
        <img src="${item.previewUrl || item.src}" alt="${item.title}" loading="lazy">
        <div class="masonry-overlay">
          <span class="m-cat">${item.date || ""}</span>
          <h3>${item.title}</h3>
          <span class="m-loc">📍 ${item.location || "Bangladesh"}</span>
        </div>
      </article>
    `).join("");

    grid.querySelectorAll(".masonry-item").forEach((el) => {
      el.onclick = (e) => {
        const delBtn = e.target.closest(".card-del-btn");
        if (delBtn) {
          e.stopPropagation();
          deletePhoto(delBtn.dataset.delId);
          return;
        }
        openLightbox(+el.dataset.idx);
      };
    });
  }

  // ---- Direct Upload Logic ----
  const upFile = document.getElementById("upFile");
  const upPreview = document.getElementById("upPreview");
  const upStatus = document.getElementById("uploadStatus");

  upFile.onchange = () => {
    selectedFile = upFile.files[0] || null;
    if (selectedFile) {
      upPreview.src = URL.createObjectURL(selectedFile);
      upPreview.style.display = "block";
      upStatus.style.color = "#94a3b8";
      upStatus.textContent = "ছবি সিলেক্ট হয়েছে। টাইটেল দিয়ে Upload চাপো।";
    } else {
      upPreview.style.display = "none";
    }
  };

  document.getElementById("btnSubmitUpload").onclick = async () => {
    const token = getToken();
    const title = document.getElementById("upTitle").value.trim();
    const dateVal = formatPrettyDate(upDateEl ? upDateEl.value : "");
    const loc = document.getElementById("upLoc").value.trim() || "Bangladesh";
    const desc = document.getElementById("upDesc").value.trim();
    const btn = document.getElementById("btnSubmitUpload");

    if (!token) {
      upStatus.style.color = "#fca5a5";
      upStatus.textContent = "আগে Admin Login করো!";
      return;
    }
    if (!selectedFile) {
      upStatus.style.color = "#fca5a5";
      upStatus.textContent = "গ্যালারি থেকে একটি ছবি সিলেক্ট করো!";
      return;
    }
    if (!title) {
      upStatus.style.color = "#fca5a5";
      upStatus.textContent = "ছবির একটি টাইটেল দাও!";
      return;
    }

    btn.disabled = true;
    btn.textContent = "Uploading...";
    upStatus.style.color = "#00d4ff";
    upStatus.textContent = "১/৩ ছবি কমপ্রেস হচ্ছে...";

    try {
      const { dataUrl, base64 } = await compressImage(selectedFile, 1000, 0.75);
      if (!base64) throw new Error("ছবি এনকোড করা যায়নি");

      const id = "img-" + Date.now();
      const imgPath = `images/gallery/${id}.jpg`;

      upStatus.textContent = "২/৩ ছবি GitHub-এ যাচ্ছে...";
      await ghApi(`contents/${imgPath}`, "PUT", {
        message: `Gallery: add ${title}`,
        content: base64
      }, token);

      upStatus.textContent = "৩/৩ gallery.json আপডেট হচ্ছে...";
      const fileData = await ghApi(`contents/${DATA_PATH}`, "GET", null, token);
      let list = [];
      try {
        list = JSON.parse(fromBase64UTF8(fileData.content || ""));
        if (!Array.isArray(list)) list = [];
      } catch {
        list = [];
      }

      const newEntry = {
        id,
        src: imgPath,
        title,
        location: loc,
        date: dateVal,
        desc
      };

      list.unshift(newEntry);
      await ghApi(`contents/${DATA_PATH}`, "PUT", {
        message: `Gallery: update list (${title})`,
        content: toBase64UTF8(JSON.stringify(list, null, 2)),
        sha: fileData.sha
      }, token);

      allPhotos = list.map((item) => item.id === id ? { ...item, previewUrl: dataUrl } : item);
      renderGrid();

      upStatus.style.color = "#00ff88";
      upStatus.textContent = "✅ ছবি আপলোড ও সেভ হয়েছে! রিফ্রেশ করলেও থাকবে।";
      document.getElementById("upTitle").value = "";
      document.getElementById("upDesc").value = "";
      upFile.value = "";
      upPreview.style.display = "none";
      selectedFile = null;
    } catch (err) {
      upStatus.style.color = "#fca5a5";
      upStatus.textContent = "❌ ব্যর্থ: " + (err && err.message ? err.message : String(err));
    } finally {
      btn.disabled = false;
      btn.textContent = "🚀 Upload Live";
    }
  };

  // ---- Delete Photo Logic ----
  async function deletePhoto(id) {
    const targetItem = allPhotos.find((x) => x.id === id);
    const name = targetItem ? targetItem.title : id;
    if (!confirm(`"${name}" ছবিটি ডিলিট করবে?`)) return;
    const token = getToken();
    try {
      const fileData = await ghApi(`contents/${DATA_PATH}`, "GET", null, token);
      const list = JSON.parse(fromBase64UTF8(fileData.content || "W10="));
      const updated = list.filter((x) => x.id !== id);

      await ghApi(`contents/${DATA_PATH}`, "PUT", {
        message: `Gallery: remove ${name}`,
        content: toBase64UTF8(JSON.stringify(updated, null, 2)),
        sha: fileData.sha
      }, token);

      if (targetItem && targetItem.src && targetItem.src.startsWith("images/gallery/")) {
        ghApi(`contents/${targetItem.src}`, "GET", null, token)
          .then((imgMeta) => {
            if (imgMeta && imgMeta.sha) {
              return ghApi(`contents/${targetItem.src}`, "DELETE", {
                message: `Gallery: delete file ${targetItem.src}`,
                sha: imgMeta.sha
              }, token);
            }
          })
          .catch(() => {});
      }

      allPhotos = allPhotos.filter((x) => x.id !== id);
      renderGrid();
      alert("✅ স্থায়ীভাবে ডিলিট হয়ে গেছে!");
    } catch (err) {
      alert("❌ ডিলিট করা যায়নি: " + err.message);
    }
  }

  // ---- Admin Login / Logout ----
  btnOpenLogin.onclick = () => loginModal.classList.add("open");
  document.getElementById("closeLoginModal").onclick = () => loginModal.classList.remove("open");
  btnOpenUpload.onclick = () => {
    if (upDateEl && !upDateEl.value) upDateEl.value = new Date().toISOString().slice(0, 10);
    uploadModal.classList.add("open");
  };
  document.getElementById("closeUploadModal").onclick = () => uploadModal.classList.remove("open");

  btnLogout.onclick = () => {
    localStorage.removeItem("fr_gh_token");
    updateAdminUI();
  };

  document.getElementById("btnVerifyLogin").onclick = async () => {
    const token = document.getElementById("ghTokenInput").value.trim();
    const st = document.getElementById("loginStatus");
    if (!token) { st.style.color = "#fca5a5"; st.textContent = "টোকেন বসাও!"; return; }
    st.style.color = "#00d4ff";
    st.textContent = "ভেরিফাই করা হচ্ছে...";
    try {
      await ghApi(`contents/${DATA_PATH}`, "GET", null, token);
      localStorage.setItem("fr_gh_token", token);
      document.getElementById("ghTokenInput").value = "";
      st.style.color = "#00ff88";
      st.textContent = "✅ লগইন সফল!";
      setTimeout(() => {
        loginModal.classList.remove("open");
        st.textContent = "";
        updateAdminUI();
      }, 700);
    } catch (err) {
      st.style.color = "#fca5a5";
      st.textContent = "❌ ভুল টোকেন: " + err.message;
    }
  };

  // ---- Lightbox ----
  function resetZoom() { zoomed = false; lbStage.classList.remove("is-zoomed"); lbZoomBtn.textContent = "🔍"; }
  function toggleZoom() { zoomed = !zoomed; lbStage.classList.toggle("is-zoomed", zoomed); lbZoomBtn.textContent = zoomed ? "➖" : "🔍"; }
  function showSlide(i) {
    resetZoom();
    currentIndex = (i + allPhotos.length) % allPhotos.length;
    const item = allPhotos[currentIndex];
    lbImg.src = item.previewUrl || item.src;
    lbImg.alt = item.title;
    lbTitle.textContent = item.title;
    lbDesc.textContent = item.desc || "";
    lbDesc.style.display = item.desc ? "block" : "none";
    lbMeta.textContent = `📍 ${item.location || "Bangladesh"}  •  📅 ${item.date || ""}`;
    lbCounter.textContent = `${currentIndex + 1} / ${allPhotos.length}`;
  }
  function openLightbox(idx) { showSlide(idx); lb.classList.add("open"); document.body.style.overflow = "hidden"; }
  function closeLightbox() { resetZoom(); lb.classList.remove("open"); document.body.style.overflow = ""; }

  document.getElementById("lbCloseBtn").onclick = closeLightbox;
  document.getElementById("lbPrev").onclick = () => showSlide(currentIndex - 1);
  document.getElementById("lbNext").onclick = () => showSlide(currentIndex + 1);
  lbZoomBtn.onclick = toggleZoom;
  lbImg.onclick = toggleZoom;
  lbStage.onclick = (e) => { if (e.target === lbStage && !zoomed) closeLightbox(); };

  let startX = 0;
  lbStage.addEventListener("touchstart", (e) => { startX = e.touches[0].clientX; }, { passive: true });
  lbStage.addEventListener("touchend", (e) => {
    if (zoomed) return;
    const diff = e.changedTouches[0].clientX - startX;
    if (Math.abs(diff) > 50) showSlide(currentIndex + (diff < 0 ? 1 : -1));
  }, { passive: true });

  loadPhotos();
});

