const root = document.documentElement;
const themeToggle = document.querySelector("#themeToggle");
const themeIcon = document.querySelector("#themeIcon");
const toast = document.querySelector("#toast");
const downloadButtons = document.querySelectorAll(".download-btn");
const navLinks = document.querySelectorAll(".nav-links a");
let toastTimer;
let themeTimer;

function setTheme(theme, animate = false, originEvent = null) {
  if (animate) {
    const rect = themeToggle.getBoundingClientRect();
    const x = originEvent?.clientX ?? rect.left + rect.width / 2;
    const y = originEvent?.clientY ?? rect.top + rect.height / 2;

    document.body.style.setProperty("--theme-x", `${x}px`);
    document.body.style.setProperty("--theme-y", `${y}px`);
    document.body.classList.remove("theme-changing");
    themeToggle.classList.remove("switching");
    void document.body.offsetWidth;
    document.body.classList.add("theme-changing");
    themeToggle.classList.add("switching");

    clearTimeout(themeTimer);
    themeTimer = setTimeout(() => {
      document.body.classList.remove("theme-changing");
      themeToggle.classList.remove("switching");
    }, 680);
  }

  root.dataset.theme = theme;
  localStorage.setItem("verifyItTheme", theme);
  themeIcon.textContent = theme === "dark" ? "light_mode" : "dark_mode";
  themeToggle.setAttribute(
    "aria-label",
    theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
  );
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("visible");
  }, 3400);
}

const savedTheme = localStorage.getItem("verifyItTheme");
const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
setTheme(savedTheme || preferredTheme);

themeToggle.addEventListener("click", (event) => {
  setTheme(root.dataset.theme === "dark" ? "light" : "dark", true, event);
});

function setActiveNav(hash) {
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === hash);
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    setActiveNav(link.getAttribute("href"));
  });
});

downloadButtons.forEach((button) => {
  button.addEventListener("click", () => {
    showToast("Starting download. Place your app file beside index.html and name it VerifyIt.apk.");
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      setActiveNav(`#${entry.target.id}`);
    }
  });
}, { rootMargin: "-42% 0px -50% 0px" });

document.querySelectorAll("#platform, #proofs, #steps").forEach((section) => {
  navObserver.observe(section);
});
