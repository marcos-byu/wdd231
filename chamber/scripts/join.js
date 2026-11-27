document.getElementById("timestamp").value = new Date().toISOString();

const modalLinks = document.querySelectorAll("[data-modal]");
const closeButtons = document.querySelectorAll(".close-modal");

modalLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
        event.preventDefault();
        document.getElementById(link.dataset.modal).showModal();
    });
});

closeButtons.forEach((button) => {
    button.addEventListener("click", () => {
        button.closest("dialog").close();
    });
});
