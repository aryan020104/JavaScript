let button = document.getElementById("btn");

let color = [
    "red",
    "blue",
    "black",
    "purple",
    "yellow",
    "pink",
];



button.addEventListener("click", function () {
    let randomIndex = Math.floor(Math.random() * color.length);
    console.log(randomIndex);
    console.log(color[randomIndex]);
    document.body.style.backgroundColor = color[randomIndex];
});