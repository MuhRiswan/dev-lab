/**
 * Progressive Enhancement untuk perangkat sentuh (mobile) & keyboard:
 * - Klik pin untuk toggle tooltip (hanya 1 hotspot terbuka dalam satu waktu)
 * - Klik di luar hotspot atau tekan Escape untuk langsung menutup tooltip
 */
const hotspots = Array.from(document.querySelectorAll(".hotspot"));

function closeAll(except = null, { dismissHover = false } = {}) {
  hotspots.forEach((item) => {
    if (item === except) return;
    item.classList.remove("is-open");
    if (dismissHover && item.matches(":hover")) {
      item.classList.add("is-dismissed");
    }
    const btn = item.querySelector(".hotspot-pin");
    btn?.setAttribute("aria-expanded", "false");
  });

  if (
    dismissHover &&
    document.activeElement instanceof HTMLElement &&
    document.activeElement.closest(".hotspot")
  ) {
    document.activeElement.blur();
  }
}

hotspots.forEach((hotspot) => {
  const pin = hotspot.querySelector(".hotspot-pin");
  if (!pin) return;

  pin.addEventListener("click", (event) => {
    event.stopPropagation();
    const willOpen = !hotspot.classList.contains("is-open");
    closeAll(willOpen ? hotspot : null);
    hotspot.classList.remove("is-dismissed");
    hotspot.classList.toggle("is-open", willOpen);
    pin.setAttribute("aria-expanded", String(willOpen));

    if (!willOpen) {
      if (hotspot.matches(":hover")) {
        hotspot.classList.add("is-dismissed");
      }
      pin.blur();
    }
  });

  hotspot.addEventListener("mouseleave", () => {
    hotspot.classList.remove("is-dismissed");
  });
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".hotspot")) {
    closeAll(null, { dismissHover: true });
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeAll(null, { dismissHover: true });
  }
});
