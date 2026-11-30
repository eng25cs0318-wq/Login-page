// ✏️ Edit this list: add your real titles, descriptions and YouTube links.
const videos = [
  {
    title: "Video one",
    line: "Short line about what viewers will learn in your first video.",
    url: "https://www.youtube.com/",
    color: "#6c4cff",
    text: "#ffffff"
  },
  {
    title: "Video two",
    line: "Short line about what viewers will learn in your second video.",
    url: "https://www.youtube.com/",
    color: "#ff5a5f",
    text: "#ffffff"
  },
  {
    title: "Video three",
    line: "Short line about what viewers will learn in your third video.",
    url: "https://www.youtube.com/",
    color: "#0e9f8e",
    text: "#ffffff"
  }
];

const AUTOPLAY_MS = 6000;

const root = document.documentElement;
const titleEl = document.getElementById("hero-title");
const lineEl = document.getElementById("hero-line");
const linkEl = document.getElementById("hero-link");
const dotsEl = document.getElementById("dots");
const gridEl = document.getElementById("grid");

let index = 0;
let timer = null;

// Build dots
videos.forEach((v, i) => {
  const b = document.createElement("button");
  b.setAttribute("role", "tab");
  b.setAttribute("aria-label", `Show ${v.title}`);
  b.addEventListener("click", () => { go(i); restart(); });
  dotsEl.appendChild(b);
});

// Build cards
videos.forEach((v, i) => {
  const a = document.createElement("a");
  a.className = "card";
  a.href = v.url;
  a.target = "_blank";
  a.rel = "noopener";
  a.style.setProperty("--c", v.color);
  a.innerHTML = `
    <div class="thumb"><span></span></div>
    <div class="card-body">
      <h3></h3>
      <p></p>
    </div>`;
  a.querySelector("h3").textContent = v.title;
  a.querySelector("p").textContent = v.line;
  a.addEventListener("mouseenter", () => { go(i); restart(); });
  gridEl.appendChild(a);
});

function go(i) {
  index = (i + videos.length) % videos.length;
  const v = videos[index];
  root.style.setProperty("--accent", v.color);
  root.style.setProperty("--on-accent", v.text);
  titleEl.textContent = v.title;
  lineEl.textContent = v.line;
  linkEl.href = v.url;
  [...dotsEl.children].forEach((d, n) =>
    d.setAttribute("aria-selected", n === index ? "true" : "false")
  );
}

function restart() {
  clearInterval(timer);
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  timer = setInterval(() => go(index + 1), AUTOPLAY_MS);
}

document.getElementById("next").addEventListener("click", () => { go(index + 1); restart(); });
document.getElementById("prev").addEventListener("click", () => { go(index - 1); restart(); });
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") { go(index + 1); restart(); }
  if (e.key === "ArrowLeft") { go(index - 1); restart(); }
});

go(0);
restart();
