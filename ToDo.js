const lists = document.querySelector(".lists");
const dropdownbtn = document.querySelector("#dropdown");

dropdownbtn.addEventListener("click", () => {
    toggleDropDown();
});

function toggleDropDown(){
    lists.classList.toggle("click");
}

// function save (){
//     const AddTask = document.getElementById("AddTask");
// }



function saveTask() { 
    const input = document.getElementById("AddTask"); 
    const task = input.value.trim(); 
    if (task === "") return; 
    let tasks = JSON.parse(localStorage.getItem("tasks")) || []; 
    tasks.push(task); 
    localStorage.setItem("tasks", JSON.stringify(tasks)); 
    input.value = ""; displayTasks(); 
} 
function displayTasks() { 
    const saveDiv = document.getElementById("save"); 
    saveDiv.innerHTML = ""; 
    
    let tasks = JSON.parse(localStorage.getItem("tasks")) || []; 
    tasks.forEach((task, index) => { 
        const p = document.createElement("p");
         p.textContent = task;

         
         const delBtn = document.createElement("button"); 
         delBtn.innerHTML = '<i class="fa-solid fa-trash"></i>'; 
         delBtn.onclick = () => { 
            tasks.splice(index, 1); 
            localStorage.setItem("tasks", JSON.stringify(tasks)); 
            displayTasks(); 
        };
             p.appendChild(delBtn);
              saveDiv.appendChild(p);
             }); 
            } 
            document.getElementById("clear").addEventListener("click", ()=> {
                localStorage.removeItem("tasks"); 
                displayTasks();
            });
            window.onload = displayTasks;

