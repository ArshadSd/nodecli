import { Command } from 'commander';
import chalk from 'chalk';

export const randomCommand = new Command('random')
  .description('Random utilities');

randomCommand
  .command('number <min> <max>')
  .description('Generate a random number between min and max')
  .action((min, max) => {
    const minNum = Math.ceil(Number(min));
    const maxNum = Math.floor(Number(max));
    if (minNum > maxNum) {
      console.log(chalk.red('Error: Min cannot be greater than max'));
      return;
    }
    const result = Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum;
    console.log(chalk.green(`Random Number: ${result}`));
  });

randomCommand
  .command('password [length]')
  .description('Generate a random password')
  .action((length) => {
    const len = length ? Number(length) : 12;
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?';
    let password = '';
    for (let i = 0; i < len; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    console.log(chalk.green(`Password: ${password}`));
  });

randomCommand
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
    console.log(chalk.cyan(result));
  });
