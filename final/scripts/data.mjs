const url = "data/recipes.json";

export async function getRecipes() {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("Could not load recipes.json");
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.log(error);
        return [];
    }
}
