/* =============================================================
   GSAP animations for Robin Lim · Superfruits Valley
   Animates every section using ScrollTrigger
   ============================================================= */

document.documentElement.classList.add("js");

window.addEventListener("DOMContentLoaded", () => {
    if (typeof gsap === "undefined") {
        console.warn("GSAP not loaded, skipping animations.");
        document.querySelectorAll("[data-animate]").forEach(el => {
            el.style.opacity = "1";
            el.style.transform = "none";
        });
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ---------- Hero: animate on load ---------- */
    const heroItems = document.querySelectorAll(".hero-inner [data-animate]");
    if (heroItems.length) {
        gsap.to(heroItems, {
            opacity: 1,
            y: 0,
            x: 0,
            scale: 1,
            duration: reduceMotion ? 0 : 0.9,
            ease: "power3.out",
            stagger: 0.15,
            delay: 0.2
        });
    }

    /* ---------- Generic scroll-triggered sections ---------- */
    document.querySelectorAll("[data-animate]").forEach(el => {
        if (el.closest(".hero-inner")) return; // hero handled above

        ScrollTrigger.create({
            trigger: el,
            start: "top 85%",
            once: true,
            onEnter: () => {
                gsap.to(el, {
                    opacity: 1,
                    y: 0,
                    x: 0,
                    scale: 1,
                    duration: reduceMotion ? 0 : 0.8,
                    ease: "power2.out"
                });
            }
        });
    });

    /* ---------- Card grids: stagger ---------- */
    document.querySelectorAll(".cards").forEach(grid => {
        const items = grid.querySelectorAll(".card");
        if (!items.length) return;
        gsap.set(items, { opacity: 0, y: 40 });
        ScrollTrigger.create({
            trigger: grid,
            start: "top 80%",
            once: true,
            onEnter: () => {
                gsap.to(items, {
                    opacity: 1,
                    y: 0,
                    duration: reduceMotion ? 0 : 0.7,
                    ease: "power3.out",
                    stagger: 0.12
                });
            }
        });
    });

    /* ---------- Feature list: stagger ---------- */
    document.querySelectorAll(".feature-list").forEach(list => {
        const items = list.querySelectorAll("li");
        if (!items.length) return;
        gsap.set(items, { opacity: 0, y: 14, scale: 0.96 });
        ScrollTrigger.create({
            trigger: list,
            start: "top 85%",
            once: true,
            onEnter: () => {
                gsap.to(items, {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: reduceMotion ? 0 : 0.45,
                    ease: "back.out(1.4)",
                    stagger: 0.05
                });
            }
        });
    });

    /* ---------- Stat strip: count up ---------- */
    document.querySelectorAll(".stat-strip").forEach(strip => {
        const numbers = strip.querySelectorAll(".stat .n");
        if (!numbers.length) return;
        gsap.set(strip, { opacity: 0, y: 20 });
        ScrollTrigger.create({
            trigger: strip,
            start: "top 80%",
            once: true,
            onEnter: () => {
                gsap.to(strip, {
                    opacity: 1,
                    y: 0,
                    duration: reduceMotion ? 0 : 0.6,
                    ease: "power2.out"
                });
                if (reduceMotion) return;
                numbers.forEach(num => {
                    const target = parseFloat(num.dataset.count);
                    if (Number.isNaN(target)) return;
                    const suffix = num.dataset.suffix || "";
                    const obj = { v: 0 };
                    gsap.to(obj, {
                        v: target,
                        duration: 1.4,
                        ease: "power1.out",
                        onUpdate: () => {
                            num.textContent = Math.round(obj.v) + suffix;
                        }
                    });
                });
            }
        });
    });

    /* ---------- Split layouts: text + image from opposite sides ---------- */
    document.querySelectorAll(".split").forEach(split => {
        const text = split.querySelector(".split-text");
        const image = split.querySelector(".split-image");
        if (!text || !image) return;
        const reverse = split.classList.contains("split--reverse");
        gsap.set(text,  { opacity: 0, x: reverse ?  60 : -60 });
        gsap.set(image, { opacity: 0, x: reverse ? -60 :  60 });
        ScrollTrigger.create({
            trigger: split,
            start: "top 78%",
            once: true,
            onEnter: () => {
                gsap.to([text, image], {
                    opacity: 1,
                    x: 0,
                    duration: reduceMotion ? 0 : 0.9,
                    ease: "power3.out",
                    stagger: 0.15
                });
            }
        });
    });

    /* ---------- Section eyebrows: subtle wipe ---------- */
    document.querySelectorAll(".eyebrow").forEach(el => {
        gsap.set(el, { opacity: 0, x: -20 });
        ScrollTrigger.create({
            trigger: el,
            start: "top 90%",
            once: true,
            onEnter: () => {
                gsap.to(el, {
                    opacity: 1,
                    x: 0,
                    duration: reduceMotion ? 0 : 0.6,
                    ease: "power2.out"
                });
            }
        });
    });

    /* ---------- Welcome card: slide & fade ---------- */
    document.querySelectorAll(".welcome-card").forEach(card => {
        gsap.set(card, { opacity: 0, y: 30 });
        ScrollTrigger.create({
            trigger: card,
            start: "top 85%",
            once: true,
            onEnter: () => {
                gsap.to(card, {
                    opacity: 1,
                    y: 0,
                    duration: reduceMotion ? 0 : 0.9,
                    ease: "power3.out"
                });
            }
        });
    });

    /* ---------- Header brand pulse on load ---------- */
    const brand = document.querySelector(".brand");
    if (brand && !reduceMotion) {
        gsap.from(brand, {
            opacity: 0,
            y: -10,
            duration: 0.7,
            ease: "power2.out"
        });
    }

    /* ---------- Nav items stagger on load ---------- */
    const navItems = document.querySelectorAll(".nav-list li");
    if (navItems.length && !reduceMotion) {
        gsap.from(navItems, {
            opacity: 0,
            y: -8,
            duration: 0.5,
            ease: "power2.out",
            stagger: 0.06,
            delay: 0.15
        });
    }
});
