const modal = document.querySelector("#recipe-modal");

export function openModal(recipe) {
    const ingredients = recipe.ingredients.map((item) => `<li>${item}</li>`).join("");

    modal.innerHTML = `
        <button type="button" class="close-modal" aria-label="Close recipe details">✖</button>
        <h2 id="modal-title">${recipe.name}</h2>
        <img src="images/${recipe.image}" alt="${recipe.name}" width="400" height="267">
        <p>${recipe.description}</p>
        <p><strong>Region:</strong> ${recipe.region} | <strong>Time:</strong> ${recipe.time} min | <strong>Difficulty:</strong> ${recipe.difficulty} | <strong>Servings:</strong> ${recipe.servings}</p>
        <h3>Ingredients</h3>
        <ul>${ingredients}</ul>
    `;

    modal.querySelector(".close-modal").addEventListener("click", () => {
        modal.close();
    });

    modal.showModal();
}

modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        modal.close();
    }
});
