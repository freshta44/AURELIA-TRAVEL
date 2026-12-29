

"use strict";

// Select all navigation links
const navLinks = document.querySelectorAll(".nav-links a");

// Highlight the clicked navigation link
navLinks.forEach((link) => {
    link.addEventListener("click", () => {

        // Remove active class from all links
        navLinks.forEach((item) => {
            item.classList.remove("active");
        });

        // Add active class to the clicked link
        link.classList.add("active");
    });
});

