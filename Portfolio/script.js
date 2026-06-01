window.onload = function () {
    alert("Welcome to Marjon Orosco's Portfolio!");
};

const form = document.querySelector("form");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    alert("Thank you for your message!");

    form.reset();
});


const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {
    button.addEventListener("mouseover", function () {
        console.log("Viewing project...");
    });
});

const currentTime = new Date();

console.log("Current Time: " + currentTime.toLocaleTimeString());