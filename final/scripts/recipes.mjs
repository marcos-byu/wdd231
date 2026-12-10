import { getRecipes } from "./data.mjs";
import { openModal } from "./modal.mjs";

const recipeList = document.querySelector("#recipe-list");
const regionSelect = document.querySelector("#region");
const count = document.querySelector("#count");

let recipes = [];
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

function displayRecipes(list) {
    recipeList.innerHTML = "";

    list.forEach((recipe) => {
        const saved = favorites.includes(recipe.name);
        const card = document.createElement("section");
        card.classList.add("recipe");

        card.innerHTML = `
            <img src="images/${recipe.image}" alt="${recipe.name}" width="400" height="267" loading="lazy">
            <div class="recipe-info">
                <h2>${recipe.name}</h2>
                <p><strong>Region:</strong> ${recipe.region}</p>
                <p><strong>Time:</strong> ${recipe.time} min</p>
                <p><strong>Difficulty:</strong> ${recipe.difficulty}</p>
                <p><strong>Servings:</strong> ${recipe.servings}</p>
                <div class="recipe-buttons">
                    <button type="button" class="details">View Recipe</button>
                    <button type="button" class="favorite" aria-pressed="${saved}">${saved ? "★ Saved" : "☆ Save"}</button>
                </div>
            </div>
        `;

        card.querySelector(".details").addEventListener("click", () => {
            openModal(recipe);
        });

        card.querySelector(".favorite").addEventListener("click", (event) => {
            toggleFavorite(recipe.name, event.currentTarget);
        });

        recipeList.appendChild(card);
    });

    if (list.length === 0) {
        recipeList.innerHTML = `<p class="empty">You have no saved recipes yet. Click "☆ Save" on a recipe to add it here.</p>`;
    }

    count.textContent = `Showing ${list.length} of ${recipes.length} recipes`;
}

function toggleFavorite(name, button) {
    if (favorites.includes(name)) {
        favorites = favorites.filter((item) => item !== name);
        button.textContent = "☆ Save";
        button.setAttribute("aria-pressed", "false");
    } else {
        favorites.push(name);
        button.textContent = "★ Saved";
        button.setAttribute("aria-pressed", "true");
    }

    localStorage.setItem("favorites", JSON.stringify(favorites));

    if (regionSelect.value === "favorites") {
        filterRecipes();
    }
}

function filterRecipes() {
    const region = regionSelect.value;
    localStorage.setItem("region", region);

    if (region === "all") {
        displayRecipes(recipes);
    } else if (region === "favorites") {
        displayRecipes(recipes.filter((recipe) => favorites.includes(recipe.name)));
    } else {
        displayRecipes(recipes.filter((recipe) => recipe.region === region));
    }
}

regionSelect.addEventListener("change", filterRecipes);

async function init() {
    recipes = await getRecipes();
    regionSelect.value = localStorage.getItem("region") || "all";
    filterRecipes();
}

init();
