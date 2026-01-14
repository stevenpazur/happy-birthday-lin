const slides = document.querySelectorAll(".slide");
let currentIndex = 0;
const intervalTime = 4500; // ms

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
  });
}

setInterval(() => {
  currentIndex = (currentIndex + 1) % slides.length;
  showSlide(currentIndex);
}, intervalTime);

const petalContainer = document.getElementById("petal-container");

function createPetal() {
  const petal = document.createElement("div");
  petal.classList.add("petal");

  const size = Math.random() * 12 + 12; // 12–24px
  petal.style.width = `${size}px`;
  petal.style.height = `${size}px`;

  petal.style.left = `${Math.random() * 100}vw`;
  petal.style.animationDuration = `${Math.random() * 10 + 10}s`; // 10–20s
  petal.style.opacity = Math.random() * 0.4 + 0.4;

  petalContainer.appendChild(petal);

  setTimeout(() => {
    petal.remove();
  }, 20000);
}

// Create petals gradually
setInterval(createPetal, 1200);

const revealBtn = document.getElementById("reveal-btn");
const hiddenMessage = document.getElementById("hidden-message");

revealBtn.addEventListener("click", () => {
  revealBtn.style.opacity = "0";
  setTimeout(() => {
    revealBtn.style.display = "none";
    hiddenMessage.classList.add("show");
  }, 400);
});

window.addEventListener("load", () => {
  document.body.classList.add("loaded");

  setTimeout(() => {
    const title = document.querySelector(".hero h1");
    if (title) {
      title.classList.add("glow");
    }
  }, 1500);
});

const intimateBtn = document.getElementById("intimate-btn");
const intimateMsg = document.getElementById("intimate-message");

if (intimateBtn) {
  intimateBtn.addEventListener("click", () => {
    intimateMsg.classList.add("show");
    intimateBtn.style.display = "none"; // Hide the button after click
  });
}

// Make petals clickable
petalContainer.addEventListener("click", (e) => {
  console.log('clicked')
  const target = e.target;
  if (target.classList.contains("petal")) {
    console.log('show sparkle heart')
    showSparkleHeart(e.pageX, e.pageY);
  }
});

// Function to create sparkle/heart
function showSparkleHeart(x, y) {
  const el = document.createElement("div");
  el.classList.add("sparkle-heart");
  
  // Random choice: gold sparkle or heart
  el.textContent = Math.random() < 0.5 ? "✨" : "❤️";
  
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  
  document.body.appendChild(el);
  
  // Remove after animation
  setTimeout(() => {
    el.remove();
  }, 300);
}

window.addEventListener("load", () => {
  // Existing title glow
  document.body.classList.add("loaded");

  setTimeout(() => {
    const title = document.querySelector(".hero h1");
    if (title) title.classList.add("glow");
  }, 1500);

  // --- Time-aware message ---
  const timeMsg = document.getElementById("time-message");
  if (timeMsg) {
    const now = new Date();
    const hour = now.getHours();
    let greeting = "";

    if (hour >= 5 && hour < 12) {
      greeting = "Good morning, dear! May your day be as radiant as you are.";
    } else if (hour >= 12 && hour < 17) {
      greeting = "Good afternoon, lovely! I hope your day is filled with joy and warmth.";
    } else if (hour >= 17 && hour < 21) {
      greeting = "Good evening, my queen! The night shines brighter with you in it.";
    } else {
      greeting = "Sweet dreams, Lin. Even the stars envy your brilliance tonight.";
    }

    timeMsg.textContent = greeting;
    setTimeout(() => {
      timeMsg.classList.add("show");
    }, 500); // fade in shortly after page load
  }
});
