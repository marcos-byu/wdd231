import { getRecipes } from "./data.mjs";

const featuredDiv = document.querySelector("#featured");

async function showFeatured() {
    const recipes = await getRecipes();
    const easyRecipes = recipes.filter((recipe) => recipe.difficulty === "Easy");
    easyRecipes.sort(() => Math.random() - 0.5);
    const featured = easyRecipes.slice(0, 3);

    featured.forEach((recipe) => {
        const card = document.createElement("div");
        card.classList.add("featured-card");

        card.innerHTML = `
            <img src="images/${recipe.image}" alt="${recipe.name}" width="400" height="267" loading="lazy">
            <div class="featured-text">
                <h3>${recipe.name}</h3>
                <p>${recipe.region}</p>
                <p>${recipe.time} min | ${recipe.difficulty}</p>
            </div>
        `;

        featuredDiv.appendChild(card);
    });
}

showFeatured();
