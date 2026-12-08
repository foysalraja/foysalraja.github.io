/* =========================================
   Foysal Raja - 30 Live Cyber Security Tools
   ========================================= */

let activeCleanup = null;

function showToast(msg = "Copied to clipboard!") {
  const t = document.getElementById("cyberToast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 1800);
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

async function digestHex(algo, text) {
  const buf = await crypto.subtle.digest(algo, new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

/* =========================================
   30 TOOLS DATABASE & LOGIC
   ========================================= */
const TOOLS_DB = [
  // ========= 1. TERMINAL & SIM (4) =========
  {
    id: "cyber-terminal",
    title: "Interactive Cyber Terminal",
    category: "terminal",
    categoryLabel: "Terminal & Sim",
    badge: "KALI SIM",
    badgeClass: "green",
    icon: "💻",
    desc: "ইন্টারেক্টিভ Linux/Kali স্টাইল টার্মিনাল—help, neofetch, nmap, ping, whoami, ls কমান্ড চালাও।",
    render: () => `
      <div class="term-screen" id="termOut">FoysalOS CyberShell v2.6 [Ethical Security Lab]
Type 'help' to see available commands.
-----------------------------------------------
</div>
      <div class="term-input-row">
        <span class="term-prompt">root@foysal:~#</span>
        <input id="termIn" type="text" placeholder="help / neofetch / nmap / ping..." autocomplete="off">
        <button class="t-btn" id="termRun">Run</button>
      </div>
    `,
    init: () => {
      const out = document.getElementById("termOut");
      const inp = document.getElementById("termIn");
      const run = () => {
        const raw = inp.value.trim();
        if (!raw) return;
        inp.value = "";
        const [cmd, ...args] = raw.split(/\s+/);
        const arg = args.join(" ");
        let res = "";
        switch (cmd.toLowerCase()) {
          case "help":
            res = "Commands: help, whoami, uname, date, ls, cat readme.txt, neofetch, ping <host>, nmap <target>, echo <msg>, clear";
            break;
          case "whoami": res = "foysal_raja (uid=0, role=ethical-researcher)"; break;
          case "uname": res = "Linux FoysalOS 6.8.0-cyber #1 SMP WebGL x86_64"; break;
          case "date": res = new Date().toString(); break;
          case "ls": res = "readme.txt   payloads.db   recon.sh   notes.md   tools/"; break;
          case "cat":
            res = arg === "readme.txt"
              ? "Welcome to Foysal Raja Cyber Lab! Always practice ethical security responsibly."
              : `cat: ${arg || "?"}: No such file`;
            break;
          case "neofetch":
            res = "   ______ ____  \n  / ____// __ \\   OS: FoysalOS Cyber Edition\n / /_   / /_/ /   Host: foysalraja.github.io\n/ __/  / _, _/    Shell: CyberShell JS\n/_/    /_/ |_|    Tools: 30 Active Modules";
            break;
          case "ping":
            const h = arg || "127.0.0.1";
            res = `PING ${h}: 56 data bytes\n64 bytes from ${h}: icmp_seq=1 ttl=56 time=14.2 ms\n64 bytes from ${h}: icmp_seq=2 ttl=56 time=12.8 ms\n--- ${h} ping statistics: 0% packet loss (simulated) ---`;
            break;
          case "nmap":
            const t = arg || "192.168.1.1";
            res = `Starting Nmap Sim on ${t}\nPORT     STATE  SERVICE\n22/tcp   open   ssh\n80/tcp   open   http\n443/tcp  open   https\nNmap done: 1 IP simulated in 0.42s`;
            break;
          case "echo": res = arg; break;
          case "clear": out.textContent = ""; return;
          default: res = `bash: ${cmd}: command not found (try 'help')`;
        }
        out.textContent += `\nroot@foysal:~# ${raw}\n${res}\n`;
        out.scrollTop = out.scrollHeight;
      };
      document.getElementById("termRun").onclick = run;
      inp.addEventListener("keydown", (e) => { if (e.key === "Enter") run(); });
      inp.focus();
    }
  },
  {
    id: "matrix-rain",
    title: "Matrix Code Rain",
    category: "terminal",
    categoryLabel: "Terminal & Sim",
    badge: "LIVE FX",
    badgeClass: "green",
    icon: "🟢",
    desc: "হ্যাকার স্টাইল অ্যানিমেটেড ম্যাট্রিক্স ডিজিটাল রেইন স্ক্রিন—রঙ ও স্পিড কন্ট্রোলসহ।",
    render: () => `
      <canvas id="mCanvas" style="width:100%; height:290px; background:#000; border-radius:12px; border:1px solid #00ff88;"></canvas>
      <div class="t-row">
        <button class="t-btn" id="mGreen">Matrix Green</button>
        <button class="t-btn sec" id="mCyan">Cyber Cyan</button>
        <button class="t-btn sec" id="mRed">Red Alert</button>
      </div>
    `,
    init: () => {
      const c = document.getElementById("mCanvas");
      const ctx = c.getContext("2d");
      c.width = c.offsetWidth || 640;
      c.height = 290;
      const chars = "01アイウエオカキクケコFOYSALRAJA#$%@";
      const size = 14;
      const cols = Math.floor(c.width / size);
      const drops = Array(cols).fill(1);
      let color = "#00ff88";
      document.getElementById("mGreen").onclick = () => (color = "#00ff88");
      document.getElementById("mCyan").onclick = () => (color = "#00d4ff");
      document.getElementById("mRed").onclick = () => (color = "#ff3b5c");
      const timer = setInterval(() => {
        ctx.fillStyle = "rgba(0,0,0,0.08)";
        ctx.fillRect(0, 0, c.width, c.height);
        ctx.fillStyle = color;
        ctx.font = size + "px monospace";
        drops.forEach((y, i) => {
          const ch = chars[Math.floor(Math.random() * chars.length)];
          ctx.fillText(ch, i * size, y * size);
          if (y * size > c.height && Math.random() > 0.97) drops[i] = 0;
          drops[i]++;
        });
      }, 45);
      activeCleanup = () => clearInterval(timer);
    }
  },
  {
    id: "port-scan-sim",
    title: "Port Scanner Visualizer",
    category: "terminal",
    categoryLabel: "Terminal & Sim",
    badge: "SIMULATOR",
    badgeClass: "cyan",
    icon: "🛰️",
    desc: "কমন TCP পোর্ট (SSH, HTTP, HTTPS, MySQL, RDP) কীভাবে স্ক্যান হয় তার এডুকেশনাল ভিজ্যুয়ালাইজার।",
    render: () => `
      <label class="t-label">Target Host (Demo / Simulation)</label>
      <div class="t-row">
        <input class="t-input" id="psTarget" value="192.168.1.10">
        <button class="t-btn" id="psStart" style="flex:0;">Start Scan</button>
      </div>
      <div class="t-out" id="psOut">Ready to simulate port discovery...</div>
    `,
    init: () => {
      let timer = null;
      const ports = [
        [21, "FTP", "closed"], [22, "SSH", "open"], [25, "SMTP", "filtered"],
        [53, "DNS", "open"], [80, "HTTP", "open"], [443, "HTTPS", "open"],
        [3306, "MySQL", "filtered"], [3389, "RDP", "closed"], [8080, "HTTP-Alt", "open"]
      ];
      document.getElementById("psStart").onclick = () => {
        clearInterval(timer);
        const host = document.getElementById("psTarget").value.trim() || "127.0.0.1";
        const out = document.getElementById("psOut");
        out.textContent = `[SIMULATION] Scanning ${host}...\nPORT      SERVICE     STATE\n-----------------------------\n`;
        let idx = 0;
        timer = setInterval(() => {
          if (idx >= ports.length) {
            clearInterval(timer);
            out.textContent += `\nScan complete. (Educational simulation only)`;
            return;
          }
          const [p, svc, st] = ports[idx++];
          out.textContent += `${String(p + "/tcp").padEnd(10)}${svc.padEnd(12)}${st.toUpperCase()}\n`;
          out.scrollTop = out.scrollHeight;
        }, 220);
      };
      activeCleanup = () => clearInterval(timer);
    }
  },
  {
    id: "key-inspector",
    title: "Keystroke Event Inspector",
    category: "terminal",
    categoryLabel: "Terminal & Sim",
    badge: "DEMO",
    badgeClass: "",
    icon: "⌨️",
    desc: "ব্রাউজারে Keylogger ইভেন্ট লিসেনার কীভাবে কী-কোড ও টাইমিং ধরে—তার লোকাল সিকিউরিটি ডেমো।",
    render: () => `
      <label class="t-label">নিচের বক্সে টাইপ করে ইভেন্ট লগ দেখো (১০০% লোকাল)</label>
      <input class="t-input" id="kiInput" placeholder="এখানে কিছু টাইপ করো...">
      <div class="t-out" id="kiLog">Waiting for keystrokes...</div>
    `,
    init: () => {
      const inp = document.getElementById("kiInput");
      const log = document.getElementById("kiLog");
      let last = Date.now();
      inp.addEventListener("keydown", (e) => {
        const now = Date.now();
        const diff = now - last;
        last = now;
        const line = `[+${diff}ms] Key: "${e.key}" | Code: ${e.code} | Ctrl:${e.ctrlKey} Shift:${e.shiftKey}\n`;
        log.textContent = line + log.textContent.slice(0, 1200);
      });
    }
  },

  // ========= 2. PASSWORD SECURITY (5) =========
  {
    id: "pass-gen",
    title: "Pro Password Generator",
    category: "password",
    categoryLabel: "Password Security",
    badge: "CRYPTO",
    badgeClass: "green",
    icon: "🔑",
    desc: "ক্রিপ্টোগ্রাফিকভাবে নিরাপদ আনব্রেকেবল পাসওয়ার্ড জেনারেটর (Web Crypto RNG চালিত)।",
    render: () => `
      <label class="t-label">Length: <span id="pgLenVal">16</span> characters</label>
      <input type="range" id="pgLen" min="8" max="64" value="16" style="width:100%;">
      <div class="t-check-group">
        <label><input type="checkbox" id="pgUp" checked> A-Z</label>
        <label><input type="checkbox" id="pgLo" checked> a-z</label>
        <label><input type="checkbox" id="pgNu" checked> 0-9</label>
        <label><input type="checkbox" id="pgSy" checked> !@#$%</label>
      </div>
      <div class="t-row">
        <button class="t-btn" id="pgGen">Generate</button>
        <button class="t-btn sec" id="pgBulk">Generate 5x</button>
        <button class="t-btn sec" id="pgCopy">Copy</button>
      </div>
      <div class="t-out" id="pgOut"></div>
    `,
    init: () => {
      const lenEl = document.getElementById("pgLen");
      const valEl = document.getElementById("pgLenVal");
      const out = document.getElementById("pgOut");
      const makeOne = () => {
        let pool = "";
        if (document.getElementById("pgUp").checked) pool += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        if (document.getElementById("pgLo").checked) pool += "abcdefghijklmnopqrstuvwxyz";
        if (document.getElementById("pgNu").checked) pool += "0123456789";
        if (document.getElementById("pgSy").checked) pool += "!@#$%^&*()-_=+[]{};:,.?";
        if (!pool) return "Select at least one charset!";
        const len = +lenEl.value;
        const arr = new Uint32Array(len);
        crypto.getRandomValues(arr);
        return Array.from(arr, (n) => pool[n % pool.length]).join("");
      };
      lenEl.oninput = () => { valEl.textContent = lenEl.value; out.textContent = makeOne(); };
      document.getElementById("pgGen").onclick = () => (out.textContent = makeOne());
      document.getElementById("pgBulk").onclick = () => (out.textContent = Array.from({ length: 5 }, makeOne).join("\n"));
      document.getElementById("pgCopy").onclick = () => copyText(out.textContent);
      out.textContent = makeOne();
    }
  },
  {
    id: "pass-strength",
    title: "Password Crack-Time Analyzer",
    category: "password",
    categoryLabel: "Password Security",
    badge: "AUDIT",
    badgeClass: "cyan",
    icon: "🛡️",
    desc: "যেকোনো পাসওয়ার্ডের Entropy বিট হিসাব করে GPU ব্রুট-ফোর্সে ভাঙতে কত সময় লাগবে তা দেখাবে।",
    render: () => `
      <label class="t-label">টেস্ট পাসওয়ার্ড লেখো (কোনো সার্ভারে পাঠানো হয় না)</label>
      <input class="t-input" id="psIn" type="text" placeholder="Type a password to audit...">
      <div class="meter-track"><div class="meter-fill" id="psBar"></div></div>
      <div class="kv-grid" id="psStats"></div>
    `,
    init: () => {
      const inp = document.getElementById("psIn");
      const bar = document.getElementById("psBar");
      const stats = document.getElementById("psStats");
      const fmtTime = (sec) => {
        if (sec < 1) return "Instant (< 1 sec)";
        if (sec < 60) return `${sec.toFixed(1)} seconds`;
        if (sec < 3600) return `${(sec / 60).toFixed(1)} minutes`;
        if (sec < 86400) return `${(sec / 3600).toFixed(1)} hours`;
        if (sec < 31536000) return `${(sec / 86400).toFixed(1)} days`;
        const yrs = sec / 31536000;
        if (yrs > 1e9) return "Billions of years";
        if (yrs > 1e6) return `${(yrs / 1e6).toFixed(1)}M years`;
        return `${yrs.toFixed(1)} years`;
      };
      const evalPass = () => {
        const p = inp.value;
        let pool = 0;
        if (/[a-z]/.test(p)) pool += 26;
        if (/[A-Z]/.test(p)) pool += 26;
        if (/[0-9]/.test(p)) pool += 10;
        if (/[^a-zA-Z0-9]/.test(p)) pool += 33;
        const entropy = p.length && pool ? p.length * Math.log2(pool) : 0;
        const guesses = Math.pow(2, entropy);
        const gpuSec = guesses / 1e10; // 10 Billion guesses/sec GPU cluster
        const pct = Math.min(100, Math.round((entropy / 100) * 100));
        const lvl = entropy < 35 ? ["Weak", "#ef4444"] : entropy < 60 ? ["Medium", "#f59e0b"] : entropy < 80 ? ["Strong", "#00d4ff"] : ["Unbreakable", "#00ff88"];
        bar.style.width = pct + "%";
        bar.style.background = lvl[1];
        stats.innerHTML = `
          <div class="kv-card"><small>Strength</small><strong style="color:${lvl[1]}">${p ? lvl[0] : "-"}</strong></div>
          <div class="kv-card"><small>Entropy</small><strong>${entropy.toFixed(1)} bits</strong></div>
          <div class="kv-card"><small>Charset Size</small><strong>${pool} chars</strong></div>
          <div class="kv-card"><small>GPU Crack Time (10B/s)</small><strong>${p ? fmtTime(gpuSec) : "-"}</strong></div>
        `;
      };
      inp.oninput = evalPass;
      evalPass();
    }
  },
  {
    id: "brute-sim",
    title: "Brute-Force PIN Simulator",
    category: "password",
    categoryLabel: "Password Security",
    badge: "CRACK SIM",
    badgeClass: "green",
    icon: "🔓",
    desc: "৪-সংখ্যার দুর্বল PIN ব্রুট-ফোর্স অ্যাটাকে কত মিলিসেকেন্ডে ক্র্যাক হয় তা লাইভ সিমুলেট করে দেখো।",
    render: () => `
      <label class="t-label">যেকোনো ৪-সংখ্যার PIN দাও (যেমন: 7391)</label>
      <div class="t-row">
        <input class="t-input" id="bfPin" maxlength="4" value="4829" placeholder="0000 - 9999">
        <button class="t-btn" id="bfRun" style="flex:0;">Simulate Crack</button>
      </div>
      <div class="t-out" id="bfOut">Enter a 4-digit PIN and click Simulate Crack.</div>
    `,
    init: () => {
      let timer = null;
      document.getElementById("bfRun").onclick = () => {
        clearInterval(timer);
        const target = document.getElementById("bfPin").value.replace(/\D/g, "").padStart(4, "0").slice(0, 4);
        const out = document.getElementById("bfOut");
        const start = performance.now();
        let cur = 0;
        const targetNum = parseInt(target, 10);
        timer = setInterval(() => {
          cur = Math.min(targetNum, cur + 137);
          const attempt = String(cur).padStart(4, "0");
          out.textContent = `Testing PIN: [ ${attempt} ] | Attempts: ${cur + 1}/10000`;
          if (cur >= targetNum) {
            clearInterval(timer);
            const ms = (performance.now() - start).toFixed(1);
            out.textContent = `✅ PIN CRACKED: ${target}\nAttempts: ${targetNum + 1}\nSimulated Time: ${ms} ms\nLesson: ৪-সংখ্যার PIN আধুনিক কম্পিউটারের কাছে ১ সেকেন্ডেরও কম সময়ের ব্যাপার!`;
          }
        }, 20);
      };
      activeCleanup = () => clearInterval(timer);
    }
  },
  {
    id: "passphrase-gen",
    title: "Diceware Passphrase Gen",
    category: "password",
    categoryLabel: "Password Security",
    badge: "MEMORABLE",
    badgeClass: "",
    icon: "🎲",
    desc: "সহজে মনে রাখার মতো কিন্তু অত্যন্ত শক্তিশালী মাল্টি-ওয়ার্ড পাসফ্রেজ জেনারেটর।",
    render: () => `
      <div class="t-row">
        <div><label class="t-label">Words</label><select class="t-select" id="dpCount"><option>4</option><option selected>5</option><option>6</option><option>7</option></select></div>
        <div><label class="t-label">Separator</label><select class="t-select" id="dpSep"><option value="-">Hyphen (-)</option><option value="_">Underscore (_)</option><option value=".">Dot (.)</option><option value=" ">Space</option></select></div>
      </div>
      <div class="t-row">
        <button class="t-btn" id="dpGen">Generate Passphrase</button>
        <button class="t-btn sec" id="dpCopy">Copy</button>
      </div>
      <div class="t-out" id="dpOut"></div>
    `,
    init: () => {
      const words = ["cyber","falcon","matrix","shadow","quantum","cipher","nova","pixel","cobalt","vortex","neon","titan","radar","orbit","phoenix","pulse","echo","zenith","vector","blade","delta","prism","frost","spark","drift","hydra","alpha","omega","shield","kernel","proxy","binary","stealth","turbo","comet","storm","laser","vault","nexus","crypto","ghost","byte","signal","forge","rogue","atlas","helios","krypton"];
      const out = document.getElementById("dpOut");
      const gen = () => {
        const n = +document.getElementById("dpCount").value;
        const sep = document.getElementById("dpSep").value;
        const arr = new Uint32Array(n + 1);
        crypto.getRandomValues(arr);
        const picked = Array.from({ length: n }, (_, i) => {
          const w = words[arr[i] % words.length];
          return w[0].toUpperCase() + w.slice(1);
        });
        out.textContent = picked.join(sep) + (arr[n] % 90 + 10);
      };
      document.getElementById("dpGen").onclick = gen;
      document.getElementById("dpCopy").onclick = () => copyText(out.textContent);
      gen();
    }
  },
  {
    id: "wordlist-mutator",
    title: "Wordlist & Leet Mutator",
    category: "password",
    categoryLabel: "Password Security",
    badge: "AUDIT",
    badgeClass: "",
    icon: "📜",
    desc: "অথোরাইজড পাসওয়ার্ড অডিটিংয়ের জন্য একটি শব্দের Leetspeak ও সাল-ভিত্তিক ওয়ার্ডলিস্ট বানাও।",
    render: () => `
      <label class="t-label">Base Keyword</label>
      <div class="t-row">
        <input class="t-input" id="wmIn" value="admin" placeholder="e.g. foysal">
        <button class="t-btn" id="wmGen" style="flex:0;">Generate</button>
        <button class="t-btn sec" id="wmCopy" style="flex:0;">Copy All</button>
      </div>
      <div class="t-out" id="wmOut"></div>
    `,
    init: () => {
      const out = document.getElementById("wmOut");
      const run = () => {
        const w = document.getElementById("wmIn").value.trim() || "cyber";
        const cap = w[0].toUpperCase() + w.slice(1).toLowerCase();
        const leet = w.toLowerCase().replace(/a/g,"4").replace(/e/g,"3").replace(/i/g,"1").replace(/o/g,"0").replace(/s/g,"5");
        const list = [w.toLowerCase(), w.toUpperCase(), cap, leet, `${cap}123`, `${cap}@2025`, `${cap}@2026`, `${w}1234`, `${leet}!`, `${cap}#1`, `_${w}_`, `${w}007`, `${cap}2026!`];
        out.textContent = [...new Set(list)].join("\n");
      };
      document.getElementById("wmGen").onclick = run;
      document.getElementById("wmCopy").onclick = () => copyText(out.textContent);
      run();
    }
  },

  // ========= 3. CRYPTO & HASHING (6) =========
  {
    id: "hash-gen",
    title: "SHA Hash Generator",
    category: "crypto",
    categoryLabel: "Crypto & Hash",
    badge: "WEB CRYPTO",
    badgeClass: "green",
    icon: "#️⃣",
    desc: "যেকোনো টেক্সটের রিয়েল SHA-1, SHA-256, SHA-384 এবং SHA-512 হ্যাশ তৈরি করো।",
    render: () => `
      <label class="t-label">Input Text</label>
      <textarea class="t-textarea" id="hgIn" placeholder="Type text to hash...">Foysal Raja</textarea>
      <div class="t-out" id="hgOut">Calculating...</div>
      <button class="t-btn sec" id="hgCopy">Copy SHA-256</button>
    `,
    init: () => {
      const inp = document.getElementById("hgIn");
      const out = document.getElementById("hgOut");
      let last256 = "";
      const update = async () => {
        const txt = inp.value;
        const [h1, h256, h384, h512] = await Promise.all([
          digestHex("SHA-1", txt), digestHex("SHA-256", txt),
          digestHex("SHA-384", txt), digestHex("SHA-512", txt)
        ]);
        last256 = h256;
        out.textContent = `SHA-1:\n${h1}\n\nSHA-256:\n${h256}\n\nSHA-384:\n${h384}\n\nSHA-512:\n${h512}`;
      };
      inp.oninput = update;
      document.getElementById("hgCopy").onclick = () => copyText(last256);
      update();
    }
  },
  {
    id: "hash-id",
    title: "Hash Type Identifier",
    category: "crypto",
    categoryLabel: "Crypto & Hash",
    badge: "FORENSICS",
    badgeClass: "cyan",
    icon: "🔎",
    desc: "কোনো হ্যাশ পেস্ট করলে সেটি MD5, SHA-1, SHA-256, SHA-512, bcrypt না JWT তা শনাক্ত করবে।",
    render: () => `
      <label class="t-label">Paste Hash String</label>
      <input class="t-input" id="hiIn" placeholder="e.g. 5d41402abc4b2a76b9719d911017c592">
      <div class="t-out" id="hiOut">Paste any hash to analyze...</div>
    `,
    init: () => {
      const inp = document.getElementById("hiIn");
      const out = document.getElementById("hiOut");
      inp.oninput = () => {
        const s = inp.value.trim();
        if (!s) { out.textContent = "Paste any hash to analyze..."; return; }
        let matches = [];
        if (/^[a-f0-9]{32}$/i.test(s)) matches.push("MD5", "NTLM", "MD4");
        if (/^[a-f0-9]{40}$/i.test(s)) matches.push("SHA-1", "RIPEMD-160");
        if (/^[a-f0-9]{64}$/i.test(s)) matches.push("SHA-256", "SHA3-256", "BLAKE2s");
        if (/^[a-f0-9]{96}$/i.test(s)) matches.push("SHA-384");
        if (/^[a-f0-9]{128}$/i.test(s)) matches.push("SHA-512", "Whirlpool");
        if (/^\$2[aby]\$\d{2}\$/.test(s)) matches.push("bcrypt");
        if (/^\$argon2(i|d|id)\$/.test(s)) matches.push("Argon2");
        if (/^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/.test(s)) matches.push("JSON Web Token (JWT)");
        out.textContent = `Length: ${s.length} chars\nDetected Possible Types:\n${matches.length ? "✔ " + matches.join("\n✔ ") : "❓ Unknown / Custom format"}`;
      };
    }
  },
  {
    id: "aes-crypto",
    title: "AES-256-GCM Encryptor",
    category: "crypto",
    categoryLabel: "Crypto & Hash",
    badge: "MILITARY",
    badgeClass: "green",
    icon: "🔒",
    desc: "সিক্রেট পাসওয়ার্ড দিয়ে রিয়েল AES-256-GCM এনক্রিপশন ও ডিক্রিপশন করো।",
    render: () => `
      <label class="t-label">Secret Passphrase</label>
      <input class="t-input" id="aesKey" value="my-secret-key" placeholder="Secret password">
      <label class="t-label">Message / Ciphertext</label>
      <textarea class="t-textarea" id="aesTxt" placeholder="Write secret message or paste encrypted text...">Top Secret Mission!</textarea>
      <div class="t-row">
        <button class="t-btn" id="aesEnc">Encrypt 🔒</button>
        <button class="t-btn sec" id="aesDec">Decrypt 🔓</button>
        <button class="t-btn sec" id="aesCopy">Copy Output</button>
      </div>
      <div class="t-out" id="aesOut">Output will appear here...</div>
    `,
    init: () => {
      const out = document.getElementById("aesOut");
      const derive = async (pass, salt) => {
        const km = await crypto.subtle.importKey("raw", new TextEncoder().encode(pass), "PBKDF2", false, ["deriveKey"]);
        return crypto.subtle.deriveKey({ name: "PBKDF2", salt, iterations: 100000, hash: "SHA-256" }, km, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
      };
      document.getElementById("aesEnc").onclick = async () => {
        try {
          const salt = crypto.getRandomValues(new Uint8Array(16));
          const iv = crypto.getRandomValues(new Uint8Array(12));
          const key = await derive(document.getElementById("aesKey").value, salt);
          const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(document.getElementById("aesTxt").value)));
          const merged = new Uint8Array(salt.length + iv.length + ct.length);
          merged.set(salt, 0); merged.set(iv, 16); merged.set(ct, 28);
          out.textContent = btoa(String.fromCharCode(...merged));
        } catch (e) { out.textContent = "Encryption error: " + e.message; }
      };
      document.getElementById("aesDec").onclick = async () => {
        try {
          const raw = Uint8Array.from(atob(document.getElementById("aesTxt").value.trim()), (c) => c.charCodeAt(0));
          const key = await derive(document.getElementById("aesKey").value, raw.slice(0, 16));
          const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: raw.slice(16, 28) }, key, raw.slice(28));
          out.textContent = new TextDecoder().decode(pt);
        } catch (e) { out.textContent = "❌ Decryption failed! Wrong key or invalid ciphertext."; }
      };
      document.getElementById("aesCopy").onclick = () => copyText(out.textContent);
    }
  },
  {
    id: "caesar-cipher",
    title: "Caesar / ROT13 + Auto-Crack",
    category: "crypto",
    categoryLabel: "Crypto & Hash",
    badge: "CLASSIC",
    badgeClass: "",
    icon: "🏛️",
    desc: "Caesar সাইফার এনকোড/ডিকোড এবং এক ক্লিকে ২৫টি শিফট ব্রুট-ফোর্স ক্র্যাক।",
    render: () => `
      <label class="t-label">Text</label>
      <textarea class="t-textarea" id="ccIn">Hello Cyber World!</textarea>
      <label class="t-label">Shift: <span id="ccVal">13</span></label>
      <input type="range" id="ccShift" min="1" max="25" value="13" style="width:100%;">
      <div class="t-row">
        <button class="t-btn" id="ccEnc">Encrypt</button>
        <button class="t-btn sec" id="ccDec">Decrypt</button>
        <button class="t-btn sec" id="ccBrute">Crack All 25</button>
      </div>
      <div class="t-out" id="ccOut"></div>
    `,
    init: () => {
      const inp = document.getElementById("ccIn");
      const sh = document.getElementById("ccShift");
      const out = document.getElementById("ccOut");
      const shiftStr = (str, s) => str.replace(/[a-z]/gi, (c) => {
        const b = c <= "Z" ? 65 : 97;
        return String.fromCharCode(((c.charCodeAt(0) - b + s + 26) % 26) + b);
      });
      sh.oninput = () => { document.getElementById("ccVal").textContent = sh.value; out.textContent = shiftStr(inp.value, +sh.value); };
      document.getElementById("ccEnc").onclick = () => (out.textContent = shiftStr(inp.value, +sh.value));
      document.getElementById("ccDec").onclick = () => (out.textContent = shiftStr(inp.value, -sh.value));
      document.getElementById("ccBrute").onclick = () => {
        out.textContent = Array.from({ length: 25 }, (_, i) => `Shift ${String(i + 1).padStart(2,"0")}: ${shiftStr(inp.value, -(i + 1))}`).join("\n");
      };
      out.textContent = shiftStr(inp.value, 13);
    }
  },
  {
    id: "vigenere-cipher",
    title: "Vigenère Cipher Lab",
    category: "crypto",
    categoryLabel: "Crypto & Hash",
    badge: "CIPHER",
    badgeClass: "",
    icon: "🗝️",
    desc: "কী-ওয়ার্ড ভিত্তিক পলি-অ্যালফাবেটিক Vigenère সাইফার এনক্রিপশন ও ডিক্রিপশন।",
    render: () => `
      <label class="t-label">Key Word</label>
      <input class="t-input" id="vgKey" value="RAJA">
      <label class="t-label">Text</label>
      <textarea class="t-textarea" id="vgIn">Attack at midnight</textarea>
      <div class="t-row">
        <button class="t-btn" id="vgEnc">Encrypt</button>
        <button class="t-btn sec" id="vgDec">Decrypt</button>
      </div>
      <div class="t-out" id="vgOut"></div>
    `,
    init: () => {
      const out = document.getElementById("vgOut");
      const proc = (dec) => {
        const txt = document.getElementById("vgIn").value;
        const key = document.getElementById("vgKey").value.replace(/[^a-z]/gi, "").toUpperCase() || "A";
        let j = 0;
        out.textContent = txt.replace(/[a-z]/gi, (c) => {
          const b = c <= "Z" ? 65 : 97;
          const k = key.charCodeAt(j++ % key.length) - 65;
          return String.fromCharCode(((c.charCodeAt(0) - b + (dec ? 26 - k : k)) % 26) + b);
        });
      };
      document.getElementById("vgEnc").onclick = () => proc(false);
      document.getElementById("vgDec").onclick = () => proc(true);
      proc(false);
    }
  },
  {
    id: "morse-tool",
    title: "Morse Code + Audio Beep",
    category: "crypto",
    categoryLabel: "Crypto & Hash",
    badge: "AUDIO",
    badgeClass: "cyan",
    icon: "📡",
    desc: "টেক্সট থেকে মোর্স কোড কনভার্ট করো এবং আসল রেডিও অডিও বিপ সাউন্ডে শোনো।",
    render: () => `
      <label class="t-label">Text or Morse (use space between letters, / for words)</label>
      <textarea class="t-textarea" id="mcIn">SOS FOYSAL</textarea>
      <div class="t-row">
        <button class="t-btn" id="mcTo">Text → Morse</button>
        <button class="t-btn sec" id="mcFrom">Morse → Text</button>
        <button class="t-btn sec" id="mcPlay">🔊 Play Beep</button>
      </div>
      <div class="t-out" id="mcOut"></div>
    `,
    init: () => {
      const map = { A:".-",B:"-...",C:"-.-.",D:"-..",E:".",F:"..-.",G:"--.",H:"....",I:"..",J:".---",K:"-.-",L:".-..",M:"--",N:"-.",O:"---",P:".--.",Q:"--.-",R:".-.",S:"...",T:"-",U:"..-",V:"...-",W:".--",X:"-..-",Y:"-.--",Z:"--..",0:"-----",1:".----",2:"..---",3:"...--",4:"....-",5:".....",6:"-....",7:"--...",8:"---..",9:"----."," ":"/" };
      const rev = Object.fromEntries(Object.entries(map).map(([k, v]) => [v, k]));
      const inp = document.getElementById("mcIn");
      const out = document.getElementById("mcOut");
      const toMorse = () => (out.textContent = inp.value.toUpperCase().split("").map((c) => map[c] || "").filter(Boolean).join(" "));
      document.getElementById("mcTo").onclick = toMorse;
      document.getElementById("mcFrom").onclick = () => (out.textContent = inp.value.trim().split(" ").map((c) => rev[c] || "").join(""));
      document.getElementById("mcPlay").onclick = () => {
        const code = out.textContent || toMorse();
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        let t = ctx.currentTime;
        for (const ch of code) {
          if (ch === "." || ch === "-") {
            const osc = ctx.createOscillator();
            const g = ctx.createGain();
            osc.frequency.value = 680;
            g.gain.value = 0.15;
            osc.connect(g); g.connect(ctx.destination);
            const dur = ch === "." ? 0.08 : 0.22;
            osc.start(t); osc.stop(t + dur);
            t += dur + 0.08;
          } else { t += 0.18; }
        }
      };
      toMorse();
    }
  },
  // ========= 4. WEB SECURITY (6) =========
  {
    id: "jwt-decoder",
    title: "JWT Token Decoder",
    category: "web",
    categoryLabel: "Web Security",
    badge: "AUTH",
    badgeClass: "cyan",
    icon: "🪪",
    desc: "যেকোনো JSON Web Token-এর Header, Payload এবং Expiration স্ট্যাটাস লোকালি ডিকোড করো।",
    render: () => `
      <label class="t-label">Paste JWT Token</label>
      <textarea class="t-textarea" id="jwtIn">eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjoiRm95c2FsIFJhamEiLCJyb2xlIjoiQWRtaW4iLCJpYXQiOjE3MzM3MDAwMDB9.signature_demo</textarea>
      <div class="t-out" id="jwtOut"></div>
    `,
    init: () => {
      const inp = document.getElementById("jwtIn");
      const out = document.getElementById("jwtOut");
      const b64d = (s) => JSON.stringify(JSON.parse(atob(s.replace(/-/g, "+").replace(/_/g, "/"))), null, 2);
      const parse = () => {
        const parts = inp.value.trim().split(".");
        if (parts.length < 2) { out.textContent = "❌ Invalid JWT format (expected header.payload.signature)"; return; }
        try {
          out.textContent = `HEADER:\n${b64d(parts[0])}\n\nPAYLOAD:\n${b64d(parts[1])}\n\nSIGNATURE:\n${parts[2] || "(unsigned)"}`;
        } catch (e) { out.textContent = "❌ Could not decode Base64URL payload."; }
      };
      inp.oninput = parse;
      parse();
    }
  },
  {
    id: "xss-lab",
    title: "XSS Sanitizer & Escape Lab",
    category: "web",
    categoryLabel: "Web Security",
    badge: "OWASP",
    badgeClass: "green",
    icon: "🧪",
    desc: "XSS পেলোড কীভাবে HTML Entity Escaping দিয়ে নিরাপদ করা হয় তা টেস্ট করো।",
    render: () => `
      <label class="t-label">Test Input Payload</label>
      <input class="t-input" id="xssIn" value='<img src=x onerror="alert(1)">'>
      <div class="t-row">
        <button class="t-btn sec" id="xssS1">Sample 1</button>
        <button class="t-btn sec" id="xssS2">Sample 2</button>
      </div>
      <div class="t-out" id="xssOut"></div>
    `,
    init: () => {
      const inp = document.getElementById("xssIn");
      const out = document.getElementById("xssOut");
      const run = () => {
        const v = inp.value;
        const dangerous = /<script|onerror=|onload=|javascript:|<iframe/i.test(v);
        out.textContent = `Risk Detected: ${dangerous ? "⚠️ HIGH (Potential XSS Vector)" : "✅ LOW"}\n\nSanitized Safe Output (HTML Escaped):\n${escHTML(v)}\n\nFix: Always use textContent or escape < > & " ' before rendering user input.`;
      };
      document.getElementById("xssS1").onclick = () => { inp.value = "<script>alert('XSS')</script>"; run(); };
      document.getElementById("xssS2").onclick = () => { inp.value = '<a href="javascript:alert(1)">Click</a>'; run(); };
      inp.oninput = run;
      run();
    }
  },
  {
    id: "sqli-analyzer",
    title: "SQLi Pattern & Defense Lab",
    category: "web",
    categoryLabel: "Web Security",
    badge: "OWASP",
    badgeClass: "green",
    icon: "💉",
    desc: "কোনো ইনপুটে SQL Injection সিগনেচার আছে কিনা চেক করো এবং নিরাপদ Parameterized Query দেখো।",
    render: () => `
      <label class="t-label">Test Query Input</label>
      <input class="t-input" id="sqIn" value="admin' OR '1'='1' --">
      <div class="t-out" id="sqOut"></div>
    `,
    init: () => {
      const inp = document.getElementById("sqIn");
      const out = document.getElementById("sqOut");
      const rules = [
        [/('|")\s*or\s*('|")?\d+('|")?\s*=\s*('|")?\d+/i, "Tautology Bypass (OR 1=1)"],
        [/union\s+select/i, "UNION-based Data Extraction"],
        [/--\s*$|#|\/\*/i, "SQL Comment Truncation"],
        [/drop\s+table|delete\s+from/i, "Destructive Statement Injection"]
      ];
      const run = () => {
        const v = inp.value;
        const hits = rules.filter(([r]) => r.test(v)).map(([, m]) => "• " + m);
        out.textContent = `Status: ${hits.length ? "🚨 SQLi SIGNATURE DETECTED" : "✅ Clean Input"}\n${hits.join("\n")}\n\n❌ Vulnerable:\nSELECT * FROM users WHERE user = '${v}';\n\n✅ Secure (Prepared Statement):\nSELECT * FROM users WHERE user = ?;`;
      };
      inp.oninput = run;
      run();
    }
  },
  {
    id: "sec-headers",
    title: "HTTP Security Headers Gen",
    category: "web",
    categoryLabel: "Web Security",
    badge: "HARDENING",
    badgeClass: "cyan",
    icon: "🧱",
    desc: "ওয়েবসাইট সুরক্ষার জন্য রেডিমেড CSP, HSTS, X-Frame-Options হেডার কনফিগ তৈরি করো।",
    render: () => `
      <div class="t-check-group">
        <label><input type="checkbox" id="shCsp" checked> CSP</label>
        <label><input type="checkbox" id="shHsts" checked> HSTS</label>
        <label><input type="checkbox" id="shXfo" checked> X-Frame-Options</label>
        <label><input type="checkbox" id="shXcto" checked> NoSniff</label>
        <label><input type="checkbox" id="shRef" checked> Referrer-Policy</label>
      </div>
      <div class="t-out" id="shOut"></div>
      <button class="t-btn" id="shCopy">Copy Headers</button>
    `,
    init: () => {
      const out = document.getElementById("shOut");
      const build = () => {
        const lines = [];
        if (document.getElementById("shCsp").checked) lines.push("Content-Security-Policy: default-src 'self'; upgrade-insecure-requests;");
        if (document.getElementById("shHsts").checked) lines.push("Strict-Transport-Security: max-age=31536000; includeSubDomains; preload");
        if (document.getElementById("shXfo").checked) lines.push("X-Frame-Options: DENY");
        if (document.getElementById("shXcto").checked) lines.push("X-Content-Type-Options: nosniff");
        if (document.getElementById("shRef").checked) lines.push("Referrer-Policy: strict-origin-when-cross-origin");
        out.textContent = lines.join("\n") || "Select headers above.";
      };
      ["shCsp","shHsts","shXfo","shXcto","shRef"].forEach((id) => (document.getElementById(id).onchange = build));
      document.getElementById("shCopy").onclick = () => copyText(out.textContent);
      build();
    }
  },
  {
    id: "url-parser",
    title: "URL & Query Param Inspector",
    category: "web",
    categoryLabel: "Web Security",
    badge: "RECON",
    badgeClass: "",
    icon: "🔗",
    desc: "যেকোনো লম্বা URL ভেঙে প্রটোকল, ডোমেইন, পোর্ট, পাথ এবং প্রতিটি Query Parameter আলাদা করে দেখো।",
    render: () => `
      <label class="t-label">Target URL</label>
      <input class="t-input" id="upIn" value="https://foysalraja.github.io/play.html?game=drift-king&mode=3d#top">
      <div class="t-out" id="upOut"></div>
    `,
    init: () => {
      const inp = document.getElementById("upIn");
      const out = document.getElementById("upOut");
      const run = () => {
        try {
          const u = new URL(inp.value.trim());
          const params = [...u.searchParams.entries()].map(([k, v]) => `  ${k} = ${v}`).join("\n") || "  (none)";
          out.textContent = `Protocol : ${u.protocol}\nHost     : ${u.hostname}\nPort     : ${u.port || "(default)"}\nPath     : ${u.pathname}\nHash     : ${u.hash || "(none)"}\n\nQuery Params:\n${params}`;
        } catch { out.textContent = "❌ Invalid URL (include https://)"; }
      };
      inp.oninput = run;
      run();
    }
  },
  {
    id: "robots-sec-gen",
    title: "Robots.txt & Security.txt Gen",
    category: "web",
    categoryLabel: "Web Security",
    badge: "CONFIG",
    badgeClass: "",
    icon: "🤖",
    desc: "ওয়েবসাইটের জন্য প্রফেশনাল robots.txt এবং RFC 9116 স্ট্যান্ডার্ড security.txt তৈরি করো।",
    render: () => `
      <div class="t-row">
        <div><label class="t-label">Domain</label><input class="t-input" id="rsDom" value="https://foysalraja.github.io"></div>
        <div><label class="t-label">Security Email</label><input class="t-input" id="rsMail" value="foysalraja07@gmail.com"></div>
      </div>
      <div class="t-row">
        <button class="t-btn" id="rsRob">robots.txt</button>
        <button class="t-btn sec" id="rsSec">security.txt</button>
        <button class="t-btn sec" id="rsCopy">Copy</button>
      </div>
      <div class="t-out" id="rsOut"></div>
    `,
    init: () => {
      const out = document.getElementById("rsOut");
      const genRob = () => {
        const d = document.getElementById("rsDom").value.trim();
        out.textContent = `User-agent: *\nDisallow: /admin/\nDisallow: /private/\nAllow: /\n\nSitemap: ${d}/sitemap.xml`;
      };
      const genSec = () => {
        const m = document.getElementById("rsMail").value.trim();
        const d = document.getElementById("rsDom").value.trim();
        out.textContent = `Contact: mailto:${m}\nExpires: 2027-12-31T23:59:59.000Z\nPreferred-Languages: en, bn\nCanonical: ${d}/.well-known/security.txt`;
      };
      document.getElementById("rsRob").onclick = genRob;
      document.getElementById("rsSec").onclick = genSec;
      document.getElementById("rsCopy").onclick = () => copyText(out.textContent);
      genRob();
    }
  },
  // ========= 5. ENCODING & FORENSICS (5) =========
  {
    id: "base64-tool",
    title: "Base64 Encoder / Decoder",
    category: "forensics",
    categoryLabel: "Encoding & Stego",
    badge: "UTF-8",
    badgeClass: "cyan",
    icon: "📦",
    desc: "বাংলা ও ইংরেজি যেকোনো টেক্সট নিরাপদে Base64-এ এনকোড এবং ডিকোড করো।",
    render: () => `
      <textarea class="t-textarea" id="b64In">Foysal Raja Cyber Lab</textarea>
      <div class="t-row">
        <button class="t-btn" id="b64Enc">Encode</button>
        <button class="t-btn sec" id="b64Dec">Decode</button>
        <button class="t-btn sec" id="b64Copy">Copy</button>
      </div>
      <div class="t-out" id="b64Out"></div>
    `,
    init: () => {
      const inp = document.getElementById("b64In");
      const out = document.getElementById("b64Out");
      document.getElementById("b64Enc").onclick = () => {
        const bytes = new TextEncoder().encode(inp.value);
        out.textContent = btoa(String.fromCharCode(...bytes));
      };
      document.getElementById("b64Dec").onclick = () => {
        try {
          const bytes = Uint8Array.from(atob(inp.value.trim()), (c) => c.charCodeAt(0));
          out.textContent = new TextDecoder().decode(bytes);
        } catch { out.textContent = "❌ Invalid Base64 string!"; }
      };
      document.getElementById("b64Copy").onclick = () => copyText(out.textContent);
      document.getElementById("b64Enc").click();
    }
  },
  {
    id: "hex-bin-ascii",
    title: "Text / Hex / Binary Converter",
    category: "forensics",
    categoryLabel: "Encoding & Stego",
    badge: "CONVERTER",
    badgeClass: "",
    icon: "🔢",
    desc: "যেকোনো টেক্সটকে লাইভ Hexadecimal, Binary (0101) এবং ASCII কোডে রূপান্তর করো।",
    render: () => `
      <label class="t-label">Input Text</label>
      <input class="t-input" id="hbIn" value="CYBER">
      <div class="t-out" id="hbOut"></div>
    `,
    init: () => {
      const inp = document.getElementById("hbIn");
      const out = document.getElementById("hbOut");
      const run = () => {
        const bytes = Array.from(new TextEncoder().encode(inp.value));
        const hex = bytes.map((b) => b.toString(16).padStart(2, "0")).join(" ");
        const bin = bytes.map((b) => b.toString(2).padStart(8, "0")).join(" ");
        const dec = bytes.join(" ");
        out.textContent = `HEX:\n${hex}\n\nBINARY:\n${bin}\n\nDECIMAL (UTF-8 Bytes):\n${dec}`;
      };
      inp.oninput = run;
      run();
    }
  },
  {
    id: "url-encoder",
    title: "URL Percent Encoder / Decoder",
    category: "forensics",
    categoryLabel: "Encoding & Stego",
    badge: "WEB",
    badgeClass: "",
    icon: "🔤",
    desc: "স্পেশাল ক্যারেক্টার ও পেলোডকে URL-Safe ফরম্যাটে এনকোড বা ডিকোড করো।",
    render: () => `
      <textarea class="t-textarea" id="ueIn">https://example.com/?q=hello world&tag=<cyber></textarea>
      <div class="t-row">
        <button class="t-btn" id="ueEnc">Encode</button>
        <button class="t-btn sec" id="ueDec">Decode</button>
        <button class="t-btn sec" id="ueCopy">Copy</button>
      </div>
      <div class="t-out" id="ueOut"></div>
    `,
    init: () => {
      const inp = document.getElementById("ueIn");
      const out = document.getElementById("ueOut");
      document.getElementById("ueEnc").onclick = () => (out.textContent = encodeURIComponent(inp.value));
      document.getElementById("ueDec").onclick = () => {
        try { out.textContent = decodeURIComponent(inp.value); }
        catch { out.textContent = "❌ Malformed URL encoding"; }
      };
      document.getElementById("ueCopy").onclick = () => copyText(out.textContent);
      document.getElementById("ueEnc").click();
    }
  },
  {
    id: "json-tool",
    title: "JSON Formatter & Validator",
    category: "forensics",
    categoryLabel: "Encoding & Stego",
    badge: "API TOOL",
    badgeClass: "",
    icon: "🧾",
    desc: "API পেলোড বা JSON ডাটা প্রিটি-ফরম্যাট, মিনিফাই এবং এরর ভ্যালিডেট করো।",
    render: () => `
      <textarea class="t-textarea" id="jsIn">{"dev":"Foysal Raja","tools":30,"active":true}</textarea>
      <div class="t-row">
        <button class="t-btn" id="jsFmt">Beautify</button>
        <button class="t-btn sec" id="jsMin">Minify</button>
        <button class="t-btn sec" id="jsCopy">Copy</button>
      </div>
      <div class="t-out" id="jsOut"></div>
    `,
    init: () => {
      const inp = document.getElementById("jsIn");
      const out = document.getElementById("jsOut");
      const go = (space) => {
        try { out.textContent = JSON.stringify(JSON.parse(inp.value), null, space); }
        catch (e) { out.textContent = "❌ Invalid JSON: " + e.message; }
      };
      document.getElementById("jsFmt").onclick = () => go(2);
      document.getElementById("jsMin").onclick = () => go(0);
      document.getElementById("jsCopy").onclick = () => copyText(out.textContent);
      go(2);
    }
  },
  {
    id: "stego-zw",
    title: "Invisible Text Steganography",
    category: "forensics",
    categoryLabel: "Encoding & Stego",
    badge: "STEGO",
    badgeClass: "green",
    icon: "🕵️",
    desc: "সাধারণ লেখার ভেতর Zero-Width ইউনিকোড দিয়ে অদৃশ্য গোপন মেসেজ লুকিয়ে রাখো ও উদ্ধার করো।",
    render: () => `
      <label class="t-label">Normal Cover Text</label>
      <input class="t-input" id="stCover" value="Hello friend, how are you?">
      <label class="t-label">Hidden Secret Message</label>
      <input class="t-input" id="stSecret" value="Meet at 10PM">
      <div class="t-row">
        <button class="t-btn" id="stHide">Hide Secret</button>
        <button class="t-btn sec" id="stCopy">Copy Stego Text</button>
      </div>
      <label class="t-label">Paste Stego Text to Reveal Secret</label>
      <div class="t-row">
        <input class="t-input" id="stDecodeIn" placeholder="Paste text containing hidden data...">
        <button class="t-btn sec" id="stReveal" style="flex:0;">Reveal</button>
      </div>
      <div class="t-out" id="stOut">Click 'Hide Secret' to embed invisible text.</div>
    `,
    init: () => {
      const out = document.getElementById("stOut");
      let lastStego = "";
      document.getElementById("stHide").onclick = () => {
        const cover = document.getElementById("stCover").value || "Hello";
        const secret = document.getElementById("stSecret").value;
        const bin = Array.from(new TextEncoder().encode(secret)).map((b) => b.toString(2).padStart(8, "0")).join("");
        const zw = "\u200D" + bin.replace(/0/g, "\u200B").replace(/1/g, "\u200C") + "\u200D";
        lastStego = cover.slice(0, 1) + zw + cover.slice(1);
        document.getElementById("stDecodeIn").value = lastStego;
        out.textContent = `✅ Secret hidden invisibly inside:\n"${lastStego}"\n(Looks normal, but carries ${bin.length} hidden bits!)`;
      };
      document.getElementById("stReveal").onclick = () => {
        const s = document.getElementById("stDecodeIn").value;
        const m = s.match(/\u200D([\u200B\u200C]+)\u200D/);
        if (!m) { out.textContent = "❌ No hidden zero-width message found."; return; }
        const bits = m[1].replace(/\u200B/g, "0").replace(/\u200C/g, "1");
        const bytes = [];
        for (let i = 0; i < bits.length; i += 8) bytes.push(parseInt(bits.slice(i, i + 8), 2));
        out.textContent = "🔓 Revealed Hidden Secret:\n" + new TextDecoder().decode(new Uint8Array(bytes));
      };
      document.getElementById("stCopy").onclick = () => copyText(lastStego);
    }
  },
  // ========= 6. NETWORK & OSINT (4) =========
  {
    id: "subnet-calc",
    title: "IPv4 Subnet & CIDR Calculator",
    category: "network",
    categoryLabel: "Network & OSINT",
    badge: "NETWORK",
    badgeClass: "cyan",
    icon: "🌐",
    desc: "যেকোনো IP/CIDR-এর Subnet Mask, Network ID, Broadcast ও Usable Host রেঞ্জ হিসাব করো।",
    render: () => `
      <div class="t-row">
        <div><label class="t-label">IPv4 Address</label><input class="t-input" id="snIp" value="192.168.1.10"></div>
        <div><label class="t-label">CIDR (/1 - /32)</label><input class="t-input" id="snCidr" type="number" min="1" max="32" value="24"></div>
      </div>
      <div class="kv-grid" id="snOut"></div>
    `,
    init: () => {
      const ipEl = document.getElementById("snIp");
      const ciEl = document.getElementById("snCidr");
      const out = document.getElementById("snOut");
      const toIp = (n) => [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join(".");
      const calc = () => {
        const p = ipEl.value.trim().split(".").map(Number);
        const cidr = Math.max(1, Math.min(32, +ciEl.value || 24));
        if (p.length !== 4 || p.some((x) => isNaN(x) || x < 0 || x > 255)) {
          out.innerHTML = `<div class="kv-card"><strong>❌ Invalid IPv4</strong></div>`;
          return;
        }
        const ipInt = ((p[0] << 24) | (p[1] << 16) | (p[2] << 8) | p[3]) >>> 0;
        const mask = cidr === 0 ? 0 : (0xffffffff << (32 - cidr)) >>> 0;
        const net = (ipInt & mask) >>> 0;
        const bcast = (net | (~mask >>> 0)) >>> 0;
        const hosts = cidr >= 31 ? (cidr === 32 ? 1 : 2) : Math.pow(2, 32 - cidr) - 2;
        out.innerHTML = `
          <div class="kv-card"><small>Subnet Mask</small><strong>${toIp(mask)}</strong></div>
          <div class="kv-card"><small>Network ID</small><strong>${toIp(net)}/${cidr}</strong></div>
          <div class="kv-card"><small>Broadcast</small><strong>${toIp(bcast)}</strong></div>
          <div class="kv-card"><small>Usable Hosts</small><strong>${hosts.toLocaleString()}</strong></div>
          <div class="kv-card"><small>First Host</small><strong>${cidr >= 31 ? toIp(net) : toIp(net + 1)}</strong></div>
          <div class="kv-card"><small>Last Host</small><strong>${cidr >= 31 ? toIp(bcast) : toIp(bcast - 1)}</strong></div>
        `;
      };
      ipEl.oninput = calc; ciEl.oninput = calc;
      calc();
    }
  },
  {
    id: "mac-tool",
    title: "MAC Address Gen & Validator",
    category: "network",
    categoryLabel: "Network & OSINT",
    badge: "HARDWARE",
    badgeClass: "",
    icon: "🔌",
    desc: "র‍্যান্ডম ভ্যালিড MAC অ্যাড্রেস তৈরি করো এবং যেকোনো MAC অ্যাড্রেসের ফরম্যাট যাচাই করো।",
    render: () => `
      <div class="t-row">
        <button class="t-btn" id="macGen">Generate Random MAC</button>
        <button class="t-btn sec" id="macCopy">Copy</button>
      </div>
      <label class="t-label">Validate MAC Address</label>
      <input class="t-input" id="macIn" placeholder="XX:XX:XX:XX:XX:XX">
      <div class="t-out" id="macOut"></div>
    `,
    init: () => {
      const inp = document.getElementById("macIn");
      const out = document.getElementById("macOut");
      const check = () => {
        const v = inp.value.trim();
        const ok = /^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$/.test(v);
        out.textContent = ok ? `✅ Valid MAC Address: ${v.toUpperCase()}` : "❌ Invalid MAC format (use XX:XX:XX:XX:XX:XX)";
      };
      const gen = () => {
        const b = crypto.getRandomValues(new Uint8Array(6));
        b[0] = (b[0] & 0xfe) | 0x02;
        inp.value = Array.from(b, (x) => x.toString(16).padStart(2, "0").toUpperCase()).join(":");
        check();
      };
      document.getElementById("macGen").onclick = gen;
      document.getElementById("macCopy").onclick = () => copyText(inp.value);
      inp.oninput = check;
      gen();
    }
  },
  {
    id: "dork-builder",
    title: "Google OSINT Dork Builder",
    category: "network",
    categoryLabel: "Network & OSINT",
    badge: "OSINT",
    badgeClass: "green",
    icon: "🦉",
    desc: "পাবলিক ওপেন-সোর্স রিসার্চ ও নিজের ডোমেইন অডিটের জন্য অ্যাডভান্সড Google Dork কুয়েরি বানাও।",
    render: () => `
      <div class="t-row">
        <div><label class="t-label">site:</label><input class="t-input" id="dkSite" placeholder="example.com"></div>
        <div><label class="t-label">filetype:</label><input class="t-input" id="dkFile" placeholder="pdf / txt / xml"></div>
      </div>
      <div class="t-row">
        <div><label class="t-label">intitle:</label><input class="t-input" id="dkTitle" placeholder="index of / login"></div>
        <div><label class="t-label">inurl:</label><input class="t-input" id="dkUrl" placeholder="admin / docs"></div>
      </div>
      <div class="t-out" id="dkOut"></div>
      <div class="t-row">
        <button class="t-btn" id="dkCopy">Copy Query</button>
        <a class="t-btn sec" id="dkOpen" href="#" target="_blank" rel="noopener" style="text-align:center;">Open in Google ↗</a>
      </div>
    `,
    init: () => {
      const ids = ["dkSite", "dkFile", "dkTitle", "dkUrl"];
      const out = document.getElementById("dkOut");
      const link = document.getElementById("dkOpen");
      const build = () => {
        const parts = [];
        const s = document.getElementById("dkSite").value.trim();
        const f = document.getElementById("dkFile").value.trim();
        const t = document.getElementById("dkTitle").value.trim();
        const u = document.getElementById("dkUrl").value.trim();
        if (s) parts.push(`site:${s}`);
        if (f) parts.push(`filetype:${f}`);
        if (t) parts.push(`intitle:"${t}"`);
        if (u) parts.push(`inurl:${u}`);
        const q = parts.join(" ") || 'site:github.com "security.txt"';
        out.textContent = q;
        link.href = "https://www.google.com/search?q=" + encodeURIComponent(q);
      };
      ids.forEach((id) => (document.getElementById(id).oninput = build));
      document.getElementById("dkCopy").onclick = () => copyText(out.textContent);
      build();
    }
  },
  {
    id: "browser-recon",
    title: "Browser Fingerprint Recon",
    category: "network",
    categoryLabel: "Network & OSINT",
    badge: "PRIVACY",
    badgeClass: "cyan",
    icon: "🧬",
    desc: "যেকোনো ওয়েবসাইট তোমার ডিভাইস ও ব্রাউজার থেকে কী কী ডাটা দেখতে পায় তা এক নজরে চেক করো।",
    render: () => `<div class="kv-grid" id="brOut"></div>`,
    init: () => {
      const out = document.getElementById("brOut");
      let gpu = "Unavailable";
      try {
        const gl = document.createElement("canvas").getContext("webgl");
        const dbg = gl?.getExtension("WEBGL_debug_renderer_info");
        if (dbg) gpu = gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL);
      } catch {}
      const data = [
        ["Platform / OS", navigator.platform || "Unknown"],
        ["Screen Res", `${screen.width} × ${screen.height} (${window.devicePixelRatio}x)`],
        ["CPU Threads", navigator.hardwareConcurrency || "Hidden"],
        ["Device RAM", navigator.deviceMemory ? navigator.deviceMemory + " GB" : "Hidden"],
        ["Language", navigator.language],
        ["Timezone", Intl.DateTimeFormat().resolvedOptions().timeZone],
        ["Cookies Enabled", navigator.cookieEnabled ? "Yes" : "No"],
        ["WebGL GPU", gpu],
        ["User-Agent", navigator.userAgent]
      ];
      out.innerHTML = data.map(([k, v]) => `<div class="kv-card"><small>${k}</small><strong>${escHTML(v)}</strong></div>`).join("");
    }
  }
];

/* =========================================
   HUB RENDERER, SEARCH, FILTER & MODAL
   ========================================= */
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("toolsGrid");
  const searchIn = document.getElementById("toolSearch");
  const filterBtns = document.querySelectorAll(".t-filter-btn");
  const countEl = document.getElementById("toolsCount");

  const modal = document.getElementById("toolModal");
  const modalBody = document.getElementById("modalBody");
  const modalTitle = document.getElementById("modalTitle");
  const modalIcon = document.getElementById("modalIcon");
  const modalCat = document.getElementById("modalCat");
  const closeBtn = document.getElementById("closeToolModal");

  if (!grid) return;

  let activeCat = "all";
  let query = "";

  function renderGrid() {
    const list = TOOLS_DB.filter((t) => {
      const okCat = activeCat === "all" || t.category === activeCat;
      const okQ = !query || t.title.toLowerCase().includes(query) || t.desc.toLowerCase().includes(query) || t.categoryLabel.toLowerCase().includes(query);
      return okCat && okQ;
    });

    countEl.textContent = `Showing ${list.length} of ${TOOLS_DB.length} Cyber Tools`;

    if (!list.length) {
      grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:40px; color:#94a3b8;">কোনো টুল পাওয়া যায়নি! অন্য নাম দিয়ে সার্চ করো।</div>`;
      return;
    }

    grid.innerHTML = list.map((t) => `
      <article class="cyber-card" data-id="${t.id}">
        <div class="cyber-card-top">
          <div class="cyber-card-icon">${t.icon}</div>
          <span class="cyber-badge ${t.badgeClass}">${t.badge}</span>
        </div>
        <span class="cyber-card-cat">${t.categoryLabel}</span>
        <h3>${t.title}</h3>
        <p>${t.desc}</p>
        <button class="launch-tool-btn">⚡ Launch Tool</button>
      </article>
    `).join("");

    grid.querySelectorAll(".cyber-card").forEach((card) => {
      card.addEventListener("click", () => openTool(card.dataset.id));
    });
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
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && modal.classList.contains("open")) closeModal(); });

  filterBtns.forEach((btn) => {
    btn.onclick = () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCat = btn.dataset.cat;
      renderGrid();
    };
  });

  searchIn.oninput = (e) => {
    query = e.target.value.trim().toLowerCase();
    renderGrid();
  };

  renderGrid();
});

