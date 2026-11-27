const params = new URLSearchParams(window.location.search);

function formatDate(timestamp) {
    if (!timestamp) {
        return "";
    }
    return new Date(timestamp).toLocaleString("en-US", {
        dateStyle: "long",
        timeStyle: "short"
    });
}

document.getElementById("first").textContent = params.get("first");
document.getElementById("last").textContent = params.get("last");
document.getElementById("email").textContent = params.get("email");
document.getElementById("phone").textContent = params.get("phone");
document.getElementById("organization").textContent = params.get("organization");
document.getElementById("timestamp").textContent = formatDate(params.get("timestamp"));
