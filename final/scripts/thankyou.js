const params = new URLSearchParams(window.location.search);

const date = new Date(params.get("timestamp"));

document.getElementById("name").textContent = params.get("name");
document.getElementById("email").textContent = params.get("email");
document.getElementById("recipe").textContent = params.get("recipe");
document.getElementById("region").textContent = params.get("region");
document.getElementById("difficulty").textContent = params.get("difficulty");
document.getElementById("ingredients").textContent = params.get("ingredients");
document.getElementById("date").textContent = date.toLocaleString("en-US", { dateStyle: "long", timeStyle: "short" });
