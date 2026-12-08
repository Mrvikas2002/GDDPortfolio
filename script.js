/* =========================================================
   EDIT THIS BLOCK — everything on the page comes from here
   ========================================================= */
const SITE = {
  name: "Vikas Srinivasan",
  headline: "3D game artist & game developer.",
  subline: "Passionate about immersive 3D environments, assets and interactive experiences built in Unreal Engine and Unity.",
  location: "Chennai, India",
  email: "mrvikas2005@gmail.com",
  social: [
    { label: "ArtStation", url: "https://www.artstation.com/vikas-srinivasan" }
    /* add more: { label: "itch.io", url: "https://..." }, { label: "GitHub", url: "https://..." } */
  ],
  about: [
    "Game artist passionate about creating immersive 3D environments, assets and interactive experiences using Unreal Engine and Unity.",
    "Skilled in real-time rendering, lighting, materials, animation and game design, with a strong interest in developing visually engaging and high-quality game experiences."
  ],
  skills: {
    "Focus": ["Game design", "Game development", "3D modeling"],
    "Engines": ["Unreal Engine", "Unity"],
    "3D & texturing": ["Blender", "Substance 3D Painter"],
    "Layout & video": ["InDesign", "Premiere Pro", "DaVinci Resolve"]
  },
  /* ADD PROJECTS HERE. Copy one block, change the text.
     image: path or URL to a screenshot (leave "" to show a colour tile)
     color: card accent — any hex value
     links: play / code / video / devlog — anything you like */
  projects: [
    {
      title: "Katana — Game-Ready Hard Surface Model",
      role: "3D artist",
      engine: "Blender",
      type: "Game asset",
      blurb: "A game-ready hard surface katana modeled in Blender, with a weathered finish and Japanese lettering.",
      tags: ["Blender", "Hard surface", "Game-ready"],
      image: "images/katana.jpg",
      color: "#4cc9f0",
      links: [{ label: "ArtStation", url: "https://www.artstation.com/artwork/vz9BnD" }]
    },
    {
      title: "Post-Apocalypse Scene",
      role: "Environment artist",
      engine: "Unreal Engine 5",
      type: "Environment",
      blurb: "A moody post-apocalyptic scene built in Unreal Engine 5: fog, wet ground, wrecked cars and overgrown streets.",
      tags: ["UE5", "Environment", "Post-apocalyptic"],
      image: "images/post-apocalypse.jpg",
      color: "#a9a3d6",
      links: [{ label: "ArtStation", url: "https://www.artstation.com/artwork/kwGNWK" }]
    },
    {
      title: "Genshin-Inspired Environment",
      role: "Environment artist",
      engine: "Unreal Engine 5",
      type: "Environment",
      blurb: "A stylized Village scene inspired by Genshin Impact, created in Unreal Engine 5.",
      tags: ["UE5", "Environment", "Stylized"],
      image: "images/genshin-inspired.jpg",
      color: "#ffd23f",
      links: [{ label: "ArtStation", url: "https://www.artstation.com/artwork/416VZ1" }]
    }

    /* TEMPLATE FOR NEW PROJECTS — copy this block, add a comma after the block above, and fill it in:
    ,{
      title: "Project name",
      year: 2026,                      // optional, delete the line to hide it
      role: "Your role",
      engine: "Unity",                 // used for the filter buttons
      type: "Game jam",                // used for the filter buttons
      blurb: "One or two sentences about the project.",
      tags: ["Tag one", "Tag two"],
      image: "images/your-screenshot.jpg",
      color: "#ff5c8a",
      links: [{ label: "Play", url: "https://..." }]
    }
    */
  ]
};

