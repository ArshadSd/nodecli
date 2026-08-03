"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.calcCommand = void 0;
const commander_1 = require("commander");
const chalk_1 = __importDefault(require("chalk"));
exports.calcCommand = new commander_1.Command('calc')
    .description('Calculator utilities');
exports.calcCommand
    .command('add <a> <b>')
    .description('Add two numbers')
    .action((a, b) => {
    const result = Number(a) + Number(b);
    console.log(chalk_1.default.green(`Result: ${result}`));
});
exports.calcCommand
    .command('sub <a> <b>')
    .description('Subtract two numbers')
    .action((a, b) => {
    const result = Number(a) - Number(b);
    console.log(chalk_1.default.green(`Result: ${result}`));
});
exports.calcCommand
    .command('mul <a> <b>')
    .description('Multiply two numbers')
    .action((a, b) => {
    const result = Number(a) * Number(b);
    console.log(chalk_1.default.green(`Result: ${result}`));
});
exports.calcCommand
    .command('div <a> <b>')
    .description('Divide two numbers')
    .action((a, b) => {
    if (Number(b) === 0) {
        console.log(chalk_1.default.red('Error: Division by zero'));
        return;
    }
    const result = Number(a) / Number(b);
    console.log(chalk_1.default.green(`Result: ${result}`));
});
exports.calcCommand
    .command('percentage <part> <total>')
    .description('Calculate percentage')
    .action((part, total) => {
    if (Number(total) === 0) {
        console.log(chalk_1.default.red('Error: Total cannot be zero'));
        return;
    }
    const result = (Number(part) / Number(total)) * 100;
    console.log(chalk_1.default.green(`Result: ${result}%`));
});
