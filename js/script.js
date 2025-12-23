console.log("SCRIPT OK");
document.addEventListener("DOMContentLoaded", function () {
    setupMenu();
    setupDarkMode();
    setupCarousel();
    setupReveal();
    setupContactFormValidation();
});

/* --------- MENU BURGER --------- */
function setupMenu() {
    const menuBtn = document.getElementById("menuBtn");
    const nav = document.getElementById("mainNav");
    if (!menuBtn || !nav) return;

    menuBtn.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
}

/* --------- DARK MODE --------- */
function setupDarkMode() {
    const toggle = document.getElementById("darkToggle");
    if (!toggle) return;

    const saved = localStorage.getItem("theme");
    if (saved === "dark") {
        document.body.classList.add("dark");
    }

    updateDarkIcon(toggle);

    toggle.addEventListener("click", () => {
        document.body.classList.toggle("dark");
        const isDark = document.body.classList.contains("dark");
        localStorage.setItem("theme", isDark ? "dark" : "light");
        updateDarkIcon(toggle);
    });
}

function updateDarkIcon(btn) {
    if (!btn) return;
    const isDark = document.body.classList.contains("dark");
    btn.textContent = isDark ? "☀️" : "🌙";
    btn.setAttribute(
        "aria-label",
        isDark ? "Désactiver le mode sombre" : "Activer le mode sombre"
    );
}

/* --------- CARROUSEL ACTUALITÉS (slides + flèches) --------- */
function setupCarousel() {
    const slides = document.querySelectorAll(".carousel-slide");
    const dots = document.querySelectorAll(".carousel-dots .dot");
    const leftArrow = document.querySelector(".carousel-arrow.left");
    const rightArrow = document.querySelector(".carousel-arrow.right");

    if (!slides.length || !dots.length) return;

    let index = 0;
    let intervalId = null;

    function showSlide(i) {
        slides.forEach((slide, idx) => {
            slide.classList.toggle("active", idx === i);
        });
        dots.forEach((dot, idx) => {
            dot.classList.toggle("active", idx === i);
        });
        index = i;
    }

    function nextSlide() {
        const next = (index + 1) % slides.length;
        showSlide(next);
    }

    function prevSlide() {
        const prev = (index - 1 + slides.length) % slides.length;
        showSlide(prev);
    }

    function startAuto() {
        intervalId = setInterval(nextSlide, 5000);
    }

    function resetAuto() {
        if (intervalId) clearInterval(intervalId);
        startAuto();
    }

    dots.forEach((dot, i) => {
        dot.addEventListener("click", () => {
            showSlide(i);
            resetAuto();
        });
    });

    if (rightArrow) {
        rightArrow.addEventListener("click", () => {
            nextSlide();
            resetAuto();
        });
    }

    if (leftArrow) {
        leftArrow.addEventListener("click", () => {
            prevSlide();
            resetAuto();
        });
    }

    showSlide(0);
    startAuto();
}

function setupReveal() {
    const elements = document.querySelectorAll(".reveal");
    if (!elements.length) return;

    // 1) Afficher immédiatement ce qui est déjà visible à l'écran
    const showVisibleNow = () => {
        elements.forEach((el) => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight * 0.9) {
                el.classList.add("visible");
            }
        });
    };

    showVisibleNow();

    // 2) Observer pour le reste (si supporté)
    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1 }
        );

        elements.forEach((el) => {
            if (!el.classList.contains("visible")) observer.observe(el);
        });
    } else {
        // 3) Fallback scroll ancien navigateur
        window.addEventListener("scroll", showVisibleNow, { passive: true });
    }
}

/* --------- VALIDATION FORMULAIRE CONTACT --------- */
function setupContactFormValidation() {
    const form = document.getElementById("contactForm");
    if (!form) return;

    const messageBox = form.querySelector(".form-message");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = form.name.value.trim();
        const email = form.email.value.trim();
        const subject = form.subject.value.trim();
        const message = form.message.value.trim();

        if (!name || !email || !message) {
            showFormMessage(
                "Merci de remplir tous les champs obligatoires (*).",
                "error",
                messageBox
            );
            return;
        }

        if (!isValidEmail(email)) {
            showFormMessage("L’adresse email n’est pas valide.", "error", messageBox);
            return;
        }

        if (message.length < 10) {
            showFormMessage(
                "Le message doit contenir au moins 10 caractères.",
                "error",
                messageBox
            );
            return;
        }

        showFormMessage(
            "Votre message a bien été envoyé (simulation).",
            "success",
            messageBox
        );
        form.reset();
    });
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showFormMessage(text, type, box) {
    if (!box) return;
    box.textContent = text;
    box.style.color = type === "error" ? "#c0392b" : "#27ae60";
}
