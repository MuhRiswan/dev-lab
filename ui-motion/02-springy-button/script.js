/**
 * Interaksi Ringan Springy Button Lab:
 * - Ganti preset kurva CSS (Ease Biasa / Bouncy Bezier / CSS linear() Spring)
 * - Toggle Slow-Mo 0.35x agar pantulan overshoot terlihat jelas
 * - Simulasi tekan via keyboard (Space/Enter) & reset counter (R)
 */
const demoGrid = document.getElementById("demoGrid");
const curveTabs = Array.from(document.querySelectorAll(".curve-tab"));
const slowmoToggle = document.getElementById("slowmoToggle");
const inspectorStatus = document.getElementById("inspectorStatus");
const inspectorCode = document.getElementById("inspectorCode");
const likeButton = document.getElementById("likeButton");
const likeCount = document.getElementById("likeCount");

const CURVE_META = {
  ease: {
    label: "Ease Biasa (Before)",
    duration: "240ms",
    slowDuration: "1400ms",
    css: "transition: transform {dur} ease-out;",
  },
  bezier: {
    label: "Bouncy Bezier",
    duration: "420ms",
    slowDuration: "1400ms",
    css: "transition: transform {dur} cubic-bezier(0.34, 1.56, 0.64, 1);",
  },
  "linear-spring": {
    label: "CSS linear() Spring",
    duration: "720ms",
    slowDuration: "1400ms",
    css: "transition: transform {dur} linear(0, 0.72 13%, 1.16 27%, 0.97 54%, 1);",
  },
};

let activeCurve = "bezier";
let isSlowMo = false;
const INITIAL_LIKES = 128;
let currentLikes = INITIAL_LIKES;
let liked = false;

function updateInspector() {
  const meta = CURVE_META[activeCurve];
  const dur = isSlowMo ? meta.slowDuration : meta.duration;
  const suffix = isSlowMo ? " · Slow-Mo 0.35×" : "";
  inspectorStatus.textContent = `${meta.label} · ${dur}${suffix}`;
  inspectorCode.textContent = meta.css.replace("{dur}", dur);
}

curveTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const curve = tab.dataset.curve;
    if (!curve || !CURVE_META[curve]) return;

    activeCurve = curve;
    demoGrid.dataset.curve = curve;

    curveTabs.forEach((item) => {
      const selected = item === tab;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-selected", String(selected));
    });

    updateInspector();
  });
});

slowmoToggle?.addEventListener("click", () => {
  isSlowMo = !isSlowMo;
  demoGrid.classList.toggle("is-slowmo", isSlowMo);
  slowmoToggle.setAttribute("aria-pressed", String(isSlowMo));
  updateInspector();
});

likeButton?.addEventListener("click", () => {
  liked = !liked;
  currentLikes = liked ? currentLikes + 1 : Math.max(0, currentLikes - 1);
  likeButton.classList.toggle("is-liked", liked);
  likeButton.setAttribute("aria-pressed", String(liked));
  likeCount.textContent = String(currentLikes);

  likeButton.classList.remove("is-popping");
  void likeButton.offsetWidth;
  likeButton.classList.add("is-popping");
});

// Sinkronkan efek tekan untuk pengguna keyboard (Enter / Space)
const interactiveButtons = Array.from(
  document.querySelectorAll(".btn-spring, .btn-pushable")
);

interactiveButtons.forEach((btn) => {
  btn.addEventListener("keydown", (event) => {
    if (event.key === " " || event.key === "Enter") {
      btn.classList.add("is-pressed");
    }
  });

  const release = () => btn.classList.remove("is-pressed");
  btn.addEventListener("keyup", release);
  btn.addEventListener("blur", release);
});

// Shortcut R untuk reset counter apresiasi
document.addEventListener("keydown", (event) => {
  if (
    event.key.toLowerCase() === "r" &&
    !event.ctrlKey &&
    !event.metaKey &&
    !event.altKey
  ) {
    liked = false;
    currentLikes = INITIAL_LIKES;
    likeButton?.classList.remove("is-liked", "is-popping");
    likeButton?.setAttribute("aria-pressed", "false");
    if (likeCount) likeCount.textContent = String(currentLikes);
  }
});

updateInspector();
