// ================================
// Mobile Navigation
// ================================

const menu = document.querySelector("#menu-icon");
const navbar = document.querySelector(".navbar");

menu.onclick = () => {
    menu.classList.toggle("bx-x");
    navbar.classList.toggle("active");
};

// Close menu when scrolling
window.addEventListener("scroll", () => {
    menu.classList.remove("bx-x");
    navbar.classList.remove("active");

    // Sticky header shadow effect
    const header = document.querySelector("header");

    if (window.scrollY > 50) {
        header.style.boxShadow = "0 10px 30px rgba(0,0,0,.1)";
    } else {
        header.style.boxShadow = "0 10px 30px rgba(0,0,0,.08)";
    }
});

// Close menu after clicking a navigation link
document.querySelectorAll(".navbar a").forEach(link => {
    link.addEventListener("click", () => {
        menu.classList.remove("bx-x");
        navbar.classList.remove("active");
    });
});

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

console.log("LuxeNest Furniture Website Loaded Successfully!");