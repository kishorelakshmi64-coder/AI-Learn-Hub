
// AI LEARN HUB - JavaScript

document.addEventListener("DOMContentLoaded", function () {

    // Explore AI Button
    const exploreButton = document.querySelector(".nav-btn");

    exploreButton.addEventListener("click", function () {
        document.querySelector("#courses").scrollIntoView({
            behavior: "smooth"
        });
    });

    // Welcome Message
    console.log("AI Learn Hub Loaded Successfully!");

});
