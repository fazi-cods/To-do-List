// var todos = []

// var updateButton = document.getElementById("update-btn")
// var addButton = document.getElementById("add-btn")

// function addTodo(){
//     var inputElement = document.getElementById("todo")

//     if(inputElement.value === ''){
//         alert("please write something!")
//         return
//     } 

//     todos.push(inputElement.value)
//     inputElement.value = ""
//     showList()
// }

// function showList(){
//     var listItems = document.getElementById("todo-list")

//     listItems.innerHTML = ""
//     for(var i= 0; i < todos.length ; i++){
//         listItems.innerHTML += `<li> ${todos[i]} <button onclick="deleteTodo(${i})">Delete </button> </li>`
//     }
// }


// function deleteTodo(index){
//     todos.splice(index,1)
//     showList()
// }
var inputs = [];
var updateButton = document.getElementById("update-button");
var addButton = document.getElementById("add-button");
var inputElement = document.getElementById("todo");
var editIndex 

function addTodo(){
    if(inputElement.value === ""){
        alert("Enter Your To Do Work")
    return;
    }
    inputs.push(inputElement.value);
    inputElement.value = "";
    showList();
}

function showList(){
    var listItem = document.getElementById("todo-list");
    listItem.innerHTML = "";
    for(var i=0; i<inputs.length; i++){
        listItem.innerHTML +=`<li> ${inputs[i]} <button id="edit-button" onclick="editTodo(${i})">Edit </button> <button id="delete-button" onclick="deleteTodo(${i})">Delete </button></li>`
    }
}

function deleteTodo(index){
    inputs.splice(index,1);
    showList();
}

function editTodo(index){
    inputElement.value = inputs[index];
    editIndex = index;
    addButton.style.display = "none";
    updateButton.style.display = "inline-block";
}

function updateTodo(){
    if(inputElement.value === ""){
        alert("To Edit todo Write Some Text!")
        return;
    }

    inputs[editIndex] = inputElement.value;
    inputElement.value = "";

    addButton.style.display ="inline-block";
    updateButton.style.display ="none";
    showList();
}