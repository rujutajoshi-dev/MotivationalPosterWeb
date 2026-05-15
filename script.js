document.querySelectorAll(".card button").forEach(button => {
    button.addEventListener("click", function (e) {
        let circle = document.createElement("span");
        circle.classList.add("ripple");

        let rect = button.getBoundingClientRect();
        circle.style.left = e.clientX - rect.left + "px";
        circle.style.top = e.clientY - rect.top + "px";

        button.appendChild(circle);

        setTimeout(() => {
            circle.remove();
        }, 500);
    });
});
const buttons = document.querySelectorAll(".card button");
const popup = document.getElementById("popup");
const popupText = document.getElementById("popupText");
const closeBtn = document.getElementById("closeBtn");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        popup.style.display = "flex";
        popupText.innerText = button.getAttribute("data-quote");
    });
});

closeBtn.addEventListener("click", () => {
    popup.style.display = "none";
});

window.addEventListener("click", (e) => {
    if (e.target === popup) {
        popup.style.display = "none";
    }
});