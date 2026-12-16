// Mobile menu: open and close with the hamburger icon
const hamburger = document.querySelector(".hamburger_menu");
const mobileMenu = document.querySelector(".mobile_menu");

function setMenu(open) {
    mobileMenu.classList.toggle("open", open);
    hamburger.setAttribute("aria-expanded", open ? "true" : "false");
    hamburger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

hamburger.addEventListener("click", function () {
    setMenu(!mobileMenu.classList.contains("open"));
});

// Close the menu again after a link is clicked
mobileMenu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        setMenu(false);
    });
});

// Close the menu with the Escape key
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        setMenu(false);
    }
});
