// Mode sombre
const toggle = document.getElementById("checkbox");

toggle.addEventListener("change", () => {
    if (toggle.checked) {
        document.documentElement.setAttribute("data-theme", "dark");
    } else {
        document.documentElement.removeAttribute("data-theme");
    }
});

// Animation des cartes
const cards = document.querySelectorAll(".card");

cards.forEach((card, index) => {
    setTimeout(() => {
        card.classList.add("visible");
    }, index * 300);
});