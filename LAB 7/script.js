/**
 * Lab Exercise 7: Interactive Webpage Logic
 * Handles Automatic Slideshow, Progress Bar, Collapsible Sections,
 * Form Submission, and Active Scroll Navigation.
 */

document.addEventListener("DOMContentLoaded", function () {
  /* =========================================================
     1. AUTOMATIC SLIDESHOW (Requirement 4)
  ========================================================== */
  let slideIndex = 0;
  const slides = document.getElementsByClassName("slide");

  function runSlideshow() {
    for (let i = 0; i < slides.length; i++) {
      slides[i].style.display = "none";
    }

    slideIndex++;
    if (slideIndex > slides.length) {
      slideIndex = 1;
    }

    if (slides.length > 0) {
      slides[slideIndex - 1].style.display = "block";
    }

    // Transition to next slide every 3 seconds
    setTimeout(runSlideshow, 3000);
  }

  runSlideshow();

  /* =========================================================
     2. PROGRESS BAR INTERACTIVITY (Requirement 6)
  ========================================================== */
  const progressFill = document.getElementById("progress-fill");
  const progressPercent = document.getElementById("progress-percent");
  const advanceBtn = document.getElementById("btn-advance");
  const resetBtn = document.getElementById("btn-reset");
  let progress = 60;

  function renderProgress(val) {
    progressFill.style.width = val + "%";
    progressPercent.textContent = val + "%";
  }

  advanceBtn.addEventListener("click", function () {
    if (progress < 100) {
      progress += 10;
      renderProgress(progress);
      if (progress === 100) {
        setTimeout(() => alert("Sprint 4 Launch Readiness reached 100%!"), 250);
      }
    } else {
      alert("Progress is already complete (100%)!");
    }
  });

  resetBtn.addEventListener("click", function () {
    progress = 0;
    renderProgress(progress);
  });

  /* =========================================================
     3. COLLAPSIBLE FAQ SECTIONS (Requirement 7)
  ========================================================== */
  const collapsibles = document.querySelectorAll(".collapsible");

  collapsibles.forEach(function (btn) {
    btn.addEventListener("click", function () {
      this.classList.toggle("active");
      const content = this.nextElementSibling;
      content.classList.toggle("show");
    });
  });

  /* =========================================================
     4. FORM ON IMAGE & PROFILE BUTTON INTERACTION (Req 2 & 5)
  ========================================================== */
  const loginForm = document.getElementById("portal-login-form");
  const loginStatus = document.getElementById("login-status");

  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const email = document.getElementById("user-email").value;
    loginStatus.textContent = `Authenticated as ${email}. Redirecting to dashboard...`;
    loginForm.reset();
  });

  const connectBtn = document.getElementById("connect-btn");
  connectBtn.addEventListener("click", function () {
    document.getElementById("portal").scrollIntoView({ behavior: "smooth" });
  });

  /* =========================================================
     5. SIDE NAVIGATION SCROLL SPY (Requirement 3)
  ========================================================== */
  const navLinks = document.querySelectorAll(".side-nav .nav-link");
  const sections = document.querySelectorAll("header[id], section[id]");

  window.addEventListener("scroll", function () {
    let activeId = "";
    sections.forEach(function (sec) {
      if (window.scrollY >= sec.offsetTop - 160) {
        activeId = sec.getAttribute("id");
      }
    });

    navLinks.forEach(function (link) {
      link.classList.remove("active");
      if (link.getAttribute("href") === "#" + activeId) {
        link.classList.add("active");
      }
    });
  });
});