/* ---------- Page rendering ---------- */
const $ = id => document.getElementById(id);
document.title = SITE.name + " — Game Designer & Developer";
$("navName").textContent = SITE.name.toUpperCase();
$("footName").textContent = SITE.name + (SITE.location ? " · " + SITE.location : "");
$("yr").textContent = new Date().getFullYear();
$("headline").textContent = SITE.headline;
$("subline").textContent = SITE.subline;
$("emailLink").textContent = SITE.email;
$("emailLink").href = "mailto:" + SITE.email;
SITE.social.forEach(s => {
  const a = document.createElement("a");
  a.href = s.url; a.textContent = s.label; a.target = "_blank"; a.rel = "noopener";
  $("social").appendChild(a);
});
SITE.about.forEach(t => { const p = document.createElement("p"); p.textContent = t; $("aboutText").appendChild(p); });
Object.entries(SITE.skills).forEach(([group, items]) => {
  const d = document.createElement("div");
  d.innerHTML = "<h3></h3><ul></ul>";
  d.querySelector("h3").textContent = group;
  items.forEach(i => { const li = document.createElement("li"); li.textContent = i; d.querySelector("ul").appendChild(li); });
  $("skillCols").appendChild(d);
});

/* Projects + filters (filters are built from your tags, engines and types) */
let active = "All";
function renderFilters() {
  const set = new Set(["All"]);
  SITE.projects.forEach(p => { set.add(p.engine); set.add(p.type); });
  $("filters").innerHTML = "";
  set.forEach(f => {
    const b = document.createElement("button");
    b.className = "chip"; b.textContent = f; b.setAttribute("aria-pressed", f === active);
    b.onclick = () => { active = f; renderFilters(); renderProjects(); };
    $("filters").appendChild(b);
  });
}
function renderProjects() {
  const list = SITE.projects.filter(p => active === "All" || p.engine === active || p.type === active);
  $("grid").innerHTML = "";
  if (!list.length) { $("grid").innerHTML = '<p class="empty">No projects here yet.</p>'; return; }
  list.forEach(p => {
    const c = document.createElement("article");
    c.className = "card"; c.style.setProperty("--c", p.color || "#ff5c8a");
    const cover = document.createElement("div"); cover.className = "cover";
    if (p.image) { const im = document.createElement("img"); im.src = p.image; im.alt = p.title + " screenshot"; cover.appendChild(im); }
    else cover.textContent = p.title.slice(0, 2).toUpperCase();
    const body = document.createElement("div"); body.className = "body";
    body.innerHTML = '<h3></h3><div class="meta"></div><p></p><div class="tags"></div><div class="btns"></div>';
    body.querySelector("h3").textContent = p.title;
    body.querySelector(".meta").textContent = [p.year, p.role, p.engine].filter(Boolean).join(" · ");
    body.querySelector("p").textContent = p.blurb;
    (p.tags || []).forEach(t => { const s = document.createElement("span"); s.textContent = t; body.querySelector(".tags").appendChild(s); });
    (p.links || []).forEach(l => { const a = document.createElement("a"); a.href = l.url; a.textContent = l.label; a.target = "_blank"; a.rel = "noopener"; body.querySelector(".btns").appendChild(a); });
    c.append(cover, body); $("grid").appendChild(c);
  });
}
renderFilters(); renderProjects();

