/* =========================================
   Foysal Raja - 24 Real Daily & Tech Tools
   ========================================= */

let activeCleanup = null;

function showToast(msg = "Copied!") {
  const t = document.getElementById("cyberToast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 1700);
}

function copyText(text) {
  if (!text) return;
  navigator.clipboard?.writeText(text).then(() => showToast()).catch(() => {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
    showToast();
  });
}

function escHTML(str) {
  return String(str).replace(/[&<>"']/g, (m) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[m]));
}

function beepSound(freq = 750, dur = 0.25) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.frequency.value = freq;
    g.gain.value = 0.15;
    osc.connect(g); g.connect(ctx.destination);
    osc.start(); osc.stop(ctx.currentTime + dur);
  } catch {}
}

async function digestHex(algo, text) {
  const buf = await crypto.subtle.digest(algo, new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

function safeEvalMath(raw) {
  let expr = raw.replace(/×/g, "*").replace(/÷/g, "/").replace(/π/g, "Math.PI")
    .replace(/√\(/g, "Math.sqrt(").replace(/\^/g, "**")
    .replace(/sin\(/g, "Math.sin((Math.PI/180)*")
    .replace(/cos\(/g, "Math.cos((Math.PI/180)*")
    .replace(/tan\(/g, "Math.tan((Math.PI/180)*")
    .replace(/log\(/g, "Math.log10(");
  const cleaned = expr.replace(/Math\.(PI|sqrt|sin|cos|tan|log10)/g, "");
  if (!/^[0-9+\-*/().%\s]+$/.test(cleaned)) throw new Error("Invalid");
  const val = Function('"use strict"; return (' + expr + ')')();
  if (!Number.isFinite(val)) throw new Error("Math Error");
  return Number(val.toFixed(10));
}

const TOOLS_DB = [
  // ========= 1. CALCULATORS (5) =========
  {
    id: "sci-calc",
    title: "Scientific Calculator",
    category: "calc",
    categoryLabel: "Calculators",
    badge: "PRO",
    badgeClass: "green",
    icon: "🧮",
    desc: "সাধারণ ও সায়েন্টিফিক হিসাব—sin, cos, tan, log, √, পাওয়ার ও কীবোর্ড সাপোর্টসহ।",
    render: () => `
      <div class="calc-screen">
        <div class="calc-expr" id="cExpr"></div>
        <div class="calc-val" id="cVal">0</div>
      </div>
      <div class="calc-grid" id="cGrid">
        <button class="calc-key fn" data-k="sin(">sin</button>
        <button class="calc-key fn" data-k="cos(">cos</button>
        <button class="calc-key fn" data-k="tan(">tan</button>
        <button class="calc-key fn" data-k="log(">log</button>
        <button class="calc-key fn" data-k="√(">√</button>
        <button class="calc-key fn" data-k="^">xʸ</button>
        <button class="calc-key fn" data-k="(">(</button>
        <button class="calc-key fn" data-k=")">)</button>
        <button class="calc-key clr" data-k="C">C</button>
        <button class="calc-key clr" data-k="DEL">⌫</button>
        <button class="calc-key op" data-k="%">%</button>
        <button class="calc-key op" data-k="÷">÷</button>
        <button class="calc-key" data-k="7">7</button>
        <button class="calc-key" data-k="8">8</button>
        <button class="calc-key" data-k="9">9</button>
        <button class="calc-key op" data-k="×">×</button>
        <button class="calc-key" data-k="4">4</button>
        <button class="calc-key" data-k="5">5</button>
        <button class="calc-key" data-k="6">6</button>
        <button class="calc-key op" data-k="-">-</button>
        <button class="calc-key" data-k="1">1</button>
        <button class="calc-key" data-k="2">2</button>
        <button class="calc-key" data-k="3">3</button>
        <button class="calc-key op" data-k="+">+</button>
        <button class="calc-key fn" data-k="π">π</button>
        <button class="calc-key" data-k="0">0</button>
        <button class="calc-key" data-k=".">.</button>
        <button class="calc-key eq" data-k="=">=</button>
      </div>
    `,
    init: () => {
      let cur = "";
      const exprEl = document.getElementById("cExpr");
      const valEl = document.getElementById("cVal");
      const press = (k) => {
        if (k === "C") { cur = ""; exprEl.textContent = ""; valEl.textContent = "0"; return; }
        if (k === "DEL") { cur = cur.slice(0, -1); valEl.textContent = cur || "0"; return; }
        if (k === "=") {
          if (!cur) return;
          try {
            const ans = safeEvalMath(cur);
            exprEl.textContent = cur + " =";
            cur = String(ans);
            valEl.textContent = cur;
          } catch { valEl.textContent = "Error"; cur = ""; }
          return;
        }
        cur += k;
        valEl.textContent = cur;
      };
      document.getElementById("cGrid").onclick = (e) => {
        const b = e.target.closest("button");
        if (b) press(b.dataset.k);
      };
    }
  },
  {
    id: "age-calc",
    title: "Exact Age Calculator",
    category: "calc",
    categoryLabel: "Calculators",
    badge: "DAILY",
    badgeClass: "cyan",
    icon: "🎂",
    desc: "জন্মতারিখ থেকে নিখুঁত বছর, মাস, দিন, মোট দিন এবং পরের জন্মদিনের কাউন্টডাউন বের করো।",
    render: () => `
      <label class="t-label">জন্মতারিখ সিলেক্ট করো</label>
      <div class="t-row">
        <input class="t-input" type="date" id="ageDob" value="2007-01-01">
        <button class="t-btn" id="ageGo" style="flex:0;">Calculate</button>
      </div>
      <div class="kv-grid" id="ageOut"></div>
    `,
    init: () => {
      const dobEl = document.getElementById("ageDob");
      const out = document.getElementById("ageOut");
      const run = () => {
        const dob = new Date(dobEl.value);
        const now = new Date();
        if (isNaN(dob) || dob > now) { out.innerHTML = `<div class="kv-card"><strong>সঠিক জন্মতারিখ দাও</strong></div>`; return; }
        let y = now.getFullYear() - dob.getFullYear();
        let m = now.getMonth() - dob.getMonth();
        let d = now.getDate() - dob.getDate();
        if (d < 0) { m--; d += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); }
        if (m < 0) { y--; m += 12; }
        const totalDays = Math.floor((now - dob) / 86400000);
        let next = new Date(now.getFullYear(), dob.getMonth(), dob.getDate());
        if (next < now) next.setFullYear(now.getFullYear() + 1);
        const daysLeft = Math.ceil((next - now) / 86400000);
        out.innerHTML = `
          <div class="kv-card"><small>নিখুঁত বয়স</small><strong>${y} বছর ${m} মাস ${d} দিন</strong></div>
          <div class="kv-card"><small>মোট দিন</small><strong>${totalDays.toLocaleString()} দিন</strong></div>
          <div class="kv-card"><small>মোট সপ্তাহ</small><strong>${Math.floor(totalDays / 7).toLocaleString()} সপ্তাহ</strong></div>
          <div class="kv-card"><small>পরের জন্মদিন</small><strong>${daysLeft} দিন বাকি</strong></div>
        `;
      };
      document.getElementById("ageGo").onclick = run;
      dobEl.onchange = run;
      run();
    }
  },
  {
    id: "bmi-calc",
    title: "BMI & Ideal Weight Calc",
    category: "calc",
    categoryLabel: "Calculators",
    badge: "HEALTH",
    badgeClass: "green",
    icon: "⚖️",
    desc: "উচ্চতা (ফুট-ইঞ্চি) ও ওজন (কেজি) দিয়ে BMI স্কোর এবং আদর্শ ওজনের সীমা জানো।",
    render: () => `
      <div class="t-row">
        <div><label class="t-label">ওজন (kg)</label><input class="t-input" type="number" id="bmKg" value="65"></div>
        <div><label class="t-label">উচ্চতা (Feet)</label><input class="t-input" type="number" id="bmFt" value="5"></div>
        <div><label class="t-label">উচ্চতা (Inch)</label><input class="t-input" type="number" id="bmIn" value="7"></div>
      </div>
      <div class="kv-grid" id="bmOut"></div>
    `,
    init: () => {
      const ids = ["bmKg", "bmFt", "bmIn"];
      const out = document.getElementById("bmOut");
      const run = () => {
        const kg = +document.getElementById("bmKg").value;
        const m = ((+document.getElementById("bmFt").value * 12) + (+document.getElementById("bmIn").value)) * 0.0254;
        if (!kg || !m) return;
        const bmi = kg / (m * m);
        const st = bmi < 18.5 ? ["Underweight", "#38bdf8"] : bmi < 25 ? ["Normal (Healthy)", "#00ff88"] : bmi < 30 ? ["Overweight", "#f59e0b"] : ["Obese", "#ef4444"];
        const minW = (18.5 * m * m).toFixed(1), maxW = (24.9 * m * m).toFixed(1);
        out.innerHTML = `
          <div class="kv-card"><small>BMI Score</small><strong style="color:${st[1]}">${bmi.toFixed(1)}</strong></div>
          <div class="kv-card"><small>Category</small><strong style="color:${st[1]}">${st[0]}</strong></div>
          <div class="kv-card"><small>Height (cm)</small><strong>${(m * 100).toFixed(1)} cm</strong></div>
          <div class="kv-card"><small>Ideal Weight</small><strong>${minW} - ${maxW} kg</strong></div>
        `;
      };
      ids.forEach((id) => (document.getElementById(id).oninput = run));
      run();
    }
  },
  {
    id: "unit-conv",
    title: "All-in-One Unit Converter",
    category: "calc",
    categoryLabel: "Calculators",
    badge: "DAILY",
    badgeClass: "cyan",
    icon: "📏",
    desc: "দৈর্ঘ্য, ওজন, তাপমাত্রা, স্পিড এবং ডাটা স্টোরেজ (KB/MB/GB/TB) দ্রুত কনভার্ট করো।",
    render: () => `
      <label class="t-label">Category</label>
      <select class="t-select" id="ucCat">
        <option value="len">Length (m, km, cm, ft, inch, mile)</option>
        <option value="wt">Weight (kg, g, lb, oz)</option>
        <option value="temp">Temperature (°C, °F, K)</option>
        <option value="data">Data (KB, MB, GB, TB)</option>
      </select>
      <div class="t-row">
        <input class="t-input" type="number" id="ucVal" value="1">
        <select class="t-select" id="ucFrom"></select>
        <select class="t-select" id="ucTo"></select>
      </div>
      <div class="t-out" id="ucOut"></div>
    `,
    init: () => {
      const units = {
        len: { Meter: 1, Kilometer: 1000, Centimeter: 0.01, Foot: 0.3048, Inch: 0.0254, Mile: 1609.344 },
        wt: { Kilogram: 1, Gram: 0.001, Pound: 0.453592, Ounce: 0.0283495 },
        temp: { Celsius: 1, Fahrenheit: 2, Kelvin: 3 },
        data: { KB: 1, MB: 1024, GB: 1048576, TB: 1073741824 }
      };
      const catEl = document.getElementById("ucCat"), vEl = document.getElementById("ucVal");
      const fEl = document.getElementById("ucFrom"), tEl = document.getElementById("ucTo"), out = document.getElementById("ucOut");
      const loadUnits = () => {
        const keys = Object.keys(units[catEl.value]);
        fEl.innerHTML = keys.map((k) => `<option>${k}</option>`).join("");
        tEl.innerHTML = keys.map((k, i) => `<option ${i === 1 ? "selected" : ""}>${k}</option>`).join("");
        calc();
      };
      const calc = () => {
        const v = parseFloat(vEl.value) || 0, c = catEl.value, f = fEl.value, t = tEl.value;
        let res = 0;
        if (c === "temp") {
          let cel = f === "Celsius" ? v : f === "Fahrenheit" ? (v - 32) * 5 / 9 : v - 273.15;
          res = t === "Celsius" ? cel : t === "Fahrenheit" ? cel * 9 / 5 + 32 : cel + 273.15;
        } else {
          res = (v * units[c][f]) / units[c][t];
        }
        out.textContent = `${v} ${f} = ${Number(res.toFixed(6))} ${t}`;
      };
      catEl.onchange = loadUnits; vEl.oninput = calc; fEl.onchange = calc; tEl.onchange = calc;
      loadUnits();
    }
  },
  {
    id: "pct-disc",
    title: "Discount & Percentage Calc",
    category: "calc",
    categoryLabel: "Calculators",
    badge: "SHOPPING",
    badgeClass: "",
    icon: "🏷️",
    desc: "শপিংয়ে ডিসকাউন্টের পর আসল দাম কত হবে এবং কত টাকা সাশ্রয় হলো তা সাথে সাথে হিসাব করো।",
    render: () => `
      <div class="t-row">
        <div><label class="t-label">মূল দাম (৳)</label><input class="t-input" type="number" id="pdPrice" value="1500"></div>
        <div><label class="t-label">ডিসকাউন্ট (%)</label><input class="t-input" type="number" id="pdOff" value="20"></div>
        <div><label class="t-label">ভ্যাট / এক্সট্রা (%)</label><input class="t-input" type="number" id="pdTax" value="0"></div>
      </div>
      <div class="kv-grid" id="pdOut"></div>
    `,
    init: () => {
      const ids = ["pdPrice", "pdOff", "pdTax"];
      const out = document.getElementById("pdOut");
      const run = () => {
        const p = +document.getElementById("pdPrice").value || 0;
        const off = +document.getElementById("pdOff").value || 0;
        const tax = +document.getElementById("pdTax").value || 0;
        const save = (p * off) / 100;
        const after = p - save;
        const final = after + (after * tax) / 100;
        out.innerHTML = `
          <div class="kv-card"><small>সর্বমোট দাম</small><strong style="color:#00ff88">৳ ${final.toFixed(2)}</strong></div>
          <div class="kv-card"><small>সাশ্রয় (Discount)</small><strong>৳ ${save.toFixed(2)}</strong></div>
          <div class="kv-card"><small>ডিসকাউন্টের পর</small><strong>৳ ${after.toFixed(2)}</strong></div>
        `;
      };
      ids.forEach((id) => (document.getElementById(id).oninput = run));
      run();
    }
  },
  // ========= 2. DAILY LIFE (5) =========
  {
    id: "qr-gen",
    title: "QR Code Generator",
    category: "daily",
    categoryLabel: "Daily Life",
    badge: "DOWNLOAD",
    badgeClass: "green",
    icon: "📱",
    desc: "যেকোনো লিংক, ফোন নম্বর, Wi-Fi বা টেক্সটের আসল QR কোড তৈরি ও ডাউনলোড করো।",
    render: () => `
      <label class="t-label">লিংক বা টেক্সট লেখো</label>
      <div class="t-row">
        <input class="t-input" id="qrIn" value="https://foysalraja.github.io">
        <button class="t-btn" id="qrMake" style="flex:0;">Generate</button>
      </div>
      <div class="qr-preview"><img id="qrImg" alt="QR Code"></div>
      <div class="t-row">
        <button class="t-btn sec" id="qrDl">⬇ Download PNG</button>
        <button class="t-btn sec" id="qrCopy">Copy Text</button>
      </div>
    `,
    init: () => {
      const inp = document.getElementById("qrIn"), img = document.getElementById("qrImg");
      const getUrl = () => "https://api.qrserver.com/v1/create-qr-code/?size=300x300&margin=10&data=" + encodeURIComponent(inp.value.trim() || "Foysal Raja");
      const make = () => { img.src = getUrl(); };
      document.getElementById("qrMake").onclick = make;
      document.getElementById("qrCopy").onclick = () => copyText(inp.value);
      document.getElementById("qrDl").onclick = async () => {
        try {
          const blob = await (await fetch(getUrl())).blob();
          const a = document.createElement("a");
          a.href = URL.createObjectURL(blob);
          a.download = "qrcode-foysal.png";
          a.click();
        } catch { window.open(getUrl(), "_blank"); }
      };
      make();
    }
  },
  {
    id: "todo-notes",
    title: "To-Do List & Quick Notes",
    category: "daily",
    categoryLabel: "Daily Life",
    badge: "AUTO-SAVE",
    badgeClass: "cyan",
    icon: "✅",
    desc: "দৈনন্দিন কাজের তালিকা ও দরকারি নোট লিখে রাখো—ব্রাউজার বন্ধ করলেও সেভ থাকবে।",
    render: () => `
      <div class="t-row">
        <input class="t-input" id="tdIn" placeholder="নতুন কাজ যোগ করো...">
        <button class="t-btn" id="tdAdd" style="flex:0;">+ Add</button>
      </div>
      <div class="todo-list" id="tdList"></div>
      <label class="t-label" style="margin-top:6px;">Quick Scratchpad (অটো-সেভ)</label>
      <textarea class="t-textarea" id="tdNote" placeholder="দরকারি যেকোনো কিছু লিখে রাখো..."></textarea>
    `,
    init: () => {
      let items = JSON.parse(localStorage.getItem("fr_todos") || "[]");
      const list = document.getElementById("tdList"), inp = document.getElementById("tdIn");
      const note = document.getElementById("tdNote");
      note.value = localStorage.getItem("fr_note") || "";
      note.oninput = () => localStorage.setItem("fr_note", note.value);
      const draw = () => {
        localStorage.setItem("fr_todos", JSON.stringify(items));
        list.innerHTML = items.length ? items.map((it, i) => `
          <div class="todo-item ${it.done ? "done" : ""}">
            <label style="display:flex;align-items:center;gap:8px;cursor:pointer;flex:1;">
              <input type="checkbox" data-i="${i}" ${it.done ? "checked" : ""}>
              <span>${escHTML(it.t)}</span>
            </label>
            <button class="todo-del" data-del="${i}">✕</button>
          </div>
        `).join("") : `<div style="color:#64748b;font-size:0.84rem;">কোনো টাস্ক নেই—ওপর থেকে নতুন কাজ যোগ করো।</div>`;
      };
      const add = () => {
        const t = inp.value.trim();
        if (!t) return;
        items.unshift({ t, done: false });
        inp.value = "";
        draw();
      };
      document.getElementById("tdAdd").onclick = add;
      inp.onkeydown = (e) => { if (e.key === "Enter") add(); };
      list.onclick = (e) => {
        if (e.target.dataset.i !== undefined) { items[e.target.dataset.i].done = e.target.checked; draw(); }
        if (e.target.dataset.del !== undefined) { items.splice(e.target.dataset.del, 1); draw(); }
      };
      draw();
    }
  },
  {
    id: "pomodoro",
    title: "Pomodoro Focus Timer",
    category: "daily",
    categoryLabel: "Daily Life",
    badge: "STUDY",
    badgeClass: "green",
    icon: "⏱️",
    desc: "পড়াশোনা বা কোডিংয়ে মনোযোগ ধরে রাখার ২৫ মিনিট ফোকাস ও ৫ মিনিট ব্রেক টাইমার (অ্যালার্মসহ)।",
    render: () => `
      <div class="timer-big" id="pmDisp">25:00</div>
      <div class="t-row">
        <button class="t-btn" id="pmStart">▶ Start</button>
        <button class="t-btn sec" id="pmPause">⏸ Pause</button>
        <button class="t-btn sec" id="pmReset">↻ Reset</button>
      </div>
      <div class="t-row">
        <button class="t-btn sec" id="pm25">25m Focus</button>
        <button class="t-btn sec" id="pm5">5m Break</button>
        <button class="t-btn sec" id="pm15">15m Long Break</button>
      </div>
    `,
    init: () => {
      let sec = 1500, iv = null;
      const disp = document.getElementById("pmDisp");
      const show = () => { disp.textContent = `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`; };
      const setM = (m) => { clearInterval(iv); iv = null; sec = m * 60; show(); };
      document.getElementById("pmStart").onclick = () => {
        if (iv) return;
        iv = setInterval(() => {
          if (sec <= 0) { clearInterval(iv); iv = null; beepSound(880, 0.5); showToast("Time's up!"); return; }
          sec--; show();
        }, 1000);
      };
      document.getElementById("pmPause").onclick = () => { clearInterval(iv); iv = null; };
      document.getElementById("pmReset").onclick = () => setM(25);
      document.getElementById("pm25").onclick = () => setM(25);
      document.getElementById("pm5").onclick = () => setM(5);
      document.getElementById("pm15").onclick = () => setM(15);
      activeCleanup = () => clearInterval(iv);
    }
  },
  {
    id: "stopwatch",
    title: "Stopwatch & Lap Timer",
    category: "daily",
    categoryLabel: "Daily Life",
    badge: "PRECISE",
    badgeClass: "",
    icon: "⏲️",
    desc: "মিলিসেকেন্ড-সঠিক স্টপওয়াচ এবং একাধিক ল্যাপ টাইম রেকর্ড করার সুবিধা।",
    render: () => `
      <div class="timer-big" id="swDisp">00:00.00</div>
      <div class="t-row">
        <button class="t-btn" id="swStart">▶ Start</button>
        <button class="t-btn sec" id="swLap">🚩 Lap</button>
        <button class="t-btn sec" id="swReset">↻ Reset</button>
      </div>
      <div class="t-out" id="swLaps">Laps will appear here...</div>
    `,
    init: () => {
      let start = 0, elapsed = 0, iv = null, lapNo = 0;
      const disp = document.getElementById("swDisp"), laps = document.getElementById("swLaps");
      const fmt = (ms) => {
        const m = Math.floor(ms / 60000), s = Math.floor((ms % 60000) / 1000), cs = Math.floor((ms % 1000) / 10);
        return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}.${String(cs).padStart(2, "0")}`;
      };
      document.getElementById("swStart").onclick = (e) => {
        if (iv) { clearInterval(iv); iv = null; elapsed += Date.now() - start; e.target.textContent = "▶ Resume"; }
        else { start = Date.now(); iv = setInterval(() => { disp.textContent = fmt(elapsed + Date.now() - start); }, 30); e.target.textContent = "⏸ Pause"; }
      };
      document.getElementById("swLap").onclick = () => {
        const cur = iv ? elapsed + Date.now() - start : elapsed;
        if (!cur) return;
        lapNo++;
        laps.textContent = `Lap ${lapNo}: ${fmt(cur)}\n` + (lapNo === 1 ? "" : laps.textContent);
      };
      document.getElementById("swReset").onclick = () => {
        clearInterval(iv); iv = null; elapsed = 0; lapNo = 0;
        disp.textContent = "00:00.00"; laps.textContent = "Laps will appear here...";
        document.getElementById("swStart").textContent = "▶ Start";
      };
      activeCleanup = () => clearInterval(iv);
    }
  },
  {
    id: "bill-split",
    title: "Bill & Expense Splitter",
    category: "daily",
    categoryLabel: "Daily Life",
    badge: "MONEY",
    badgeClass: "green",
    icon: "💸",
    desc: "বাজার, রেস্টুরেন্ট বা বাসার খরচ কমা-দিয়ে বা সরাসরি বসিয়ে সবার মাঝে সমানভাবে ভাগ করো।",
    render: () => `
      <label class="t-label">খরচগুলো লেখো (কমা বা স্পেস দিয়ে, যেমন: 450, 320, 180)</label>
      <input class="t-input" id="bsItems" value="450, 320, 180">
      <div class="t-row">
        <div><label class="t-label">সদস্য সংখ্যা (জন)</label><input class="t-input" type="number" id="bsPpl" min="1" value="3"></div>
        <div><label class="t-label">অতিরিক্ত / টিপস (৳)</label><input class="t-input" type="number" id="bsTip" value="0"></div>
      </div>
      <div class="kv-grid" id="bsOut"></div>
    `,
    init: () => {
      const ids = ["bsItems", "bsPpl", "bsTip"];
      const out = document.getElementById("bsOut");
      const calc = () => {
        const nums = (document.getElementById("bsItems").value.match(/\d+(\.\d+)?/g) || []).map(Number);
        const sum = nums.reduce((a, b) => a + b, 0);
        const tip = +document.getElementById("bsTip").value || 0;
        const ppl = Math.max(1, +document.getElementById("bsPpl").value || 1);
        const total = sum + tip;
        out.innerHTML = `
          <div class="kv-card"><small>মোট খরচ (${nums.length} আইটেম)</small><strong>৳ ${total.toFixed(2)}</strong></div>
          <div class="kv-card"><small>জনপ্রতি দিতে হবে</small><strong style="color:#00ff88">৳ ${(total / ppl).toFixed(2)}</strong></div>
        `;
      };
      ids.forEach((id) => (document.getElementById(id).oninput = calc));
      calc();
    }
  },
  // ========= 3. TEXT & MEDIA (5) =========
  {
    id: "img-comp",
    title: "Image Compressor & Resizer",
    category: "media",
    categoryLabel: "Text & Media",
    badge: "MB → KB",
    badgeClass: "green",
    icon: "🖼️",
    desc: "যেকোনো বড় ছবির সাইজ (MB থেকে KB) ব্রাউজারেই কমপ্রেস ও রিসাইজ করে ডাউনলোড করো।",
    render: () => `
      <input class="t-input" type="file" id="icFile" accept="image/*">
      <div class="t-row">
        <div><label class="t-label">Quality: <span id="icQv">75</span>%</label><input type="range" id="icQ" min="10" max="95" value="75" style="width:100%"></div>
        <div><label class="t-label">Max Width (px)</label><input class="t-input" type="number" id="icW" value="1280"></div>
      </div>
      <div class="t-out" id="icInfo">যেকোনো ছবি সিলেক্ট করো (১০০% অফলাইন প্রসেসিং)...</div>
      <a class="t-btn" id="icDl" style="display:none;text-align:center;" download="compressed.jpg">⬇ Download Compressed Image</a>
    `,
    init: () => {
      let origFile = null, loadedImg = null;
      const fEl = document.getElementById("icFile"), qEl = document.getElementById("icQ");
      const wEl = document.getElementById("icW"), info = document.getElementById("icInfo"), dl = document.getElementById("icDl");
      const process = () => {
        if (!loadedImg || !origFile) return;
        document.getElementById("icQv").textContent = qEl.value;
        const maxW = Math.max(100, +wEl.value || 1280);
        const scale = Math.min(1, maxW / loadedImg.width);
        const c = document.createElement("canvas");
        c.width = Math.round(loadedImg.width * scale);
        c.height = Math.round(loadedImg.height * scale);
        c.getContext("2d").drawImage(loadedImg, 0, 0, c.width, c.height);
        c.toBlob((blob) => {
          if (!blob) return;
          const saved = Math.max(0, 100 - (blob.size / origFile.size) * 100).toFixed(1);
          info.textContent = `Original : ${(origFile.size / 1024).toFixed(1)} KB (${loadedImg.width}×${loadedImg.height})\nNew Size : ${(blob.size / 1024).toFixed(1)} KB (${c.width}×${c.height})\nReduced  : ${saved}% smaller!`;
          dl.href = URL.createObjectURL(blob);
          dl.download = "compressed-" + origFile.name.replace(/\.[^.]+$/, "") + ".jpg";
          dl.style.display = "block";
        }, "image/jpeg", (+qEl.value) / 100);
      };
      fEl.onchange = () => {
        origFile = fEl.files[0];
        if (!origFile) return;
        const img = new Image();
        img.onload = () => { loadedImg = img; process(); };
        img.src = URL.createObjectURL(origFile);
      };
      qEl.oninput = process; wEl.oninput = process;
    }
  },
  {
    id: "word-count",
    title: "Word Counter & Case Tool",
    category: "media",
    categoryLabel: "Text & Media",
    badge: "WRITING",
    badgeClass: "cyan",
    icon: "📝",
    desc: "শব্দ, অক্ষর, লাইন ও পড়ার সময় গুনো এবং এক ক্লিকে UPPERCASE / lowercase / Title Case করো।",
    render: () => `
      <textarea class="t-textarea" id="wcIn" placeholder="এখানে লেখা পেস্ট করো বা টাইপ করো..."></textarea>
      <div class="t-row">
        <button class="t-btn sec" id="wcUp">UPPER</button>
        <button class="t-btn sec" id="wcLo">lower</button>
        <button class="t-btn sec" id="wcTi">Title Case</button>
        <button class="t-btn" id="wcCp">Copy</button>
      </div>
      <div class="kv-grid" id="wcOut"></div>
    `,
    init: () => {
      const inp = document.getElementById("wcIn"), out = document.getElementById("wcOut");
      const update = () => {
        const s = inp.value, words = s.trim() ? s.trim().split(/\s+/).length : 0;
        const lines = s ? s.split(/\n/).length : 0;
        out.innerHTML = `
          <div class="kv-card"><small>Words</small><strong>${words}</strong></div>
          <div class="kv-card"><small>Characters</small><strong>${s.length}</strong></div>
          <div class="kv-card"><small>Lines</small><strong>${lines}</strong></div>
          <div class="kv-card"><small>Reading Time</small><strong>~${Math.max(1, Math.ceil(words / 200))} min</strong></div>
        `;
      };
      document.getElementById("wcUp").onclick = () => { inp.value = inp.value.toUpperCase(); update(); };
      document.getElementById("wcLo").onclick = () => { inp.value = inp.value.toLowerCase(); update(); };
      document.getElementById("wcTi").onclick = () => { inp.value = inp.value.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()); update(); };
      document.getElementById("wcCp").onclick = () => copyText(inp.value);
      inp.oninput = update; update();
    }
  },
  {
    id: "color-picker",
    title: "Color Picker & CSS Converter",
    category: "media",
    categoryLabel: "Text & Media",
    badge: "DESIGN",
    badgeClass: "",
    icon: "🎨",
    desc: "যেকোনো রঙ বাছাই করে HEX, RGB ও HSL কোড বের করো এবং কপি করো।",
    render: () => `
      <div class="t-row">
        <input type="color" id="cpCol" value="#00d4ff" style="height:48px;border:none;border-radius:10px;cursor:pointer;">
        <input class="t-input" id="cpHex" value="#00d4ff">
        <button class="t-btn" id="cpCopy" style="flex:0;">Copy HEX</button>
      </div>
      <div class="t-out" id="cpOut"></div>
    `,
    init: () => {
      const col = document.getElementById("cpCol"), hex = document.getElementById("cpHex"), out = document.getElementById("cpOut");
      const update = (v) => {
        if (!/^#[0-9a-f]{6}$/i.test(v)) return;
        col.value = v; hex.value = v.toUpperCase();
        const r = parseInt(v.slice(1, 3), 16), g = parseInt(v.slice(3, 5), 16), b = parseInt(v.slice(5, 7), 16);
        const rn = r / 255, gn = g / 255, bn = b / 255, mx = Math.max(rn, gn, bn), mn = Math.min(rn, gn, bn);
        let h = 0, s = 0, l = (mx + mn) / 2;
        if (mx !== mn) {
          const d = mx - mn;
          s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
          h = mx === rn ? (gn - bn) / d + (gn < bn ? 6 : 0) : mx === gn ? (bn - rn) / d + 2 : (rn - gn) / d + 4;
          h = Math.round(h * 60);
        }
        out.textContent = `HEX : ${v.toUpperCase()}\nRGB : rgb(${r}, ${g}, ${b})\nHSL : hsl(${h}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
      };
      col.oninput = () => update(col.value);
      hex.oninput = () => update(hex.value.trim());
      document.getElementById("cpCopy").onclick = () => copyText(hex.value);
      update("#00d4ff");
    }
  },
  {
    id: "num-base",
    title: "Number System Converter",
    category: "media",
    categoryLabel: "Text & Media",
    badge: "ICT / MATH",
    badgeClass: "cyan",
    icon: "🔢",
    desc: "Decimal, Binary, Octal ও Hexadecimal সংখ্যা সাথে সাথে একে অপরের মধ্যে রূপান্তর করো।",
    render: () => `
      <div class="t-row">
        <div><label class="t-label">Decimal (10)</label><input class="t-input" id="nbDec" value="255"></div>
        <div><label class="t-label">Binary (2)</label><input class="t-input" id="nbBin"></div>
      </div>
      <div class="t-row">
        <div><label class="t-label">Octal (8)</label><input class="t-input" id="nbOct"></div>
        <div><label class="t-label">Hexadecimal (16)</label><input class="t-input" id="nbHex"></div>
      </div>
    `,
    init: () => {
      const els = { 10: document.getElementById("nbDec"), 2: document.getElementById("nbBin"), 8: document.getElementById("nbOct"), 16: document.getElementById("nbHex") };
      const sync = (base) => {
        const val = parseInt(els[base].value.trim(), base);
        if (isNaN(val)) return;
        [10, 2, 8, 16].forEach((b) => { if (b !== base) els[b].value = val.toString(b).toUpperCase(); });
      };
      [10, 2, 8, 16].forEach((b) => (els[b].oninput = () => sync(b)));
      sync(10);
    }
  },
  {
    id: "rand-pick",
    title: "Random Picker, Coin & Dice",
    category: "media",
    categoryLabel: "Text & Media",
    badge: "FUN & DAILY",
    badgeClass: "",
    icon: "🎲",
    desc: "লিস্ট থেকে র‍্যান্ডম নাম বাছাই (টস/লটারি), কয়েন ফ্লিপ এবং লুডু ডাইস রোল।",
    render: () => `
      <label class="t-label">অপশন বা নামগুলো লেখো (কমা দিয়ে)</label>
      <input class="t-input" id="rpList" value="বিরিয়ানি, কাচ্চি, খিচুড়ি, শর্মা">
      <div class="t-row">
        <button class="t-btn" id="rpPick">🎯 Pick One</button>
        <button class="t-btn sec" id="rpCoin">🪙 Toss Coin</button>
        <button class="t-btn sec" id="rpDice">🎲 Roll Dice</button>
      </div>
      <div class="timer-big" id="rpOut" style="font-size:1.6rem;">Ready!</div>
    `,
    init: () => {
      const out = document.getElementById("rpOut");
      document.getElementById("rpPick").onclick = () => {
        const arr = document.getElementById("rpList").value.split(",").map((s) => s.trim()).filter(Boolean);
        out.textContent = arr.length ? "🎉 " + arr[Math.floor(Math.random() * arr.length)] : "নাম লেখো!";
      };
      document.getElementById("rpCoin").onclick = () => { out.textContent = Math.random() < 0.5 ? "🪙 HEADS" : "🪙 TAILS"; };
      document.getElementById("rpDice").onclick = () => { out.textContent = "🎲 " + (Math.floor(Math.random() * 6) + 1); };
    }
  },
  // ========= 4. SECURITY & TERMINAL (5) =========
  {
    id: "cyber-terminal",
    title: "Interactive Utility Terminal",
    category: "security",
    categoryLabel: "Security & Terminal",
    badge: "SHELL",
    badgeClass: "green",
    icon: "💻",
    desc: "রিয়েল কমান্ড-লাইন টার্মিনাল—calc, pass, b64e, b64d, date, neofetch, whoami, clear চালাও।",
    render: () => `
      <div class="term-screen" id="termOut">FoysalOS Terminal v3.0 [Real Utility Shell]
Type 'help' for working commands.
-------------------------------------------
</div>
      <div class="term-input-row">
        <span class="term-prompt">foysal@web:~$</span>
        <input id="termIn" type="text" placeholder="help | calc 25*4 | pass 16 | neofetch" autocomplete="off">
        <button class="t-btn" id="termRun">Run</button>
      </div>
    `,
    init: () => {
      const out = document.getElementById("termOut"), inp = document.getElementById("termIn");
      const run = () => {
        const raw = inp.value.trim(); if (!raw) return;
        inp.value = "";
        const [cmd, ...rest] = raw.split(/\s+/);
        const arg = rest.join(" ");
        let res = "";
        try {
          switch (cmd.toLowerCase()) {
            case "help": res = "Commands:\n  calc <math>  - real calculator (e.g. calc 12*8+5)\n  pass [len]   - crypto password (e.g. pass 16)\n  b64e <text>  - Base64 encode\n  b64d <b64>   - Base64 decode\n  date / time  - current local time\n  whoami / neofetch / echo <msg> / clear"; break;
            case "calc": res = "= " + safeEvalMath(arg); break;
            case "pass":
              const len = Math.max(6, Math.min(64, parseInt(arg) || 16));
              const cs = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*";
              const a = new Uint32Array(len); crypto.getRandomValues(a);
              res = Array.from(a, (n) => cs[n % cs.length]).join("");
              break;
            case "b64e": res = btoa(String.fromCharCode(...new TextEncoder().encode(arg))); break;
            case "b64d": res = new TextDecoder().decode(Uint8Array.from(atob(arg), (c) => c.charCodeAt(0))); break;
            case "date": case "time": res = new Date().toString(); break;
            case "whoami": res = "Foysal Raja (foysalraja.github.io)"; break;
            case "neofetch": res = "  ______ ____   OS: FoysalOS Web\n / ____// __ \\  Tools: 24 Real Modules\n/ __/  / _, _/  Engine: Vanilla JS + WebCrypto\n/_/   /_/ |_|   Host: GitHub Pages"; break;
            case "echo": res = arg; break;
            case "clear": out.textContent = ""; return;
            default: res = `Command not found: ${cmd} (type 'help')`;
          }
        } catch { res = "Error: invalid arguments"; }
        out.textContent += `\nfoysal@web:~$ ${raw}\n${res}\n`;
        out.scrollTop = out.scrollHeight;
      };
      document.getElementById("termRun").onclick = run;
      inp.onkeydown = (e) => { if (e.key === "Enter") run(); };
      inp.focus();
    }
  },
  {
    id: "pass-gen",
    title: "Pro Password Generator",
    category: "security",
    categoryLabel: "Security & Terminal",
    badge: "REAL CRYPTO",
    badgeClass: "green",
    icon: "🔑",
    desc: "Web Crypto API দিয়ে ১০০% নিরাপদ ও শক্তিশালী পাসওয়ার্ড তৈরি করো।",
    render: () => `
      <label class="t-label">Length: <span id="pgLv">16</span></label>
      <input type="range" id="pgLen" min="8" max="64" value="16" style="width:100%;">
      <div class="t-check-group">
        <label><input type="checkbox" id="pgU" checked> A-Z</label>
        <label><input type="checkbox" id="pgL" checked> a-z</label>
        <label><input type="checkbox" id="pgN" checked> 0-9</label>
        <label><input type="checkbox" id="pgS" checked> !@#$%</label>
      </div>
      <div class="t-row"><button class="t-btn" id="pgG">Generate</button><button class="t-btn sec" id="pgC">Copy</button></div>
      <div class="t-out" id="pgO"></div>
    `,
    init: () => {
      const lEl = document.getElementById("pgLen"), out = document.getElementById("pgO");
      const gen = () => {
        document.getElementById("pgLv").textContent = lEl.value;
        let p = "";
        if (document.getElementById("pgU").checked) p += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        if (document.getElementById("pgL").checked) p += "abcdefghijklmnopqrstuvwxyz";
        if (document.getElementById("pgN").checked) p += "0123456789";
        if (document.getElementById("pgS").checked) p += "!@#$%^&*-_=+?";
        if (!p) { out.textContent = "Select charset"; return; }
        const a = new Uint32Array(+lEl.value); crypto.getRandomValues(a);
        out.textContent = Array.from(a, (n) => p[n % p.length]).join("");
      };
      lEl.oninput = gen; document.getElementById("pgG").onclick = gen;
      document.getElementById("pgC").onclick = () => copyText(out.textContent);
      gen();
    }
  },
  {
    id: "pass-audit",
    title: "Password Strength Audit",
    category: "security",
    categoryLabel: "Security & Terminal",
    badge: "AUDIT",
    badgeClass: "cyan",
    icon: "🛡️",
    desc: "তোমার পাসওয়ার্ড কতটা শক্তিশালী এবং ভাঙতে কত সময় লাগবে তা অফলাইনে চেক করো।",
    render: () => `
      <input class="t-input" id="paIn" placeholder="পাসওয়ার্ড লিখে টেস্ট করো (অফলাইন)...">
      <div class="meter-track"><div class="meter-fill" id="paBar"></div></div>
      <div class="kv-grid" id="paOut"></div>
    `,
    init: () => {
      const inp = document.getElementById("paIn"), bar = document.getElementById("paBar"), out = document.getElementById("paOut");
      const run = () => {
        const p = inp.value; let pool = 0;
        if (/[a-z]/.test(p)) pool += 26; if (/[A-Z]/.test(p)) pool += 26;
        if (/[0-9]/.test(p)) pool += 10; if (/[^a-zA-Z0-9]/.test(p)) pool += 33;
        const ent = p.length && pool ? p.length * Math.log2(pool) : 0;
        const sec = Math.pow(2, ent) / 1e10;
        const t = sec < 1 ? "Instant" : sec < 3600 ? `${Math.round(sec)} sec` : sec < 86400 ? `${(sec/3600).toFixed(1)} hrs` : sec < 31536000 ? `${(sec/86400).toFixed(1)} days` : sec/31536000 > 1e6 ? "Millions of yrs" : `${(sec/31536000).toFixed(1)} yrs`;
        const lv = ent < 35 ? ["Weak", "#ef4444"] : ent < 60 ? ["Medium", "#f59e0b"] : ent < 80 ? ["Strong", "#00d4ff"] : ["Very Strong", "#00ff88"];
        bar.style.width = Math.min(100, ent) + "%"; bar.style.background = lv[1];
        out.innerHTML = `<div class="kv-card"><small>Rating</small><strong style="color:${lv[1]}">${p ? lv[0] : "-"}</strong></div><div class="kv-card"><small>Entropy</small><strong>${ent.toFixed(1)} bits</strong></div><div class="kv-card"><small>Crack Estimate</small><strong>${p ? t : "-"}</strong></div>`;
      };
      inp.oninput = run; run();
    }
  },
  {
    id: "aes-lock",
    title: "AES-256 Text Lock / Unlock",
    category: "security",
    categoryLabel: "Security & Terminal",
    badge: "AES-256",
    badgeClass: "green",
    icon: "🔒",
    desc: "গোপন মেসেজ বা নোট আসল AES-256 পাসওয়ার্ড দিয়ে লক (এনক্রিপ্ট) ও আনলক করো।",
    render: () => `
      <input class="t-input" id="aeK" value="secret123" placeholder="Password">
      <textarea class="t-textarea" id="aeT">My private note</textarea>
      <div class="t-row"><button class="t-btn" id="aeE">Lock 🔒</button><button class="t-btn sec" id="aeD">Unlock 🔓</button><button class="t-btn sec" id="aeC">Copy</button></div>
      <div class="t-out" id="aeO">Ready...</div>
    `,
    init: () => {
      const out = document.getElementById("aeO");
      const getK = async (p, s) => crypto.subtle.deriveKey({ name: "PBKDF2", salt: s, iterations: 100000, hash: "SHA-256" }, await crypto.subtle.importKey("raw", new TextEncoder().encode(p), "PBKDF2", false, ["deriveKey"]), { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
      document.getElementById("aeE").onclick = async () => {
        const s = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
        const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await getK(document.getElementById("aeK").value, s), new TextEncoder().encode(document.getElementById("aeT").value)));
        const m = new Uint8Array(28 + ct.length); m.set(s, 0); m.set(iv, 16); m.set(ct, 28);
        out.textContent = btoa(String.fromCharCode(...m));
      };
      document.getElementById("aeD").onclick = async () => {
        try {
          const r = Uint8Array.from(atob(document.getElementById("aeT").value.trim()), (c) => c.charCodeAt(0));
          const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: r.slice(16, 28) }, await getK(document.getElementById("aeK").value, r.slice(0, 16)), r.slice(28));
          out.textContent = new TextDecoder().decode(pt);
        } catch { out.textContent = "❌ ভুল পাসওয়ার্ড বা নষ্ট টেক্সট!"; }
      };
      document.getElementById("aeC").onclick = () => copyText(out.textContent);
    }
  },
  {
    id: "sha-hash",
    title: "SHA-256 / Hash Generator",
    category: "security",
    categoryLabel: "Security & Terminal",
    badge: "HASH",
    badgeClass: "",
    icon: "#️⃣",
    desc: "ফাইল ভেরিফিকেশন বা ডেভেলপমেন্টের জন্য রিয়েল SHA-1, SHA-256 ও SHA-512 হ্যাশ জেনারেটর।",
    render: () => `<textarea class="t-textarea" id="shI">Foysal Raja</textarea><div class="t-out" id="shO"></div><button class="t-btn sec" id="shC">Copy SHA-256</button>`,
    init: () => {
      const inp = document.getElementById("shI"), out = document.getElementById("shO"); let h256 = "";
      const go = async () => {
        const [a, b, c] = await Promise.all([digestHex("SHA-1", inp.value), digestHex("SHA-256", inp.value), digestHex("SHA-512", inp.value)]);
        h256 = b; out.textContent = `SHA-1:\n${a}\n\nSHA-256:\n${b}\n\nSHA-512:\n${c}`;
      };
      inp.oninput = go; document.getElementById("shC").onclick = () => copyText(h256); go();
    }
  },

  // ========= 5. DEV & NETWORK (4) =========
  {
    id: "b64-url",
    title: "Base64 & URL Encoder",
    category: "dev",
    categoryLabel: "Dev & Network",
    badge: "DEV",
    badgeClass: "cyan",
    icon: "📦",
    desc: "বাংলা/ইংরেজি টেক্সট দ্রুত Base64 এবং URL এনকোড/ডিকোড করো।",
    render: () => `
      <textarea class="t-textarea" id="buI">Hello Foysal!</textarea>
      <div class="t-row">
        <button class="t-btn" id="buBE">B64 Encode</button><button class="t-btn sec" id="buBD">B64 Decode</button>
        <button class="t-btn sec" id="buUE">URL Encode</button><button class="t-btn sec" id="buUD">URL Decode</button>
      </div>
      <div class="t-out" id="buO"></div>
    `,
    init: () => {
      const inp = document.getElementById("buI"), out = document.getElementById("buO");
      document.getElementById("buBE").onclick = () => { out.textContent = btoa(String.fromCharCode(...new TextEncoder().encode(inp.value))); };
      document.getElementById("buBD").onclick = () => { try { out.textContent = new TextDecoder().decode(Uint8Array.from(atob(inp.value.trim()), (c) => c.charCodeAt(0))); } catch { out.textContent = "Invalid Base64"; } };
      document.getElementById("buUE").onclick = () => { out.textContent = encodeURIComponent(inp.value); };
      document.getElementById("buUD").onclick = () => { try { out.textContent = decodeURIComponent(inp.value); } catch { out.textContent = "Invalid URL"; } };
      document.getElementById("buBE").click();
    }
  },
  {
    id: "json-fmt",
    title: "JSON Formatter & Validator",
    category: "dev",
    categoryLabel: "Dev & Network",
    badge: "JSON",
    badgeClass: "",
    icon: "🧾",
    desc: "এলোমেলো JSON ডাটা সুন্দরভাবে ফরম্যাট, মিনিফাই এবং সিনট্যাক্স চেক করো।",
    render: () => `
      <textarea class="t-textarea" id="jfI">{"name":"Foysal","tools":24,"live":true}</textarea>
      <div class="t-row"><button class="t-btn" id="jfB">Beautify</button><button class="t-btn sec" id="jfM">Minify</button><button class="t-btn sec" id="jfC">Copy</button></div>
      <div class="t-out" id="jfO"></div>
    `,
    init: () => {
      const inp = document.getElementById("jfI"), out = document.getElementById("jfO");
      const go = (sp) => { try { out.textContent = JSON.stringify(JSON.parse(inp.value), null, sp); } catch (e) { out.textContent = "❌ " + e.message; } };
      document.getElementById("jfB").onclick = () => go(2); document.getElementById("jfM").onclick = () => go(0);
      document.getElementById("jfC").onclick = () => copyText(out.textContent); go(2);
    }
  },
  {
    id: "subnet-calc",
    title: "IPv4 Subnet Calculator",
    category: "dev",
    categoryLabel: "Dev & Network",
    badge: "NETWORK",
    badgeClass: "cyan",
    icon: "🌐",
    desc: "আসল IPv4 ও CIDR হিসাব—Subnet Mask, Network ID, Broadcast ও Usable Hosts।",
    render: () => `
      <div class="t-row">
        <div><label class="t-label">IPv4</label><input class="t-input" id="snI" value="192.168.1.10"></div>
        <div><label class="t-label">CIDR</label><input class="t-input" type="number" id="snC" min="1" max="32" value="24"></div>
      </div>
      <div class="kv-grid" id="snO"></div>
    `,
    init: () => {
      const iEl = document.getElementById("snI"), cEl = document.getElementById("snC"), out = document.getElementById("snO");
      const ip = (n) => [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join(".");
      const go = () => {
        const p = iEl.value.trim().split(".").map(Number), c = Math.max(1, Math.min(32, +cEl.value || 24));
        if (p.length !== 4 || p.some((x) => isNaN(x) || x < 0 || x > 255)) { out.innerHTML = `<div class="kv-card"><strong>Invalid IP</strong></div>`; return; }
        const n = ((p[0] << 24) | (p[1] << 16) | (p[2] << 8) | p[3]) >>> 0;
        const m = (0xffffffff << (32 - c)) >>> 0, net = (n & m) >>> 0, bc = (net | (~m >>> 0)) >>> 0;
        const h = c >= 31 ? (c === 32 ? 1 : 2) : Math.pow(2, 32 - c) - 2;
        out.innerHTML = `<div class="kv-card"><small>Mask</small><strong>${ip(m)}</strong></div><div class="kv-card"><small>Network</small><strong>${ip(net)}/${c}</strong></div><div class="kv-card"><small>Broadcast</small><strong>${ip(bc)}</strong></div><div class="kv-card"><small>Usable Hosts</small><strong>${h.toLocaleString()}</strong></div>`;
      };
      iEl.oninput = go; cEl.oninput = go; go();
    }
  },
  {
    id: "text-diff",
    title: "Text Compare (Diff Checker)",
    category: "dev",
    categoryLabel: "Dev & Network",
    badge: "COMPARE",
    badgeClass: "",
    icon: "⚖️",
    desc: "দুটি টেক্সট বা কোডের মাঝে কোন কোন লাইনে পার্থক্য আছে তা এক ক্লিকে খুঁজে বের করো।",
    render: () => `
      <div class="t-row">
        <div><label class="t-label">Original Text</label><textarea class="t-textarea" id="dfA">Line 1\nLine 2\nLine 3</textarea></div>
        <div><label class="t-label">Modified Text</label><textarea class="t-textarea" id="dfB">Line 1\nLine Two\nLine 3</textarea></div>
      </div>
      <button class="t-btn" id="dfGo">Compare Lines</button>
      <div class="t-out" id="dfO"></div>
    `,
    init: () => {
      const out = document.getElementById("dfO");
      const go = () => {
        const a = document.getElementById("dfA").value.split("\n"), b = document.getElementById("dfB").value.split("\n");
        const max = Math.max(a.length, b.length), res = [];
        for (let i = 0; i < max; i++) {
          if (a[i] === b[i]) res.push(`  L${i + 1}: ${a[i] ?? ""}`);
          else res.push(`- L${i + 1}: ${a[i] ?? "(empty)"}\n+ L${i + 1}: ${b[i] ?? "(empty)"}`);
        }
        out.textContent = res.join("\n");
      };
      document.getElementById("dfGo").onclick = go; go();
    }
  }
];

/* =========================================
   HUB RENDERER, SEARCH, FILTER & MODAL
   ========================================= */
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("toolsGrid"), searchIn = document.getElementById("toolSearch");
  const filterBtns = document.querySelectorAll(".t-filter-btn"), countEl = document.getElementById("toolsCount");
  const modal = document.getElementById("toolModal"), modalBody = document.getElementById("modalBody");
  const modalTitle = document.getElementById("modalTitle"), modalIcon = document.getElementById("modalIcon");
  const modalCat = document.getElementById("modalCat"), closeBtn = document.getElementById("closeToolModal");
  if (!grid) return;

  let activeCat = "all", query = "";
  function renderGrid() {
    const list = TOOLS_DB.filter((t) => (activeCat === "all" || t.category === activeCat) && (!query || t.title.toLowerCase().includes(query) || t.desc.toLowerCase().includes(query) || t.categoryLabel.toLowerCase().includes(query)));
    countEl.textContent = `Showing ${list.length} of ${TOOLS_DB.length} Real Tools`;
    grid.innerHTML = list.length ? list.map((t) => `
      <article class="cyber-card" data-id="${t.id}">
        <div class="cyber-card-top">
          <div class="cyber-card-icon">${t.icon}</div>
          <span class="cyber-badge ${t.badgeClass}">${t.badge}</span>
        </div>
        <span class="cyber-card-cat">${t.categoryLabel}</span>
        <h3>${t.title}</h3>
        <p>${t.desc}</p>
        <button class="launch-tool-btn">Open Tool →</button>
      </article>
    `).join("") : `<div style="grid-column:1/-1;text-align:center;padding:40px;color:#94a3b8;">কোনো টুল পাওয়া যায়নি!</div>`;
    grid.querySelectorAll(".cyber-card").forEach((c) => (c.onclick = () => openTool(c.dataset.id)));
  }

  function openTool(id) {
    const tool = TOOLS_DB.find((t) => t.id === id);
    if (!tool) return;
    if (activeCleanup) { activeCleanup(); activeCleanup = null; }
    modalIcon.textContent = tool.icon;
    modalTitle.textContent = tool.title;
    modalCat.textContent = tool.categoryLabel.toUpperCase();
    modalBody.innerHTML = tool.render();
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    if (tool.init) tool.init();
  }

  function closeModal() {
    if (activeCleanup) { activeCleanup(); activeCleanup = null; }
    modal.classList.remove("open");
    modalBody.innerHTML = "";
    document.body.style.overflow = "";
  }

  closeBtn.onclick = closeModal;
  modal.onclick = (e) => { if (e.target === modal) closeModal(); };
  document.onkeydown = (e) => { if (e.key === "Escape" && modal.classList.contains("open")) closeModal(); };
  filterBtns.forEach((b) => (b.onclick = () => { filterBtns.forEach((x) => x.classList.remove("active")); b.classList.add("active"); activeCat = b.dataset.cat; renderGrid(); }));
  searchIn.oninput = (e) => { query = e.target.value.trim().toLowerCase(); renderGrid(); };
  renderGrid();
});

