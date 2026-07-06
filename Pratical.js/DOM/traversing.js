// UI Variables
// const form = document.querySelector("#task-form");
// const taskInput = document.querySelector("#task");
// const taskList = document.querySelector(".collection");
// const clearBtn = document.querySelector(".clear-tasks");
// const filter = document.querySelector("#search");

// // Load Event Listeners
// loadEventListeners();

// function loadEventListeners() {
//     form.addEventListener("submit", addTask);
//     taskList.addEventListener("click", removeTask); // ✅ event delegation
//     clearBtn.addEventListener("click", clearTasks);
//     filter.addEventListener("keyup", filterTasks);
// }

// // Add Task
// function addTask(e) {
//     e.preventDefault();

//     if (taskInput.value === "") {
//         alert("Please enter a task");
//         return;
//     }

//     // Create li
//     const li = document.createElement("li");
//     li.className = "collection-item";
//     li.textContent = taskInput.value;

//     // Create delete button
//     const link = document.createElement("a");
//     link.className = "delete-item secondary-content";
//     link.innerHTML = '<i class="fa fa-remove"></i>';

//     li.appendChild(link);
//     taskList.appendChild(li);

//     // Clear input
//     taskInput.value = "";
// }

// // Remove Task (Event Delegation)
// function removeTask(e) {
//     const deleteBtn = e.target.closest(".delete-item");

//     if (deleteBtn) {
//         if (confirm("Delete this task?")) {
//             deleteBtn.parentElement.remove();
//         }
//     }
// }

// // Clear All Tasks
// function clearTasks(e) {
//     e.preventDefault();

//     taskList.innerHTML = "";
//     filter.value = ""; // reset search
// }

// // Filter Tasks (Search)
// function filterTasks(e) {
//     const text = e.target.value.toLowerCase();

//     const items = document.querySelectorAll(".collection-item");

//     items.forEach(function (item) {
//         const itemText = item.textContent.toLowerCase();

//         if (itemText.includes(text)) {
//             item.style.display = "block";
//         } else {
//             item.style.display = "none";
//         }
//     });
// }

// Nodes --> text Node, Element Node, Root Node;

// Onclick Inline event handler

// function traversing()
// {
//     let el=document.querySelector(".child1");
//     console.log(el.parentElement);
//     console.log(el.parentNode);
// } traversing()

// function selectChild()
// {
//     let getElementByClass=document.querySelector(".parent");
//     console.log(getElementByClass);
    
//     console.log(getElementByClass.childElementCount);
//     console.log(getElementByClass.childNodes); //text,div,text. Node returns text node as well as element node
//     console.log(getElementByClass.children); // Html Collection returns Element Node
//     console.log(getElementByClass.firstChild);
//     console.log(getElementByClass.firstElementChild);
//     console.log(getElementByClass.lastChild);
//     console.log(getElementByClass.lastElementChild);
 
// }
// selectChild()

//Siblings

function selectSiblings()
{
    let childs=document.querySelector(".child1");
    console.log(childs.nextSibling);
    console.log(childs.nextElementSibling);
    console.log(childs.previousSibling);
    
}
selectSiblings()



// const task=document.querySelector("h1");
// console.log(task.className);
