import { Command } from 'commander';
import chalk from 'chalk';
import { readData, writeData, TODO_FILE } from '../services/storage';
import { Todo } from '../types';

export const todoCommand = new Command('todo')
  .description('Manage your todo list');

todoCommand
  .command('add <task>')
  .description('Add a new todo')
  .action((task) => {
    const todos = readData<Todo[]>(TODO_FILE, []);
    const newTodo: Todo = {
      id: Date.now().toString(),
      task,
      done: false,
      createdAt: new Date().toISOString(),
    };
    todos.push(newTodo);
    writeData(TODO_FILE, todos);
    console.log(chalk.green('Todo added successfully!'));
  });

todoCommand
  .command('list')
  .description('List all todos')
  .action(() => {
    const todos = readData<Todo[]>(TODO_FILE, []);
    if (todos.length === 0) {
      console.log(chalk.yellow('No todos found.'));
      return;
    }
    todos.forEach((todo) => {
      const status = todo.done ? chalk.green('[x]') : chalk.yellow('[ ]');
      console.log(`${status} [${todo.id}] ${todo.task}`);
    });
  });

todoCommand
  .command('done <id>')
  .description('Mark a todo as done')
  .action((id) => {
    const todos = readData<Todo[]>(TODO_FILE, []);
    const todo = todos.find(t => t.id === id);
    if (!todo) {
      console.log(chalk.red('Todo not found.'));
      return;
    }
    todo.done = true;
    writeData(TODO_FILE, todos);
    console.log(chalk.green('Todo marked as done!'));
  });

todoCommand
  .command('delete <id>')
  .description('Delete a todo by ID')
  .action((id) => {
    const todos = readData<Todo[]>(TODO_FILE, []);
    const newTodos = todos.filter(t => t.id !== id);
    if (todos.length === newTodos.length) {
      console.log(chalk.red('Todo not found.'));
      return;
    }
    writeData(TODO_FILE, newTodos);
    console.log(chalk.green('Todo deleted successfully!'));
  });
