function openPopup() {
    document.getElementById("popup").style.display = "flex";
}

function closePopup() {
    document.getElementById("popup").style.display = "none";
}

// GET отправка формы
document.getElementById("ticketForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const params = new URLSearchParams(new FormData(this)).toString();

    // пример GET запроса
    fetch("https://example.com/submit?" + params, {
        method: "GET"
    });

    alert("Заявка відправлена!");
    closePopup();
})


// FORM VALIDATION
document.getElementById("contactForm").addEventListener("submit", function(e) {
    const name = this.name.value.trim();
    const email = this.email.value.trim();
    const message = this.message.value.trim();

    if (!name || !email || !message) {
        alert("Заповніть всі поля!");
        e.preventDefault();
        return;
    }

    if (!email.includes("@")) {
        alert("Невірний email");
        e.preventDefault();
    }
});

// SMOOTH SCROLL
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href"))
            .scrollIntoView({ behavior: "smooth" });
    });
});