/* ---------- Mini game: collect the coins ---------- */
(() => {
  const cv = $("game"), g = cv.getContext("2d"), W = cv.width, H = cv.height, GROUND = H - 28;
  const pl = { x: 30, y: GROUND - 16, w: 16, h: 16, vx: 0, vy: 0, on: true };
  const plats = [{ x: 110, y: GROUND - 40, w: 70 }, { x: 230, y: GROUND - 74, w: 70 }, { x: 350, y: GROUND - 44, w: 80 }];
  let coins = [
    { x: 135, y: GROUND - 62 }, { x: 255, y: GROUND - 96 }, { x: 380, y: GROUND - 66 },
    { x: 70, y: GROUND - 20 }, { x: 440, y: GROUND - 20 }
  ].map(c => ({ ...c, got: false }));
  const keys = {}; let score = 0, won = false;
  $("total").textContent = coins.length;
  const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;

  addEventListener("keydown", e => {
    if (["ArrowLeft", "ArrowRight", "ArrowUp", " "].includes(e.key) && document.activeElement === document.body) e.preventDefault();
    keys[e.key.toLowerCase()] = true;
  });
  addEventListener("keyup", e => keys[e.key.toLowerCase()] = false);
  const hold = (id, k) => {
    const b = $(id);
    ["pointerdown"].forEach(ev => b.addEventListener(ev, e => { e.preventDefault(); keys[k] = true; }));
    ["pointerup", "pointerleave", "pointercancel"].forEach(ev => b.addEventListener(ev, () => keys[k] = false));
  };
  hold("bL", "arrowleft"); hold("bR", "arrowright"); hold("bJ", " ");

  function reset() { coins.forEach(c => c.got = false); score = 0; won = false; $("score").textContent = 0; $("msg").textContent = ""; pl.x = 30; pl.y = GROUND - 16; }

  function step() {
    const L = keys["arrowleft"] || keys["a"], R = keys["arrowright"] || keys["d"], J = keys[" "] || keys["arrowup"] || keys["w"];
    pl.vx = (R ? 2.4 : 0) - (L ? 2.4 : 0);
    if (J && pl.on) { pl.vy = -6.6; pl.on = false; }
    pl.vy += 0.38; pl.x += pl.vx; pl.y += pl.vy;
    pl.x = Math.max(0, Math.min(W - pl.w, pl.x));
    pl.on = false;
    if (pl.y + pl.h >= GROUND) { pl.y = GROUND - pl.h; pl.vy = 0; pl.on = true; }
    plats.forEach(p => {
      if (pl.vy >= 0 && pl.x + pl.w > p.x && pl.x < p.x + p.w && pl.y + pl.h >= p.y && pl.y + pl.h - pl.vy <= p.y + 2) {
        pl.y = p.y - pl.h; pl.vy = 0; pl.on = true;
      }
    });
    coins.forEach(c => {
      if (!c.got && Math.abs(pl.x + 8 - c.x) < 12 && Math.abs(pl.y + 8 - c.y) < 14) {
        c.got = true; score++; $("score").textContent = score;
        if (score === coins.length) { won = true; $("msg").textContent = "LEVEL CLEAR — scroll down!"; setTimeout(reset, 4000); }
      }
    });
  }

  function draw(t) {
    g.fillStyle = "#262259"; g.fillRect(0, 0, W, H);
    g.fillStyle = "#322d73";
    for (let i = 0; i < 6; i++) g.fillRect(i * 90 + 10, 30 + (i % 3) * 14, 30, 6);
    g.fillStyle = "#4cc9f0"; g.fillRect(0, GROUND, W, H - GROUND);
    g.fillStyle = "#1b1840"; for (let x = 0; x < W; x += 16) g.fillRect(x, GROUND + 8, 8, 4);
    g.fillStyle = "#ff5c8a"; plats.forEach(p => g.fillRect(p.x, p.y, p.w, 8));
    coins.forEach(c => {
      if (c.got) return;
      const bob = reduce ? 0 : Math.sin(t / 220 + c.x) * 2;
      g.fillStyle = "#ffd23f"; g.fillRect(c.x - 5, c.y - 5 + bob, 10, 10);
      g.fillStyle = "#fff3b0"; g.fillRect(c.x - 3, c.y - 3 + bob, 3, 3);
    });
    g.fillStyle = won ? "#ffd23f" : "#ede9ff"; g.fillRect(pl.x, pl.y, pl.w, pl.h);
    g.fillStyle = "#1b1840"; g.fillRect(pl.x + (pl.vx < 0 ? 3 : 9), pl.y + 4, 3, 4);
  }

  let last = performance.now(), acc = 0;
  (function loop(t) {
    acc += t - last; last = t;
    while (acc > 16.7) { step(); acc -= 16.7; }
    draw(t); requestAnimationFrame(loop);
  })(last);
})();
