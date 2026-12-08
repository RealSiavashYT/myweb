
const chicken = document.querySelector(".custom-chicken");
const chickenImage = chicken?.querySelector("img");

const canUseCompanion = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
).matches;

if (chicken && chickenImage && canUseCompanion) {

    // موقعیت موس
    let mouseX = 0;
    let mouseY = 0;

    // موقعیت جوجه
    let chickenX = 0;
    let chickenY = 0;

    let lastMouseX = 0;
    let lastMoveTime = 0;

    let facingRight = true;
    let isMoving = false;

    const offsetX = 38;
    const offsetY = 28;
    const followSpeed = 0.12;

    // دریافت حرکت موس
    document.addEventListener("mousemove", (e) => {

        mouseX = e.clientX;
        mouseY = e.clientY;

        if (mouseX > lastMouseX + 1) {
            facingRight = true;
        } else if (mouseX < lastMouseX - 1) {
            facingRight = false;
        }

        lastMouseX = mouseX;
        lastMoveTime = performance.now();

        chicken.classList.add("visible");
    });

    // حرکت نرم جوجه
    function animateChicken() {

        const targetX = mouseX + (facingRight ? -offsetX : offsetX);
        const targetY = mouseY + offsetY;

        chickenX += (targetX - chickenX) * followSpeed;
        chickenY += (targetY - chickenY) * followSpeed;

        const moving =
            Math.abs(targetX - chickenX) > 1 ||
            Math.abs(targetY - chickenY) > 1;

        if (moving !== isMoving) {
            isMoving = moving;
            chicken.classList.toggle("walking", isMoving);
        }

        const direction = facingRight ? -1 : 1;
        
        chicken.style.transform =
            `translate3d(${chickenX}px, ${chickenY}px, 0)
             translate(-50%, -50%)
             scaleX(${direction})`;

        requestAnimationFrame(animateChicken);
    }

    animateChicken();

    // کلیک موس
    document.addEventListener("click", (e) => {

        // انیمیشن جوجه
        chicken.classList.remove("peck");
        void chicken.offsetWidth;
        chicken.classList.add("peck");

        // حلقه زرد
        const ring = document.createElement("div");

        ring.className = "click-ring";
        ring.style.left = e.clientX + "px";
        ring.style.top = e.clientY + "px";

        document.body.appendChild(ring);

        ring.addEventListener("animationend", () => {
            ring.remove();
        });

        // انفجار مکعبی
        for (let i = 0; i < 12; i++) {

            const pixel = document.createElement("div");

            pixel.className = "click-pixel";

            pixel.style.left = e.clientX + "px";
            pixel.style.top = e.clientY + "px";

            const angle = Math.random() * Math.PI * 2;
            const distance = 25 + Math.random() * 65;

            const moveX = Math.cos(angle) * distance;
            const moveY = Math.sin(angle) * distance;

            pixel.style.setProperty("--move-x", moveX + "px");
            pixel.style.setProperty("--move-y", moveY + "px");

            document.body.appendChild(pixel);

            pixel.addEventListener("animationend", () => {
                pixel.remove();
            });
        }
    });
}
document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (!menuToggle || !navLinks) return;

    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("open");
    });
});
