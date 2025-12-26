
document.querySelector(".play-btn").onclick = () => {
    alert("Видео пока не подключено, но кнопка работает!");
};


console.log("Ingredients page loaded");

console.log("Directions loaded");

document.querySelectorAll(".heart").forEach(heart => {
    heart.addEventListener("click", () => {
        heart.classList.toggle("active");
    });
});

