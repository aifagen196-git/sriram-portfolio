/* =====================================================
   LOADER
===================================================== */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if (loader) {

        setTimeout(() => {

            loader.style.opacity = "0";
            loader.style.visibility = "hidden";

        }, 800);

    }

});

/* =====================================================
   MOBILE NAVIGATION
===================================================== */

const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

if (hamburger) {

    hamburger.addEventListener("click", () => {

        navLinks.classList.toggle("active");

    });

}

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});

/* =====================================================
   TYPEWRITER EFFECT
===================================================== */

const typing = document.getElementById("typing");

const words = [
    "DevOps Engineer",
    "AWS & Azure Specialist",
    "Kubernetes Platform Engineer",
    "Terraform Expert",
    "Cloud Automation Engineer",
    "GitOps Practitioner",
    "DevSecOps Engineer"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {

    if (!typing) return;

    const currentWord = words[wordIndex];

    if (isDeleting) {

        typing.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

    } else {

        typing.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

    }

    let speed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentWord.length) {

        speed = 2000;
        isDeleting = true;

    } else if (isDeleting && charIndex === 0) {

        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 500;

    }

    setTimeout(typeEffect, speed);
}

typeEffect();

/* =====================================================
   REVEAL ANIMATION
===================================================== */

const revealElements = document.querySelectorAll(
    ".about-card, .timeline-item, .project-card, .skill-group, .cert-card, .education-card, .contact-card, .stat-card"
);

const revealObserver = new IntersectionObserver(

    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

            }

        });

    },

    {
        threshold: 0.15
    }

);

revealElements.forEach(element => {

    element.classList.add("reveal");

    revealObserver.observe(element);

});

/* =====================================================
   BACK TO TOP BUTTON
===================================================== */

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    if (!backToTop) return;

    if (window.scrollY > 500) {

        backToTop.style.display = "flex";

        backToTop.style.alignItems = "center";
        backToTop.style.justifyContent = "center";

    } else {

        backToTop.style.display = "none";

    }

});

if (backToTop) {

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}

/* =====================================================
   ACTIVE NAVIGATION LINK
===================================================== */

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.clientHeight;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === `#${current}`
        ) {
            link.classList.add("active");
        }

    });

});

/* =====================================================
   COUNTER ANIMATION
===================================================== */

const counters = document.querySelectorAll(".stat-card h3");

const counterObserver = new IntersectionObserver(

    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const counter = entry.target;

                const targetText = counter.innerText;

                let target = parseInt(
                    targetText.replace(/\D/g, "")
                );

                let count = 0;

                const increment = target / 50;

                const updateCounter = () => {

                    if (count < target) {

                        count += increment;

                        if (targetText.includes("%")) {

                            counter.innerText =
                                Math.floor(count) + "%";

                        } else if (targetText.includes("+")) {

                            counter.innerText =
                                Math.floor(count) + "+";

                        } else {

                            counter.innerText =
                                Math.floor(count);

                        }

                        requestAnimationFrame(updateCounter);

                    } else {

                        counter.innerText = targetText;

                    }

                };

                updateCounter();

                counterObserver.unobserve(counter);

            }

        });

    },

    {
        threshold: 0.5
    }

);

counters.forEach(counter => {

    counterObserver.observe(counter);

});

/* =====================================================
   SMOOTH SCROLL FOR ALL ANCHORS
===================================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});

/* =====================================================
   NAVBAR BACKGROUND ON SCROLL
===================================================== */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (!navbar) return;

    if (window.scrollY > 50) {

        navbar.style.background =
            "rgba(5,8,22,0.95)";

        navbar.style.backdropFilter =
            "blur(20px)";

    } else {

        navbar.style.background =
            "rgba(5,8,22,0.55)";

    }

});

/* =====================================================
   CURRENT YEAR IN FOOTER (OPTIONAL)
===================================================== */

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent =
        new Date().getFullYear();

}