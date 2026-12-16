// =================================
// SHOPPING CART
// =================================

let cart = [];

let total = 0;


// Get HTML elements
const cartCount = document.getElementById("cartCount");

const cartItems = document.getElementById("cartItems");

const cartTotal = document.getElementById("cartTotal");


// =================================
// ADD TO CART
// =================================

document.querySelectorAll(".add-cart").forEach(button => {

    button.addEventListener("click", function() {

        const name = this.dataset.name;

        const price = Number(this.dataset.price);


        // Add product to cart
        cart.push({

            name: name,

            price: price

        });


        // Update total
        total += price;


        // Update cart badge
        cartCount.textContent = cart.length;


        // Update cart modal
        updateCart();


        // Show toast
        document.getElementById("toastMessage").textContent =
            name + " added to cart!";


        const toastElement =
            document.getElementById("cartToast");

        const toast = new bootstrap.Toast(toastElement);

        toast.show();

    });

});


// =================================
// UPDATE CART
// =================================

function updateCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <li class="list-group-item">
                Your cart is empty.
            </li>
        `;

    }


    cart.forEach(item => {

        const li = document.createElement("li");

        li.className = "list-group-item d-flex justify-content-between";

        li.textContent = item.name + " - RM " +
            item.price.toFixed(2);

        cartItems.appendChild(li);

    });


    cartTotal.textContent = total.toFixed(2);

}


// =================================
// CHECKOUT
// =================================

document.getElementById("checkoutBtn")
    .addEventListener("click", function() {

        if (cart.length === 0) {

            alert("Your cart is empty!");

        } else {

            alert(
                "Thank you for shopping at TechZone! Total: RM " +
                total.toFixed(2)
            );

            cart = [];

            total = 0;

            cartCount.textContent = "0";

            updateCart();

            const modalElement =
                document.getElementById("cartModal");

            bootstrap.Modal.getInstance(modalElement).hide();

        }

    });


// =================================
// CONTACT FORM
// =================================

document.getElementById("contactForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        if (this.checkValidity()) {

            document.getElementById("contactSuccess")
                .classList.remove("d-none");

            this.reset();

        }

    });


// =================================
// MOBILE NAVBAR
// =================================

document.querySelectorAll(".navbar-nav .nav-link")
    .forEach(link => {

        link.addEventListener("click", function() {

            const menu = document.getElementById("menu");

            const collapse =
                bootstrap.Collapse.getInstance(menu);

            if (collapse) {

                collapse.hide();

            }

        });

    });


// =================================
// ACTIVE NAVIGATION LINK
// =================================

const sections = document.querySelectorAll(
    "header[id], main section[id]"
);

window.addEventListener("scroll", function() {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 100;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });


    document.querySelectorAll(".nav-link").forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});