document.querySelectorAll(".heart").forEach(heart => {
    heart.addEventListener("click", () => {
        heart.classList.toggle("active");
    });
});



const dateElement = document.getElementById("date");


console.log("JavaScript подключён успешно");

// -----------


const shareLinks = document.querySelectorAll(".share a");

shareLinks.forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        alert("Функция шаринга может быть подключена позже");
    });
});

console.log("Interview section loaded");
