"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.todoCommand = void 0;
const commander_1 = require("commander");
const chalk_1 = __importDefault(require("chalk"));
const storage_1 = require("../services/storage");
exports.todoCommand = new commander_1.Command('todo')
    .description('Manage your todo list');
exports.todoCommand
    .command('add <task>')
    .description('Add a new todo')
    .action((task) => {
    const todos = (0, storage_1.readData)(storage_1.TODO_FILE, []);
    const newTodo = {
        id: Date.now().toString(),
        task,
        done: false,
        createdAt: new Date().toISOString(),
    };
    todos.push(newTodo);
    (0, storage_1.writeData)(storage_1.TODO_FILE, todos);
    console.log(chalk_1.default.green('Todo added successfully!'));
});
exports.todoCommand
    .command('list')
    .description('List all todos')
    .action(() => {
    const todos = (0, storage_1.readData)(storage_1.TODO_FILE, []);
    if (todos.length === 0) {
        console.log(chalk_1.default.yellow('No todos found.'));
        return;
    }
    todos.forEach((todo) => {
        const status = todo.done ? chalk_1.default.green('[x]') : chalk_1.default.yellow('[ ]');
        console.log(`${status} [${todo.id}] ${todo.task}`);
    });
});
exports.todoCommand
    .command('done <id>')
    .description('Mark a todo as done')
    .action((id) => {
    const todos = (0, storage_1.readData)(storage_1.TODO_FILE, []);
    const todo = todos.find(t => t.id === id);
    if (!todo) {
        console.log(chalk_1.default.red('Todo not found.'));
        return;
    }
    todo.done = true;
    (0, storage_1.writeData)(storage_1.TODO_FILE, todos);
    console.log(chalk_1.default.green('Todo marked as done!'));
});
exports.todoCommand
    .command('delete <id>')
    .description('Delete a todo by ID')
    .action((id) => {
    const todos = (0, storage_1.readData)(storage_1.TODO_FILE, []);
    const newTodos = todos.filter(t => t.id !== id);
    if (todos.length === newTodos.length) {
        console.log(chalk_1.default.red('Todo not found.'));
        return;
    }
    (0, storage_1.writeData)(storage_1.TODO_FILE, newTodos);
    console.log(chalk_1.default.green('Todo deleted successfully!'));
});
