/* =========================================================
   1. AUTOMATIC SLIDESHOW (Fixed Errors 3, 4, and 5)
========================================================= */
let slideIndex = 0;

function showSlides() {
  const slides = document.getElementsByClassName("slide");

  // Hide all slides
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  // Advance slide index and loop back to 1 at the end
  slideIndex++;
  if (slideIndex > slides.length) {
    slideIndex = 1;
  }

  // Display the current slide (0-based index)
  if (slides.length > 0) {
    slides[slideIndex - 1].style.display = "block";
  }

  // Pass function reference without parentheses
  setTimeout(showSlides, 3000);
}

// Start the slideshow
showSlides();

/* =========================================================
   2. VOLUNTEER PROGRESS BAR & RESET (Fixed Errors 6, 7, 8 + Step 6)
========================================================= */
let progress = 0;
const progressBar = document.getElementById("bar");
const progressPercent = document.getElementById("progress-percent");
const statusMessage = document.getElementById("status-message");
const joinBtn = document.getElementById("join");
const resetBtn = document.getElementById("reset");

// Join button click handler
joinBtn.addEventListener("click", function () {
  if (progress < 100) {
    progress += 10;
    progressBar.style.width = progress + "%";
    progressPercent.textContent = progress + "%";

    // Disable Join button and display message at 100%
    if (progress === 100) {
      statusMessage.textContent = "Registration full!";
      joinBtn.disabled = true;
    }
  }
});

// Reset button click handler
resetBtn.addEventListener("click", function () {
  progress = 0;
  progressBar.style.width = "0%";
  progressPercent.textContent = "0%";
  statusMessage.textContent = "";
  joinBtn.disabled = false;
});

/* =========================================================
   3. INDEPENDENT FAQ COLLAPSIBLES (Fixed Errors 9, 10 + Step 7)
========================================================= */
const collapsibleButtons = document.querySelectorAll(".collapsible");

collapsibleButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const panel = this.nextElementSibling;
    if (panel.style.display === "block") {
      panel.style.display = "none";
    } else {
      panel.style.display = "block";
    }
  });
});