/*
  ALEX VISUALS — CONTENT SETTINGS
  Replace the empty URLs below with your own media links.

  Video hosting:
  - For YouTube, use a video ID in youtubeId (not the full URL).
  - For direct MP4 files, use videoUrl (ideally hosted on Vimeo/Bunny/your storage).
  - For hover previews, add a short, muted MP4 URL in previewUrl.
  - For thumbnails, add an image URL in imageUrl.
*/
const SHOWREEL_URL = ""; // Direct MP4 URL for the full-screen homepage showreel.

const PROJECTS = [
  {
    title: "Event Film 01",
    category: "events",
    year: "2026",
    imageUrl: "https://i.ytimg.com/vi/hhIt9X-K6to/hqdefault.jpg",
    previewUrl: "",
    videoUrl: "",
    youtubeId: "hhIt9X-K6to",
    format: "landscape"
  },
  {
    title: "Event Film 02",
    category: "events",
    year: "2026",
    imageUrl: "https://i.ytimg.com/vi/bGIqk--bDk4/hqdefault.jpg",
    previewUrl: "",
    videoUrl: "",
    youtubeId: "bGIqk--bDk4",
    format: "vertical"
  },
  {
    title: "Event Film 03",
    category: "events",
    year: "2026",
    imageUrl: "",
    previewUrl: "",
    videoUrl: "",
    youtubeId: "",
    externalUrl: "https://www.instagram.com/share/HgTF5vWdb",
    format: "vertical"
  },
  {
    title: "Event Film 04",
    category: "events",
    year: "2026",
    imageUrl: "https://i.ytimg.com/vi/M7269ML3ieg/hqdefault.jpg",
    previewUrl: "",
    videoUrl: "",
    youtubeId: "M7269ML3ieg",
    format: "landscape"
  }
];

const copy = {
  ro: {
    navWork:"PORTOFOLIU",navAbout:"DESPRE",navContact:"CONTACT",navCta:"HAI SĂ VORBIM",
    heroTop:"INDEPENDENT FILMMAKER · ROMÂNIA",heroEyebrow:"MOMENTE REALE. FILMATE CU INTENȚIE.",
    heroTitle:"Povești care<br><em>rămân cu tine.</em>",heroDesc:"Filme cinematice pentru evenimente și nunți.<br>Cadre sincere. Emoție autentică.",heroSound:"SHOWREEL · SOUND OFF",
    introKicker:"01 / ABORDARE",introTitle:"Nu doar documentez<br>ce se întâmplă. <em>Spun povestea.</em>",
    introText:"Alex Visuals creează filme vizuale pentru momente care merită retrăite. De la energia unui eveniment până la emoția unei zile de nuntă, fiecare proiect este construit în jurul oamenilor și al atmosferei.",
    introLink:"LUCREAZĂ CU MINE",workKicker:"02 / SELECȚIE",workTitle:"Proiecte <em>alese.</em>",workNote:"O selecție de povești filmate.<br>Mai multe proiecte în curând.",
    filterAll:"TOATE",filterEvents:"EVENIMENTE",filterWeddings:"NUNȚI",statementKicker:"FIECARE CADRU ARE UN ROL.",
    statementTitle:"Atmosferă.<br><em>Ritm. Emoție.</em>",statementText:"Filme create să te ducă înapoi în moment.",
    contactKicker:"03 / CONTACT",contactTitle:"Ai o poveste<br>de <em>filmat?</em>",contactText:"Spune-mi despre evenimentul tău și hai să vedem cum îl putem transforma într-un film.",backTop:"ÎNAPOI SUS ↑",
    empty:"Adaugă proiectele tale în script.js pentru a le afișa aici.",projectLabel:"VEZI FILMUL ↗"
  },
  en: {
    navWork:"PORTFOLIO",navAbout:"ABOUT",navContact:"CONTACT",navCta:"LET'S TALK",
    heroTop:"INDEPENDENT FILMMAKER · ROMANIA",heroEyebrow:"REAL MOMENTS. INTENTIONALLY FILMED.",
    heroTitle:"Stories that<br><em>stay with you.</em>",heroDesc:"Cinematic films for events and weddings.<br>Honest frames. Real emotion.",heroSound:"SHOWREEL · SOUND OFF",
    introKicker:"01 / APPROACH",introTitle:"I don't just document<br>what happens. <em>I tell the story.</em>",
    introText:"Alex Visuals creates visual films for moments worth reliving. From the energy of an event to the emotion of a wedding day, every project is shaped around people and atmosphere.",
    introLink:"WORK WITH ME",workKicker:"02 / SELECTED WORK",workTitle:"Selected <em>stories.</em>",workNote:"A selection of filmed stories.<br>More projects coming soon.",
    filterAll:"ALL",filterEvents:"EVENTS",filterWeddings:"WEDDINGS",statementKicker:"EVERY FRAME HAS A PURPOSE.",
    statementTitle:"Atmosphere.<br><em>Rhythm. Emotion.</em>",statementText:"Films made to take you back to the moment.",
    contactKicker:"03 / CONTACT",contactTitle:"Have a story<br>to <em>tell?</em>",contactText:"Tell me about your event and let's see how we can turn it into a film.",backTop:"BACK TO TOP ↑",
    empty:"Add your projects in script.js to display them here.",projectLabel:"WATCH FILM ↗"
  }
};

