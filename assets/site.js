"use strict";

const header = document.querySelector("header");
const menuToggle = header.querySelector(".toggle");
const navigation = header.querySelector("#primary");
const menus = [...header.querySelectorAll(".nav-group button")];
const expanded = (button) => button.getAttribute("aria-expanded") === "true";

function closeMenus(except) {
  for (const menu of menus) {
    if (menu !== except) menu.setAttribute("aria-expanded", "false");
  }
}

function closeNavigation() {
  closeMenus();
  menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", () => {
  closeMenus();
  const opening = !expanded(menuToggle);
  menuToggle.setAttribute("aria-expanded", String(opening));
  if (opening) navigation.scrollTop = 0;
});

for (const menu of menus) {
  menu.addEventListener("click", () => {
    closeMenus(menu);
    menu.setAttribute("aria-expanded", String(!expanded(menu)));
    if (expanded(menuToggle) && expanded(menu)) {
      // Keep the expanded section reachable in short landscape windows.
      const start = menu.offsetTop + menu.parentElement.offsetTop;
      if (menu.parentElement.offsetHeight + start > navigation.scrollTop + navigation.clientHeight) {
        navigation.scrollTop = start;
      }
    }
  });
  menu.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      closeMenus(menu);
      menu.setAttribute("aria-expanded", "true");
      menu.nextElementSibling.querySelector("a").focus();
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  const active = menus.find(expanded);
  if (active) {
    closeMenus();
    active.focus();
  } else if (expanded(menuToggle)) {
    closeNavigation();
    menuToggle.focus();
  }
});

document.addEventListener("click", (event) => {
  if (!navigation.contains(event.target) && !menuToggle.contains(event.target)) closeNavigation();
  else if (event.target.closest("a")) closeNavigation();
});
document.addEventListener("focusin", (event) => {
  if (!header.contains(event.target)) closeNavigation();
  else closeMenus(event.target.closest(".nav-group")?.querySelector("button"));
});
matchMedia("(max-width: 1100px)").addEventListener("change", closeNavigation);

// Keep the introduction still. Pause while a reader is using the controls.
const hero = document.querySelector(".hero");
if (hero) {
  const slides = [...hero.querySelectorAll(".stage img")];
  const caption = hero.querySelector(".caption");
  const controls = hero.querySelector(".slide-tools");
  const rotation = controls.querySelector(".rotation");
  const count = controls.querySelector(".count");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const photoInterval = 6000;
  let inView = false;
  let paused = false;
  let timer;
  let current = 0;

  function advance(direction) {
    for (let step = 1; step < slides.length; step++) {
      const next = (current + direction * step + slides.length) % slides.length;
      if (slides[next].naturalWidth) {
        current = next;
        break;
      }
    }
    slides.forEach((img, i) => {
      img.classList.toggle("current", i === current);
      img.setAttribute("aria-hidden", String(i !== current));
    });
    caption.textContent = slides[current].dataset.caption;
    const number = (n) => String(n).padStart(2, "0");
    count.textContent = number(current + 1) + " / " + number(slides.length);
  }

  function syncRotation() {
    clearInterval(timer);
    rotation.hidden = reducedMotion.matches;
    const focused = hero.matches(":focus-within") && document.activeElement !== rotation;
    if (inView && !paused && !document.hidden && !reducedMotion.matches && !focused) {
      timer = setInterval(() => advance(1), photoInterval);
    }
  }

  controls.hidden = false;
  rotation.addEventListener("click", () => {
    paused = !paused;
    rotation.setAttribute("aria-label", paused ? "Play slideshow" : "Pause slideshow");
    rotation.classList.toggle("paused", paused);
    syncRotation();
  });
  controls.querySelector(".previous").addEventListener("click", () => advance(-1));
  controls.querySelector(".next").addEventListener("click", () => advance(1));

  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    syncRotation();
  }).observe(hero);
  document.addEventListener("visibilitychange", syncRotation);
  reducedMotion.addEventListener("change", syncRotation);
  hero.addEventListener("focusin", syncRotation);
  hero.addEventListener("focusout", syncRotation);
}


const search = document.querySelector("#faculty");
if (search) {
  const rows = [...document.querySelectorAll("#staff tbody tr")];
  const normalize = (text) => text.toLowerCase().replaceAll(".", "").trim();
  const index = rows.map((row) => normalize([...row.cells].map((cell) => cell.textContent).join(" ")));
  function filterStaff() {
    const words = normalize(search.value).split(/\s+/);
    let count = 0;
    rows.forEach((row, i) => {
      row.hidden = !words.every((word) => index[i].includes(word));
      if (!row.hidden) count++;
    });
    document.querySelector("#matches").textContent = count
      ? count + " staff member" + (count === 1 ? "" : "s")
      : "No matches. Try another name or role.";
    document.querySelector("#staff").hidden = !count;
  }
  search.addEventListener("input", filterStaff);
  filterStaff();
}

// Hash links also support bookmarks made with the original img1–img9 pages.
const viewer = document.querySelector("dialog");
if (viewer) {
  const photos = [...document.querySelectorAll(".gallery a")];
  const image = viewer.querySelector("img");
  const [previous, next] = viewer.querySelectorAll(".viewer-nav button");
  let current = 0;
  function showPhoto(index) {
    current = (index + photos.length) % photos.length;
    const link = photos[current];
    image.onload = () => image.classList.toggle("small-photo", image.naturalWidth <= 400);
    image.src = link.href;
    image.alt = link.querySelector("img").alt;
    viewer.querySelector("figcaption").textContent = image.alt;
    viewer.querySelector(".viewer-nav span").textContent = current + 1 + " / " + photos.length;
    if (!viewer.open) viewer.showModal();
    history.replaceState(null, "", "#" + link.id);
  }
  function openHash() {
    const index = photos.findIndex((link) => "#" + link.id === location.hash);
    if (index >= 0) showPhoto(index);
    else if (viewer.open) viewer.close();
  }
  photos.forEach((link, index) =>
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      showPhoto(index);
    }),
  );
  viewer.addEventListener("close", () => {
    history.replaceState(null, "", location.pathname + location.search);
    photos[current].focus();
  });
  viewer.addEventListener("click", (event) => {
    if (event.target === viewer) viewer.close();
  });
  previous.addEventListener("click", () => showPhoto(current - 1));
  next.addEventListener("click", () => showPhoto(current + 1));
  viewer.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") showPhoto(current - 1);
    if (event.key === "ArrowRight") showPhoto(current + 1);
  });
  let origin;
  viewer.addEventListener(
    "touchstart",
    (event) => {
      origin = event.touches.length === 1 ? event.touches[0] : null;
    },
    { passive: true },
  );
  viewer.addEventListener("touchend", (event) => {
    if (!origin || event.touches.length || window.visualViewport?.scale > 1) return;
    const end = event.changedTouches[0];
    const delta = end.clientX - origin.clientX;
    const vertical = end.clientY - origin.clientY;
    const button = event.target.closest("button");
    // Some touch browsers suppress the next click after a swipe or rotation.
    if (button && event.cancelable && Math.hypot(delta, vertical) < 10) {
      event.preventDefault();
      button.click();
    } else if (Math.abs(delta) > 45 && Math.abs(delta) > Math.abs(vertical)) {
      if (event.cancelable) event.preventDefault();
      showPhoto(current + (delta < 0 ? 1 : -1));
    }
    origin = null;
  });
  window.addEventListener("hashchange", openHash);
  openHash();
}
