const fs = require("fs/promises");
const path = require("path");
let filePath = path.join(__dirname, "data", "todos.json");

async function addTodo(newTodo) {
  try {
   
  } catch (error) {
    throw new Error(error);
  }
}

async function updateTodo(id, newName) {
  try {
    
  } catch (error) {
    throw new Error(error);
  }
}

async function deleteTodo(id) {
  try {
    
  } catch (error) {
    throw new Error(error);
  }
}

async function increasePriority(id) {
  try {
    id = Number(id);
    // 1. Get existing todos
    let allTodos = await fs.readFile(filePath, 'utf-8');
    allTodos = JSON.parse(allTodos);
    // 2. Delete the todo
    let indx = allTodos.findIndex((item) => item.id === id);
    if (indx <= 0) return;
    if (indx >= allTodos.length) return;
    [allTodos[indx - 1], allTodos[indx]] = [allTodos[indx], allTodos[indx - 1]];
    // 3. Write the new Todos
    await fs.writeFile(filePath, JSON.stringify(allTodos));
  } catch (error) {
    throw new Error(error);
  }
}

async function decreasePriority(id) {
  try {
    id = Number(id);
    // 1. Get existing todos
    let allTodos = await fs.readFile(filePath, 'utf-8');
    allTodos = JSON.parse(allTodos);
    // 2. Delete the todo
    let indx = allTodos.findIndex((item) => item.id === id);
    if (indx < 0) return;
    if (indx >= allTodos.length - 1) return;
    [allTodos[indx + 1], allTodos[indx]] = [allTodos[indx], allTodos[indx + 1]];
    // 3. Write the new Todos
    await fs.writeFile(filePath, JSON.stringify(allTodos));
  } catch (error) {
    throw new Error(error);
  }
}

async function getTodos() {
  try {
    let allTodos = await fs.readFile(filePath, 'utf-8');
    allTodos = JSON.parse(allTodos)
    console.log("All Todos", allTodos)
    return allTodos;
  } catch (error) {
    throw new Error(error);
  }
}

module.exports = {
  addTodo,
  deleteTodo,
  updateTodo,
  increasePriority,
  decreasePriority,
  getTodos,
};