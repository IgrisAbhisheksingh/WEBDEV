const element = document.getElementById("yourId");
const button = document.getElementById("btn");

button.addEventListener("click", () => {
    if (element.style.display === "none") {
        element.style.display = "block";  // show
    } else {
        element.style.display = "none";   // hide
    }
});
