const input = document.getElementById('todo-input');
const output = document.getElementById('todo-list');
const addButton = document.getElementById('add-btn');

addEventListener("click",()=>{
    const todotext = input.value.trim();
    if(todotext !==""){
        const li = document.createElement('li');
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = "Delete";
        li.textContent = todotext;
        li.appendChild(deleteBtn);
        deleteBtn.addEventListener("click",()=>{  
            li.remove();
        })  
        output.appendChild(li);
        input.value = "";
    }
})

