/* =========================================================
   5. FORM COMPLETION PROGRESS BAR LOGIC
   Increases by 25% for each filled field, decreases when cleared,
   and displays "Ready to submit!" at 100%.
========================================================= */
document.addEventListener("DOMContentLoaded", function () {
  const formFields = document.querySelectorAll(".form-field");
  const progressBar = document.getElementById("progress-bar");
  const progressText = document.getElementById("progress-text");
  const readyMessage = document.getElementById("ready-message");
  const membershipForm = document.getElementById("membership-form");
  const contactCoachBtn = document.getElementById("contact-coach-btn");

  // Calculate and update progress bar based on filled required fields
  function updateFormProgress() {
    let filledCount = 0;

    formFields.forEach(function (field) {
      if (field.value.trim() !== "") {
        filledCount++;
      }
    });

    // Each of the 4 fields contributes 25%
    const percentage = filledCount * 25;
    progressBar.style.width = percentage + "%";
    progressText.textContent = percentage + "%";

    // Display message when all fields reach 100%
    if (percentage === 100) {
      readyMessage.textContent = "Ready to submit!";
    } else {
      readyMessage.textContent = "";
    }
  }

  // Listen for typing ('input') and dropdown changes ('change')
  formFields.forEach(function (field) {
    field.addEventListener("input", updateFormProgress);
    field.addEventListener("change", updateFormProgress);
  });

  // Handle form submission
  membershipForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const memberName = document.getElementById("full-name").value.trim();
    alert("Thank you for joining KampusFit, " + memberName + "!");
    membershipForm.reset();
    updateFormProgress(); // Reset bar back to 0% after clearing fields
  });

  // Coach Contact button scrolls smoothly to the Join form
  contactCoachBtn.addEventListener("click", function () {
    document.getElementById("join").scrollIntoView({ behavior: "smooth" });
  });
});