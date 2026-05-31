let countValue = 0;

let count = document.getElementById("count");
let increasebtn = document.getElementById("increase");
let decreasebtn = document.getElementById("decrease");
let resetbtn = document.getElementById("reset");
increasebtn.addEventListener("click", function () {

    countValue = countValue + 1;
    count.textContent = countValue;
});

decreasebtn.addEventListener("click", function () {
    countValue = countValue - 1;
    count.textContent = countValue;
})

resetbtn.addEventListener("click", function () {
    countValue = 0;
    count.textContent = countValue;
})