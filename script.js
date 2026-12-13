// =========================================================
// 1. THEME TOGGLE (dark / light) - remembers your choice
// =========================================================
const root = document.documentElement;
const themeBtn = document.getElementById("themeToggle");

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  themeBtn.textContent = theme === "dark" ? "🌙" : "☀️";
}

let savedTheme = "dark";
try {
  savedTheme = localStorage.getItem("theme") || "dark";
} catch (e) {
  // localStorage can be blocked in some browsers; we simply use dark.
}
applyTheme(savedTheme);

themeBtn.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
  try { localStorage.setItem("theme", next); } catch (e) {}
});

// =========================================================
// 2. MOBILE MENU
// =========================================================
const menu = document.getElementById("menu");
const menuBtn = document.getElementById("menuToggle");

menuBtn.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(isOpen));
});

// Close the menu after tapping a link (phone)
menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

// =========================================================
// 3. TYPING EFFECT in the hero section
//    Edit the roles array to change the words.
// =========================================================
const roles = [
  "IT Support Technician",
  "Graphic Designer",
  "Vibe Coder (AI-assisted)",
  "Aspiring Full-Stack Developer",
];
const typedEl = document.getElementById("typed");
let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function type() {
  const current = roles[roleIndex];

  if (!deleting) {
    charIndex++;
    typedEl.textContent = current.slice(0, charIndex);
    if (charIndex === current.length) {
      deleting = true;
      return setTimeout(type, 1600); // pause when the word is complete
    }
  } else {
    charIndex--;
    typedEl.textContent = current.slice(0, charIndex);
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  setTimeout(type, deleting ? 40 : 80);
}
type();

// =========================================================
// 4. SCROLL REVEAL ANIMATION
// =========================================================
const revealEls = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target); // animate only once
        }
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => revealObserver.observe(el));
} else {
  // Very old browsers: just show everything
  revealEls.forEach((el) => el.classList.add("visible"));
}

// =========================================================
// 5. HIGHLIGHT THE ACTIVE MENU LINK WHILE SCROLLING
// =========================================================
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav__links a");

window.addEventListener("scroll", () => {
  let currentId = "";
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 120) {
      currentId = section.id;
    }
  });
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === "#" + currentId);
  });
});

// =========================================================
// 6. CONTACT FORM  (sends the message straight to your email)
//    Uses Web3Forms. Put your Access Key in index.html,
//    in the hidden "access_key" field of the form.
// =========================================================
const MY_EMAIL = "Suhaypmaxamed15@gmail.com"; // shown only if sending fails
const form = document.getElementById("contactForm");
const statusEl = document.getElementById("formStatus");
const submitBtn = form.querySelector('button[type="submit"]');

form.addEventListener("submit", async (event) => {
  event.preventDefault(); // stop the page from reloading

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const accessKey = form.querySelector('input[name="access_key"]').value;
  const botcheck = form.querySelector('input[name="botcheck"]');

  // Spam trap: real visitors never tick this hidden box
  if (botcheck && botcheck.checked) return;

  // Validation: check the input before using it
  const emailLooksValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!name || !message || !emailLooksValid) {
    statusEl.textContent = "Please fill in all fields with a valid email address.";
    statusEl.className = "small error";
    return;
  }

  // Safety check: the Access Key must be added first
  if (!accessKey || accessKey === "YOUR_ACCESS_KEY_HERE") {
    statusEl.textContent = "The form is not set up yet. Please email me directly at " + MY_EMAIL + ".";
    statusEl.className = "small error";
    return;
  }

  const originalText = submitBtn.textContent;
  submitBtn.disabled = true;
  submitBtn.textContent = "Sending...";
  statusEl.textContent = "";
  statusEl.className = "small";

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: "New message from my portfolio website",
        from_name: "Portfolio Website",
        name: name,
        email: email,
        message: message,
      }),
    });

    const result = await response.json();

    if (response.ok && result.success) {
      statusEl.textContent = "Thank you! Your message has been sent.";
      statusEl.className = "small ok";
      form.reset();
    } else {
      throw new Error(result.message || "Sending failed");
    }
  } catch (error) {
    statusEl.textContent = "Sorry, the message could not be sent. Please email me directly at " + MY_EMAIL + ".";
    statusEl.className = "small error";
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = originalText;
  }
});

// =========================================================
// 7. BACK-TO-TOP BUTTON
// =========================================================
const toTop = document.getElementById("toTop");
window.addEventListener("scroll", () => {
  toTop.classList.toggle("show", window.scrollY > 500);
});
toTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// =========================================================
// 8. FOOTER YEAR (updates itself every year)
// =========================================================
document.getElementById("year").textContent = new Date().getFullYear();
