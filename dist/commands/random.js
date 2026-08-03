"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.randomCommand = void 0;
const commander_1 = require("commander");
const chalk_1 = __importDefault(require("chalk"));
exports.randomCommand = new commander_1.Command('random')
    .description('Random utilities');
exports.randomCommand
    .command('number <min> <max>')
    .description('Generate a random number between min and max')
    .action((min, max) => {
    const minNum = Math.ceil(Number(min));
    const maxNum = Math.floor(Number(max));
    if (minNum > maxNum) {
        console.log(chalk_1.default.red('Error: Min cannot be greater than max'));
        return;
    }
    const result = Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum;
    console.log(chalk_1.default.green(`Random Number: ${result}`));
});
exports.randomCommand
    .command('password [length]')
    .description('Generate a random password')
    .action((length) => {
    const len = length ? Number(length) : 12;
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?';
    let password = '';
    for (let i = 0; i < len; i++) {
        password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    console.log(chalk_1.default.green(`Password: ${password}`));
});
exports.randomCommand
    .command('quote')
    .description('Get a random programming quote')
    .action(() => {
    const quotes = [
        "Talk is cheap. Show me the code. - Linus Torvalds",
        "Programs must be written for people to read, and only incidentally for machines to execute. - Harold Abelson",
        "Always code as if the guy who ends up maintaining your code will be a violent psychopath who knows where you live. - John Woods",
        "Any fool can write code that a computer can understand. Good programmers write code that humans can understand. - Martin Fowler",
        "First, solve the problem. Then, write the code. - John Johnson"
    ];
    const result = quotes[Math.floor(Math.random() * quotes.length)];
    console.log(chalk_1.default.cyan(result));
});
