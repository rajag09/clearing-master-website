/* ==========================================
   CLEARING MASTER
   WEBSITE JAVASCRIPT
========================================== */


/* ==========================================
   MOBILE MENU
========================================== */

const mobileMenuButton = document.querySelector(".mobile-menu-btn");
const navMenu = document.querySelector(".nav-menu");

if (mobileMenuButton && navMenu) {

    mobileMenuButton.addEventListener("click", () => {

        navMenu.classList.toggle("mobile-open");

    });

}


/* ==========================================
   CLOSE MOBILE MENU AFTER CLICK
========================================== */

const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        if (navMenu) {
            navMenu.classList.remove("mobile-open");
        }

    });

});


/* ==========================================
   REQUEST A QUOTE FORM
========================================== */

const quoteForm = document.getElementById("quoteForm");

if (quoteForm) {

    quoteForm.addEventListener("submit", function(event) {

        event.preventDefault();

        alert(
            "Thank you for your enquiry. " +
            "Your request has been received for review."
        );

        quoteForm.reset();

    });

}


/* ==========================================
   CONTACT FORM
========================================== */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        alert(
            "Thank you for contacting Clearing Master. " +
            "Your message has been received."
        );

        contactForm.reset();

    });

}


/* ==========================================
   CURRENT YEAR
========================================== */

const currentYear = new Date().getFullYear();

const yearElements = document.querySelectorAll(".current-year");

yearElements.forEach(element => {

    element.textContent = currentYear;

});

// Fix Trusted Trade Support card text visibility
const supportHeading = [...document.querySelectorAll("*")].find(
    el => el.children.length === 0 &&
          el.textContent.trim() === "Trusted Trade Support"
);

if (supportHeading) {
    let card = supportHeading.parentElement;

    while (card && !card.querySelector("p")) {
        card = card.parentElement;
    }

    if (card) {
        card.querySelectorAll("p").forEach(p => {
            p.style.color = "#5b6f86";
            p.style.opacity = "1";
        });
    }
}