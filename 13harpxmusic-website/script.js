const genres = [
  ["Hip-Hop", "Hard drums, soul samples, expensive low end.", "linear-gradient(145deg, rgba(0,191,255,.42), rgba(123,47,247,.24))"],
  ["Trap", "808 pressure, dark melodies, switch-up energy.", "linear-gradient(145deg, rgba(123,47,247,.5), rgba(255,46,99,.2))"],
  ["Drill", "Sliding bass, icy keys, aggressive movement.", "linear-gradient(145deg, rgba(0,191,255,.28), rgba(255,46,99,.32))"],
  ["R&B", "Warm chords, intimate vocals, glossy space.", "linear-gradient(145deg, rgba(255,46,99,.28), rgba(123,47,247,.34))"],
  ["Pop", "Clean hooks, lift, structure, replay value.", "linear-gradient(145deg, rgba(255,255,255,.18), rgba(0,191,255,.32))"],
  ["EDM", "Festival dynamics, drops, synth architecture.", "linear-gradient(145deg, rgba(0,191,255,.48), rgba(123,47,247,.42))"],
  ["Afrobeat", "Percussive bounce, rhythm, melodic air.", "linear-gradient(145deg, rgba(255,46,99,.36), rgba(0,191,255,.24))"],
  ["Punjabi", "Dhol energy, modern bass, global polish.", "linear-gradient(145deg, rgba(123,47,247,.36), rgba(255,46,99,.34))"],
  ["Lo-fi", "Dusty texture, soft swing, late-night calm.", "linear-gradient(145deg, rgba(255,255,255,.13), rgba(123,47,247,.22))"],
  ["House", "Four-on-floor groove, movement, club shine.", "linear-gradient(145deg, rgba(0,191,255,.38), rgba(255,46,99,.22))"],
  ["Cinematic", "Emotion, scale, tension, visual storytelling.", "linear-gradient(145deg, rgba(123,47,247,.5), rgba(0,0,0,.22))"],
  ["Rock", "Grit, guitars, live impact, modern weight.", "linear-gradient(145deg, rgba(255,46,99,.4), rgba(255,255,255,.12))"],
  ["Experimental", "Texture, risk, distortion, future language.", "linear-gradient(145deg, rgba(0,191,255,.25), rgba(255,46,99,.36), rgba(123,47,247,.36))"]
];

const soundCloudTracks = [
  {
    title: "Elevate Beat",
    mood: "Official SoundCloud track from 13HARPXMUSIC",
    url: "https://soundcloud.com/13harpxmusic/elevate-beat",
    cover: "assets/cover-elevate-beat.png"
  },
  {
    title: "Concrete Script Instrumental",
    mood: "Published instrumental from 13HARPXMUSIC",
    url: "https://soundcloud.com/13harpxmusic/concrete-script-instrumental",
    cover: "assets/cover-concrete-script.png"
  }
];

const galleryItems = [
  { type: "image", src: "assets/logo-13harpxmusic.png", alt: "13HARPXMUSIC original trademark logo", size: "" },
  { type: "image", src: "assets/gallery-daw-station.jpg", alt: "Music production workstation with DAW session", size: "wide" },
  { type: "image", src: "assets/gallery-keys-guitar.jpg", alt: "Neon-lit keyboard and guitar closeup", size: "tall" },
  { type: "stat", label: "DAW", value: "96 Tracks", tone: "" },
  { type: "image", src: "assets/gallery-mixing-console.jpg", alt: "Studio mixing console with glowing controls", size: "wide" },
  { type: "image", src: "assets/gallery-vocal-mic.jpg", alt: "Studio vocal microphone and pop filter", size: "tall" },
  { type: "image", src: "assets/gallery-guitar.jpg", alt: "Acoustic guitar performance closeup", size: "" },
  { type: "stat", label: "Master", value: "-9 LUFS", tone: "red" },
  { type: "image", src: "assets/cover-elevate-beat.png", alt: "Elevate Beat official cover art", size: "" },
  { type: "image", src: "assets/cover-concrete-script.png", alt: "Concrete Script official cover art", size: "" }
];

const genreGrid = document.querySelector("#genreGrid");
genres.forEach(([name, description, gradient], index) => {
  const card = document.createElement("article");
  card.className = "genre-card";
  card.style.setProperty("--card-gradient", gradient);
  const bars = Array.from({ length: 14 }, (_, i) => {
    const h = 20 + ((i * 17 + index * 9) % 72);
    return `<span style="--h:${h}; animation-delay:${i * 0.045}s"></span>`;
  }).join("");
  card.innerHTML = `<h3>${name}</h3><p>${description}</p><div class="genre-wave">${bars}</div>`;
  genreGrid.appendChild(card);
});

const soundcloudPlayer = document.querySelector("#soundcloudPlayer");
const soundcloudList = document.querySelector("#soundcloudList");
const trackCardsRoot = document.querySelector("#trackCards");

function soundCloudEmbedUrl(trackUrl) {
  const encodedUrl = encodeURIComponent(trackUrl);
  return `https://w.soundcloud.com/player/?url=${encodedUrl}&color=%2300bfff&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false&visual=true`;
}

