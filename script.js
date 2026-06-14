// =========================
// ELEMENTS
// =========================

const navbar = document.getElementById("navbar");

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

const glow = document.querySelector(".cursor-glow");

const sections = document.querySelectorAll("section");
const links = document.querySelectorAll(".nav-links a");

const topBtn = document.getElementById("topBtn");

const themeToggle =
document.getElementById("themeToggle");

const reveals =
document.querySelectorAll(".reveal");

const counters =
document.querySelectorAll(".counter");

const blob1 =
document.querySelector(".blob1");

const blob2 =
document.querySelector(".blob2");

const blob3 =
document.querySelector(".blob3");


// =========================
// NAVBAR + PROGRESS BAR
// =========================

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    }
    else {
        navbar.classList.remove("scrolled");
    }

    const scrollTop =
        document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress =
        (scrollTop / scrollHeight) * 100;

    document.getElementById(
        "progress-bar"
    ).style.width = progress + "%";

});


// =========================
// MOBILE MENU
// =========================

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});


// Close menu after click

links.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});


// =========================
// MOUSE GLOW
// =========================

document.addEventListener(
    "mousemove",
    (e) => {

        glow.style.left =
            e.clientX + "px";

        glow.style.top =
            e.clientY + "px";

    }
);


// =========================
// REVEAL ANIMATION
// =========================

function revealElements() {

    reveals.forEach(element => {

        const windowHeight =
            window.innerHeight;

        const top =
            element.getBoundingClientRect().top;

        if (top < windowHeight - 100) {

            element.classList.add("active");

        }

    });

}

window.addEventListener(
    "scroll",
    revealElements
);

revealElements();


// =========================
// ACTIVE NAVIGATION
// =========================

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 200;

        if (window.scrollY >= sectionTop) {

            current =
                section.getAttribute("id");

        }

    });

    links.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href")
            === "#" + current
        ) {
            link.classList.add("active");
        }

    });

});


// =========================
// COUNTER ANIMATION
// =========================

const counterObserver =
new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const counter =
                entry.target;

            const target =
                +counter.dataset.target;

            let count = 0;

            const increment =
                target / 100;

            const updateCounter = () => {

                if (count < target) {

                    count += increment;

                    counter.innerText =
                        Math.ceil(count);

                    requestAnimationFrame(
                        updateCounter
                    );

                }
                else {

                    counter.innerText =
                        target;

                }

            };

            updateCounter();

            counterObserver.unobserve(
                counter
            );

        }

    });

},
{
    threshold: 0.5
});

counters.forEach(counter => {

    counterObserver.observe(counter);

});


// =========================
// SCROLL TO TOP
// =========================

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.classList.add("show");

    }
    else {

        topBtn.classList.remove("show");

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


// =========================
// THEME TOGGLE
// =========================

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle(
        "light-mode"
    );

    const icon =
        themeToggle.querySelector("i");

    if (
        document.body.classList.contains(
            "light-mode"
        )
    ) {

        icon.classList.remove(
            "fa-moon"
        );

        icon.classList.add(
            "fa-sun"
        );

    }
    else {

        icon.classList.remove(
            "fa-sun"
        );

        icon.classList.add(
            "fa-moon"
        );

    }

});


// =========================
// PARALLAX BLOBS
// =========================

window.addEventListener("scroll", () => {

    const value =
        window.scrollY;

    blob1.style.transform =
        `translateY(${value * 0.08}px)`;

    blob2.style.transform =
        `translateY(${value * -0.05}px)`;

    blob3.style.transform =
        `translateY(${value * 0.04}px)`;

});


// =========================
// PAGE LOAD ANIMATION
// =========================

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});