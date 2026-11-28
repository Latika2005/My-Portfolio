const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = document.body.scrollHeight;
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

let stars = [];
let shootingStars = [];

function createStars() {
  for (let i = 0; i < 150; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 1.2,
      alpha: Math.random(),
      speed: Math.random() * 0.05
    });
  }
}

function createShootingStar() {
  shootingStars.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height / 2,
    length: Math.random() * 80 + 20,
    speed: Math.random() * 10 + 6,
    opacity: 1
  });
}

function drawStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw stars
  stars.forEach(star => {
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
    ctx.fill();
    star.alpha += star.speed;
    if (star.alpha <= 0 || star.alpha >= 1) star.speed *= -1;
  });

  // Draw shooting stars
  shootingStars.forEach((shooting, index) => {
    ctx.beginPath();
    ctx.moveTo(shooting.x, shooting.y);
    ctx.lineTo(shooting.x + shooting.length, shooting.y + shooting.length / 2);
    ctx.strokeStyle = `rgba(255,255,255,${shooting.opacity})`;
    ctx.lineWidth = 2;
    ctx.stroke();

    shooting.x += shooting.speed;
    shooting.y += shooting.speed / 2;
    shooting.opacity -= 0.02;

    if (shooting.opacity <= 0) shootingStars.splice(index, 1);
  });
}

function animate() {
  drawStars();
  if (Math.random() < 0.01) createShootingStar(); // Random shooting star
  requestAnimationFrame(animate);
}

createStars();
animate();

// Responsive resize
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  stars = [];
  createStars();
});
const special = [
  "Specializing in front-end development",
  "Specializing in back-end development",
  "Specializing in Data Structures & algorithms"
];
let phraseIndex = 0;
let characterIndex = special[0].length;
let deleting = true;
const specialel = document.getElementById("typo");

function typeNextCharacter() {
  const phrase = special[phraseIndex];

  if (deleting) {
    characterIndex--;
    specialel.textContent = phrase.slice(0, characterIndex);
    if (characterIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % special.length;
    }
  } else {
    characterIndex++;
    specialel.textContent = phrase.slice(0, characterIndex);
    if (characterIndex === phrase.length) {
      deleting = true;
      return setTimeout(typeNextCharacter, 1400);
    }
  }

  setTimeout(typeNextCharacter, deleting ? 45 : 85);
}

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  setTimeout(typeNextCharacter, 1600);
}

const cursorGlow = document.getElementById("cursor-glow");
if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  window.addEventListener("pointermove", (event) => {
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
    cursorGlow.style.opacity = "1";
  });

  document.addEventListener("pointerleave", () => {
    cursorGlow.style.opacity = "0";
  });
}


const toggleBtn = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");

toggleBtn.addEventListener("click", () => {
  const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
  toggleBtn.setAttribute("aria-expanded", String(!isExpanded));
  mobileMenu.classList.toggle("hidden", isExpanded);
});

mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.add("hidden");
    toggleBtn.setAttribute("aria-expanded", "false");
  });
});

const contactForm = document.getElementById("abc");
const formStatus = document.getElementById("form-status");
const submitButton = contactForm.querySelector('button[type="submit"]');

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  formStatus.textContent = "";
  submitButton.disabled = true;

  try {
    const response = await fetch(contactForm.action, {
      method: "POST",
      body: new FormData(contactForm),
      headers: { Accept: "application/json" }
    });
    const result = await response.json();

    if (!response.ok || String(result.success).toLowerCase() !== "true") {
      throw new Error(result.message || "The form service rejected the message.");
    }

    contactForm.reset();
    formStatus.textContent = "Message sent!";
    alert("Message sent!");
  } catch (error) {
    console.error("Contact form submission failed:", error);
    formStatus.textContent = "Could not send your message. Please try again or email Latikapopli2005@gmail.com.";
    alert("Could not send your message. Please try again.");
  } finally {
    submitButton.disabled = false;
  }
});