soundCloudTracks.forEach((track, index) => {
  const trackCard = document.createElement("article");
  trackCard.className = `track-card${index === 0 ? " active" : ""}`;
  trackCard.innerHTML = `
    <div class="cover" style="background-image: linear-gradient(135deg, rgba(0, 191, 255, 0.16), rgba(123, 47, 247, 0.16), rgba(255, 46, 99, 0.12)), url('${track.cover}')"></div>
    <h3>${track.title}</h3>
    <p>${track.mood}</p>
    <a class="track-link" href="${track.url}" target="_blank" rel="noopener">Open SoundCloud</a>
  `;
  trackCardsRoot.appendChild(trackCard);

  const button = document.createElement("button");
  button.type = "button";
  button.className = `soundcloud-item${index === 0 ? " active" : ""}`;
  button.innerHTML = `<span>${track.title}</span><strong>${track.mood}</strong>`;
  button.addEventListener("click", () => {
    showCard(index);
    soundcloudPlayer.src = soundCloudEmbedUrl(track.url);
    document.querySelectorAll(".soundcloud-item").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
  });
  soundcloudList.appendChild(button);
});

const galleryGrid = document.querySelector("#galleryGrid");
galleryItems.forEach((item) => {
  const figure = document.createElement("figure");
  if (item.type === "image") {
    figure.className = `tile ${item.size}`.trim();
    figure.innerHTML = `<img src="${item.src}" alt="${item.alt}" loading="lazy" />`;
  } else {
    figure.className = `tile art-tile ${item.tone}`.trim();
    figure.innerHTML = `<span>${item.label}</span><strong>${item.value}</strong>`;
  }
  galleryGrid.appendChild(figure);
});

const rotatingText = document.querySelector("#rotatingText");
const phrases = [
  "Creating Every Genre. Crafting Every Emotion.",
  "From Raw Voice Notes to Release-Ready Worlds.",
  "Beats, Vocals, Mixes, Masters, Atmospheres.",
  "Built for Artists, Fans, Labels, and Late Nights."
];
let phraseIndex = 0;
setInterval(() => {
  phraseIndex = (phraseIndex + 1) % phrases.length;
  rotatingText.animate([{ opacity: 1, transform: "translateY(0)" }, { opacity: 0, transform: "translateY(10px)" }], {
    duration: 220,
    fill: "forwards"
  }).onfinish = () => {
    rotatingText.textContent = phrases[phraseIndex];
    rotatingText.animate([{ opacity: 0, transform: "translateY(-10px)" }, { opacity: 1, transform: "translateY(0)" }], {
      duration: 320,
      fill: "forwards"
    });
  };
}, 3000);

const cards = [...document.querySelectorAll(".track-card")];
let activeCard = 0;
function showCard(next) {
  cards[activeCard].classList.remove("active");
  activeCard = (next + cards.length) % cards.length;
  cards[activeCard].classList.add("active");
  soundcloudPlayer.src = soundCloudEmbedUrl(soundCloudTracks[activeCard].url);
  document.querySelectorAll(".soundcloud-item").forEach((item, index) => {
    item.classList.toggle("active", index === activeCard);
  });
}
document.querySelector(".next").addEventListener("click", () => showCard(activeCard + 1));
document.querySelector(".prev").addEventListener("click", () => showCard(activeCard - 1));
setInterval(() => showCard(activeCard + 1), 5200);

const navToggle = document.querySelector("#navToggle");
const nav = document.querySelector("#nav");
navToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

const loader = document.querySelector("#loader");
window.addEventListener("load", () => {
  window.setTimeout(() => loader.classList.add("loaded"), 450);
});

const canvas = document.querySelector("#particleCanvas");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * ratio;
  canvas.height = window.innerHeight * ratio;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  particles = Array.from({ length: Math.min(95, Math.floor(window.innerWidth / 14)) }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: Math.random() * 1.8 + 0.4,
    vx: (Math.random() - 0.5) * 0.22,
    vy: Math.random() * -0.34 - 0.05,
    hue: Math.random() > 0.45 ? 195 : Math.random() > 0.5 ? 265 : 342
  }));
}

function drawParticles() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  particles.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    if (p.y < -10) p.y = window.innerHeight + 10;
    if (p.x < -10) p.x = window.innerWidth + 10;
    if (p.x > window.innerWidth + 10) p.x = -10;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `hsla(${p.hue}, 100%, 62%, .68)`;
    ctx.shadowColor = `hsl(${p.hue}, 100%, 62%)`;
    ctx.shadowBlur = 14;
    ctx.fill();
  });
  requestAnimationFrame(drawParticles);
}

resizeCanvas();
drawParticles();
window.addEventListener("resize", resizeCanvas);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("revealed");
    });
  },
  { threshold: 0.16 }
);
document.querySelectorAll(".section-heading, .service-grid article, .testimonial-grid article, .tile, .contact-shell").forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(22px)";
  el.style.transition = "opacity .7s ease, transform .7s ease";
  observer.observe(el);
});

const revealStyle = document.createElement("style");
revealStyle.textContent = ".revealed{opacity:1!important;transform:translateY(0)!important}";
document.head.appendChild(revealStyle);
