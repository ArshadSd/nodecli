#!/usr/bin/env node
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const commander_1 = require("commander");
const chalk_1 = __importDefault(require("chalk"));
const figlet_1 = __importDefault(require("figlet"));
const notes_1 = require("./commands/notes");
const todo_1 = require("./commands/todo");
const calc_1 = require("./commands/calc");
const random_1 = require("./commands/random");
const uuid_1 = require("./commands/uuid");
const system_1 = require("./commands/system");
const files_1 = require("./commands/files");
const program = new commander_1.Command();
// Display CLI Banner
const isHelpOrNoArgs = process.argv.length === 2 || process.argv.includes('-h') || process.argv.includes('--help');
if (isHelpOrNoArgs) {
    console.log(chalk_1.default.cyan(figlet_1.default.textSync('DevTool', { horizontalLayout: 'full' })));
}
program
    .name('devtool')
    .description('A comprehensive Node.js CLI Utility for developers')
    .version('1.0.0', '-v, --version', 'Output the current version');
// Register commands
program.addCommand(notes_1.notesCommand);
program.addCommand(todo_1.todoCommand);
program.addCommand(calc_1.calcCommand);
program.addCommand(random_1.randomCommand);
program.addCommand(uuid_1.uuidCommand);
program.addCommand(system_1.systemCommand);
program.addCommand(files_1.filesCommand);
// Handle unknown commands
program.on('command:*', function (operands) {
    console.error(chalk_1.default.red(`\nerror: unknown command '${operands[0]}'\n`));
    program.outputHelp();
    process.exitCode = 1;
});
// Parse commands
program.parse(process.argv);
// If no arguments provided, output help
if (!process.argv.slice(2).length) {
    program.outputHelp();
}
