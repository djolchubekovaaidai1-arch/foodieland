

const categories = [
    {
        image: "../images/breakfast.png",
        name: "Breakfast"
    },
    {
        image: "../images/vegan.png",
        name: "vegan"
    },
    {
        image: "../images/meat.png",
        name: "meat"
    },
    {
        image: "../images/dessert.png",
        name: "dessert"
    },
    {
        image: "../images/lunch.png",
        name: "lunch"
    },
    {
        image: "../images/chocolate.png",
        name: "chocolate"
    },
]

const categoriesBottom = document.querySelector(".categories-bottom");
categoriesBottom.innerHTML = "";
for (const category of categories) {
    categoriesBottom.innerHTML += `
     <div class="category-card">
                <img src="${category.image}" alt="">
                <p>${category.name}</p>
            </div>`
}
const recipes = [
    {
        title: "Big and Juicy Wagyu Beef Cheeseburger",
        img: "../images/burger.png",
        time: "30 Minutes",
        type: "Snack",
        like: "../images/redlike.svg"
    },
    {
        title: "Fresh Lime Roasted Salmon with Ginger Sauce",
        img: "../images/fish.png",
        time: "30 Minutes",
        type: "Fish",
        like: "../images/graylike.svg"
    },
    {
        title: "Strawberry Oatmeal Pancake with Honey Syrup",
        img: "../images/pancake.png",
        time: "30 Minutes",
        type: "Breakfast",
        like: "../images/graylike.svg"
    },
    {
        title: "Fresh and Healthy Mixed Mayonnaise Salad",
        img: "../images/fresh.png",
        time: "30 Minutes",
        type: "Healthy",
        like: "../images/redlike.svg"
    },
    {
        title: "Chicken Meatballs with Cream Cheese",
        img: "../images/chicen.png",
        time: "30 Minutes",
        type: "Meat",
        like: "../images/graylike.svg"
    },
    {
        title: "Fruity Pancake with Orange & Blueberry",
        img: "../images/fruit.png",
        time: "30 Minutes",
        type: "Sweet",
        like: "../images/redlike.svg"
    },
    {
        title: "The Best Easy One Pot Chicken and Rice",
        img: "../images/rice.png",
        time: "30 Minutes",
        type: "Snack",
        like: "../images/graylike.svg"
    },
    {
        title: "The Creamiest Creamy Chicken and Bacon Pasta",
        img: "../images/pasta.png",
        time: "30 Minutes",
        type: "Noodles",
        like: "../images/graylike.svg"
    },
];
const template = document.getElementById("card-template");
const container = document.querySelector(".recipes-cards");

template.style.display = "none";

recipes.forEach(item => {
    const clone = template.cloneNode(true);
    clone.style.display = "block";

    clone.querySelector(".card-top img").src = item.img;
    clone.querySelector("h3").textContent = item.title;
    clone.querySelector(".time").textContent = item.time;
    clone.querySelector(".type").textContent = item.type;

    container.appendChild(clone);
});

const btn = document.querySelector('.btn-learn');
btn.addEventListener('click', () => {
    alert("Let's cook!");
});


for (const card of cards) {
    const cardDiv = document.createElement("div");
    cardDiv.classList.add("r-card");

    cardDiv.innerHTML =
        `<div class="rate-like">
            <img src="${card.like}" alt="">
        </div>`
    cardsBottom.appendChild(cardDiv);
    const likeImg = cardDiv.querySelector(".rate-like img");
    likeImg.addEventListener("click", () => {
        likeImg.src = likeImg.src.includes("redlike.svg")
            ? "../images/graylike.svg"
            : "../images/redlike.svg";
    });

};

const posts = [
    "../images/i1.png",
    "../images/i2.png",
    "../images/i3.png",
    "../images/i4.png"
]

const instagram = document.querySelector(".instagram-cards")

for (const post of posts) {
    instagram.innerHTML += `<img src="${post}" alt="">`
}

