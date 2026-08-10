const input = document.querySelector("#taskInput");
const addBtn = document.querySelector("#addBtn");
const taskList = document.querySelector("#taskList");

addBtn.addEventListener("click", function () {
    const li = document.createElement("li");
    li.textContent = input.value;

    li.addEventListener("click", function () {
        li.remove();
    });

    taskList.appendChild(li);
    input.value = "";
});