/*First click → Hide text
Second click → Show text
Third click → Hide text
Fourth click → Show text */



let text = document.getElementById("text");
let button = document.getElementById("btn");

button.addEventListener("click", function () {

    if (text.style.display === 'none') {
        text.style.display = "block";
    }
    else {
        text.style.display = "none";
    }


}
)