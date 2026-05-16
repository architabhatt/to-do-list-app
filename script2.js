const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const themeBtn = document.getElementById("themeBtn");

loadTasks();

function addTask() {
    if(taskInput.value === "") return;

    let li = document.createElement("li");
    li.innerHTML = `
        ${taskInput.value}
        <span onclick="this.parentElement.remove(); saveTasks()">❌</span>
    `;

    li.addEventListener("click", function(){
        li.classList.toggle("completed");
        saveTasks();
    });

    taskList.appendChild(li);
    taskInput.value = "";
    saveTasks();
}

function saveTasks(){
    localStorage.setItem("tasks", taskList.innerHTML);
}

function loadTasks(){
    taskList.innerHTML = localStorage.getItem("tasks") || "";

    document.querySelectorAll("li").forEach(li=>{
        li.addEventListener("click", function(){
            li.classList.toggle("completed");
            saveTasks();
        });
    });
}

themeBtn.addEventListener("click", ()=>{
    document.body.classList.toggle("dark");
});