let language = "ro";
const grid = document.getElementById("projectGrid");
const modal = document.getElementById("videoModal");
const modalFrame = document.getElementById("modalFrame");

function renderProjects(filter = "all") {
  const visible = PROJECTS.filter(p => filter === "all" || p.category === filter);
  grid.innerHTML = "";
  if (!visible.length) {
    grid.innerHTML = `<div class="project-empty">${copy[language].empty}</div>`;
    return;
  }
  visible.forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card reveal";
    const media = document.createElement("div");
    media.className = `project-media ${project.format || "landscape"}`;
    if (project.imageUrl) {
      const img = document.createElement("img");
      img.src = project.imageUrl; img.alt = project.title; img.loading = "lazy";
      media.appendChild(img);
    }
    if (project.previewUrl) {
      const preview = document.createElement("video");
      preview.src = project.previewUrl; preview.muted = true; preview.loop = true;
      preview.playsInline = true; preview.preload = "none"; preview.className = "hover-preview";
      media.appendChild(preview);
      card.addEventListener("mouseenter", () => preview.play().catch(()=>{}));
      card.addEventListener("mouseleave", () => { preview.pause(); preview.currentTime = 0; });
    }
    const play = document.createElement("span"); play.className = "play-mark"; play.textContent = "▶";
    media.appendChild(play);
    const info = document.createElement("div"); info.className = "project-info";
    const title = document.createElement("h3"); title.textContent = project.title;
    const meta = document.createElement("span"); meta.textContent = `${project.category.toUpperCase()} · ${project.year}`;
    info.append(title, meta); card.append(media, info);
    card.addEventListener("click", () => openProject(project));
    grid.appendChild(card);
  });
  observeReveals();
}

function openProject(project) {
  if (project.externalUrl) {
    window.open(project.externalUrl, "_blank", "noopener,noreferrer");
    return;
  }
  if (project.youtubeId) {
    modalFrame.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(project.youtubeId)}?autoplay=1&rel=0" title="${project.title}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
  } else if (project.videoUrl) {
    const video = document.createElement("video");
    video.src = project.videoUrl; video.controls = true; video.autoplay = true; video.playsInline = true;
    modalFrame.replaceChildren(video);
  } else {
    return;
  }
  modal.classList.add("open"); modal.setAttribute("aria-hidden","false"); document.body.style.overflow = "hidden";
}
function closeModal() {
  modal.classList.remove("open"); modal.setAttribute("aria-hidden","true"); modalFrame.innerHTML = ""; document.body.style.overflow = "";
}
document.getElementById("modalClose").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
    button.classList.add("active"); renderProjects(button.dataset.filter);
  });
});

function setLanguage(next) {
  language = next;
  document.documentElement.lang = next;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (copy[next][key]) el.innerHTML = copy[next][key];
  });
  document.getElementById("langSwitch").textContent = next === "ro" ? "EN" : "RO";
  const active = document.querySelector(".filter.active");
  renderProjects(active ? active.dataset.filter : "all");
}
document.getElementById("langSwitch").addEventListener("click", () => setLanguage(language === "ro" ? "en" : "ro"));

const menuToggle = document.getElementById("menuToggle");
menuToggle.addEventListener("click", () => {
  const nav = document.querySelector(".main-nav");
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
document.querySelectorAll(".main-nav a").forEach(a => a.addEventListener("click", () => {
  document.querySelector(".main-nav").classList.remove("open");
  menuToggle.setAttribute("aria-expanded","false");
}));

if (SHOWREEL_URL) {
  const heroVideo = document.getElementById("heroVideo");
  const source = document.createElement("source"); source.src = SHOWREEL_URL; source.type = "video/mp4";
  heroVideo.appendChild(source); heroVideo.load();
}
document.getElementById("year").textContent = new Date().getFullYear();

let revealObserver;
function observeReveals() {
  if (!("IntersectionObserver" in window)) {
    document.querySelectorAll(".reveal").forEach(el => el.classList.add("visible"));
    return;
  }
  if (revealObserver) revealObserver.disconnect();
  revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add("visible"); revealObserver.unobserve(entry.target); }
  }), {threshold:.12});
  document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));
}
observeReveals();
renderProjects();
