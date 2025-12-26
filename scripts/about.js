document.querySelectorAll(".heart").forEach(heart => {
    heart.addEventListener("click", () => {
        heart.classList.toggle("active");
    });
});

// ---------
const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    alert("Thank you! Your message has been sent.");

    form.reset();
});
