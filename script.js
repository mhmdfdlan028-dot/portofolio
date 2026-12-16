/* =========================================
   PORTFOLIO SISWA PPLG
   JavaScript
========================================= */


/* =========================================
   SCROLL REVEAL ANIMATION
========================================= */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                revealObserver.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.12
    }
);


revealElements.forEach((element) => {

    revealObserver.observe(element);

});



/* =========================================
   ACTIVE NAVIGATION
========================================= */

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll(
    ".nav-link"
);

const mobileLinks = document.querySelectorAll(
    ".mobile-link"
);


function updateActiveNavigation() {

    let currentSection = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop;

        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >=
            sectionTop - sectionHeight * 0.3
        ) {

            currentSection = section.getAttribute("id");

        }

    });


    navLinks.forEach((link) => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + currentSection
        ) {

            link.classList.add("active");

        }

    });


    mobileLinks.forEach((link) => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + currentSection
        ) {

            link.classList.add("active");

        }

    });

}


window.addEventListener(
    "scroll",
    updateActiveNavigation
);


/* Jalankan saat website pertama kali dibuka */

updateActiveNavigation();



/* =========================================
   MOBILE NAV CLICK
========================================= */

mobileLinks.forEach((link) => {

    link.addEventListener("click", () => {

        mobileLinks.forEach((item) => {

            item.classList.remove("active");

        });

        link.classList.add("active");

    });

});



/* =========================================
   SIDEBAR NAV CLICK
========================================= */

navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.forEach((item) => {

            item.classList.remove("active");

        });

        link.classList.add("active");

    });

});



/* =========================================
   BUTTON HOVER EFFECT
========================================= */

const buttons = document.querySelectorAll(
    ".btn"
);


buttons.forEach((button) => {

    button.addEventListener(
        "mouseenter",
        () => {

            button.style.transform =
                "translateY(-3px)";

        }
    );


    button.addEventListener(
        "mouseleave",
        () => {

            button.style.transform =
                "translateY(0)";

        }
    );

});



/* =========================================
   PROJECT CARD EFFECT
========================================= */

const projectCards =
    document.querySelectorAll(".project-card");


projectCards.forEach((card) => {

    card.addEventListener(
        "mouseenter",
        () => {

            card.style.transition =
                "transform .3s ease";

        }
    );

});



/* =========================================
   PREVENT EMPTY LINKS
========================================= */

const emptyLinks =
    document.querySelectorAll('a[href="#"]');


emptyLinks.forEach((link) => {

    link.addEventListener("click", (event) => {

        event.preventDefault();

    });

});



/* =========================================
   PAGE LOAD ANIMATION
========================================= */

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});