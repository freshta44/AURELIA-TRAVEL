
const gallery = document.querySelector(".gallery-container");
const items = document.querySelectorAll(".gallery-item");

const prevButton = document.querySelector(".gallery-prev");
const nextButton = document.querySelector(".gallery-next");

let currentIndex = 0;

const totalItems = items.length;
const angle = 360 / totalItems;
const radius = 380;


/* =========================
   UPDATE GALLERY
========================= */

function updateGallery() {

    items.forEach((item, index) => {

        let position = index - currentIndex;


        /* Keep positions inside the circle */

        if (position > totalItems / 2) {
            position -= totalItems;
        }

        if (position < -totalItems / 2) {
            position += totalItems;
        }


        const rotate = position * angle;


        item.style.setProperty(
            "--rotate",
            `${rotate}deg`
        );

        item.style.setProperty(
            "--radius",
            `${radius}px`
        );


        /* =========================
           ACTIVE IMAGE
        ========================= */

        if (position === 0) {

            item.classList.add("active");

            item.style.opacity = "1";

            item.style.filter = "none";

        } else {

            item.classList.remove("active");

            item.style.opacity = "0.55";

            item.style.filter = "brightness(0.65)";
        }


        /* Remove zoom when changing image */

        item.classList.remove("zoomed");

    });
}


/* =========================
   NEXT BUTTON
========================= */

nextButton.addEventListener("click", () => {

    currentIndex++;

    if (currentIndex >= totalItems) {
        currentIndex = 0;
    }

    updateGallery();

});


/* =========================
   PREVIOUS BUTTON
========================= */

prevButton.addEventListener("click", () => {

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = totalItems - 1;
    }

    updateGallery();

});


/* =========================
   CLICK ON IMAGE
========================= */

items.forEach((item, index) => {

    item.addEventListener("click", () => {

        /* If image is not in the center,
           bring it to the center */

        if (index !== currentIndex) {

            currentIndex = index;

            updateGallery();

            return;
        }


        /* If image is already in center,
           zoom it */

        item.classList.toggle("zoomed");

    });

});


/* =========================
   CLOSE ZOOM
========================= */

gallery.addEventListener("click", (event) => {

    if (!event.target.closest(".gallery-item")) {

        items.forEach((item) => {

            item.classList.remove("zoomed");

        });

    }

});







/* =======
   AURELIA TRAVEL
   MAIN JAVASCRIPT
====== */


/* =====================================================
   1. NAVIGATION LINKS
===================================================== */

const navLinks = document.querySelectorAll(
    '.navbar a[href^="#"]'
);

navLinks.forEach(link => {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        const targetId = this.getAttribute("href");

        const targetSection =
            document.querySelector(targetId);

        if (targetSection) {

            targetSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


/* =====================================================
   2. ACTIVE NAVIGATION
===================================================== */

const sections = document.querySelectorAll(
    "main section[id], aside[id]"
);


function updateActiveNavigation() {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 180) {

            currentSection =
                section.getAttribute("id");

        }

    });


    navLinks.forEach(link => {

        link.classList.remove("active");

        const linkTarget =
            link.getAttribute("href");

        if (linkTarget === `#${currentSection}`) {

            link.classList.add("active");

        }

    });

}


window.addEventListener(
    "scroll",
    updateActiveNavigation
);


/* =====================================================
   3. EXPLORE DESTINATIONS BUTTON
===================================================== */

const exploreButton =
    document.querySelector(".trip-btn");


if (exploreButton) {

    exploreButton.addEventListener(
        "click",
        function(event) {

            event.preventDefault();

            const destinations =
                document.querySelector("#destinations");

            if (destinations) {

                destinations.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        }
    );

}


/* =====================================================
   4. BOOK A TRIP BUTTON
===================================================== */

const bookTripButton =
    document.querySelector(
        '.discover a[href="#"]'
    );


if (bookTripButton) {

    bookTripButton.addEventListener(
        "click",
        function(event) {

            event.preventDefault();

            window.location.href =
                "booking.html";

        }
    );

}





/* =====================================================
   6. START ACTIVE NAVIGATION
===================================================== */

updateActiveNavigation()











/* =====================================================
   SELECT FORM ELEMENTS
===================================================== */

const bookingForm =
    document.querySelector("#bookingForm");

const bookingMessage =
    document.querySelector("#bookingMessage");

const travelDate =
    document.querySelector("#date");

const travelers =
    document.querySelector("#travelers");

const age =
    document.querySelector("#age");


/* =====================================================
   SET MINIMUM TRAVEL DATE
===================================================== */

if (travelDate) {

    const today = new Date();

    const year =
        today.getFullYear();

    const month =
        String(today.getMonth() + 1)
        .padStart(2, "0");

    const day =
        String(today.getDate())
        .padStart(2, "0");

    const todayDate =
        `${year}-${month}-${day}`;

    travelDate.min = todayDate;
}


/* =====================================================
   FORM SUBMIT
===================================================== */

if (bookingForm) {

    bookingForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            /* =========================
               CHECK AGE
            ========================= */

            const userAge =
                Number(age.value);

            if (userAge < 1 || userAge > 120) {

                bookingMessage.textContent =
                    "Please enter a valid age.";

                bookingMessage.className =
                    "error-message";

                age.focus();

                return;
            }


            /* =========================
               CHECK TRAVELERS
            ========================= */

            const numberOfTravelers =
                Number(travelers.value);

            if (
                numberOfTravelers < 1 ||
                numberOfTravelers > 20
            ) {

                bookingMessage.textContent =
                    "Number of travelers must be between 1 and 20.";

                bookingMessage.className =
                    "error-message";

                travelers.focus();

                return;
            }


            /* =========================
               CHECK TRAVEL DATE
            ========================= */

            if (!travelDate.value) {

                bookingMessage.textContent =
                    "Please select your travel date.";

                bookingMessage.className =
                    "error-message";

                travelDate.focus();

                return;
            }


            /* =========================
               CHECK TRAVEL TYPE
            ========================= */

            const travelType =
                document.querySelector(
                    'input[name="travel-type"]:checked'
                );


            if (!travelType) {

                bookingMessage.textContent =
                    "Please select a travel type.";

                bookingMessage.className =
                    "error-message";

                return;
            }


            /* =========================
               CHECK EXPERIENCES
            ========================= */

            const experiences =
                document.querySelectorAll(
                    'input[name="experience"]:checked'
                );


            if (experiences.length === 0) {

                bookingMessage.textContent =
                    "Please select at least one preferred experience.";

                bookingMessage.className =
                    "error-message";

                return;
            }


            /* =========================
               SUCCESS
            ========================= */

            bookingMessage.textContent =
                "Your booking request has been prepared successfully. Thank you for choosing AURELIA TRAVEL.";

            bookingMessage.className =
                "success-message";


            /* =========================
               RESET FORM
            ========================= */

            bookingForm.reset();


            /* Restore today's minimum date */

            if (travelDate) {

                const today = new Date();

                const year =
                    today.getFullYear();

                const month =
                    String(today.getMonth() + 1)
                    .padStart(2, "0");

                const day =
                    String(today.getDate())
                    .padStart(2, "0");

                travelDate.min =
                    `${year}-${month}-${day}`;
            }

        }
    );

}











