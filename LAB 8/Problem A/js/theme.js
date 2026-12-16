// Display current year
document.getElementById("year").textContent =
    new Date().getFullYear();


// Booking form validation
const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!bookingForm.checkValidity()) {

        event.stopPropagation();

    } else {

        document.getElementById("successAlert")
            .classList.remove("d-none");

        bookingForm.reset();

        bookingForm.classList.remove("was-validated");

        return;
    }

    bookingForm.classList.add("was-validated");

});


// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(event) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


// Close mobile menu after clicking a link
document.querySelectorAll(".navbar-nav .nav-link")
    .forEach(link => {

        link.addEventListener("click", function() {

            const menu = document.getElementById("navbarMenu");

            const bsCollapse =
                bootstrap.Collapse.getInstance(menu);

            if (bsCollapse) {
                bsCollapse.hide();
            }

        });

    });


// Welcome toast
window.addEventListener("load", function() {

    const toastElement =
        document.getElementById("bookingToast");

    const toast = new bootstrap.Toast(toastElement);

    toast.show();

});