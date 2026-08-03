import { Command } from 'commander';
import chalk from 'chalk';

export const calcCommand = new Command('calc')
  .description('Calculator utilities');

calcCommand
  .command('add <a> <b>')
  .description('Add two numbers')
  .action((a, b) => {
    const result = Number(a) + Number(b);
    console.log(chalk.green(`Result: ${result}`));
  });

calcCommand
  .command('sub <a> <b>')
  .description('Subtract two numbers')
  .action((a, b) => {
    const result = Number(a) - Number(b);
    console.log(chalk.green(`Result: ${result}`));
  });

calcCommand
  .command('mul <a> <b>')
  .description('Multiply two numbers')
  .action((a, b) => {
    const result = Number(a) * Number(b);
    console.log(chalk.green(`Result: ${result}`));
  });

calcCommand
  .command('div <a> <b>')
  .description('Divide two numbers')
  .action((a, b) => {
    if (Number(b) === 0) {
      console.log(chalk.red('Error: Division by zero'));
      return;
    }
    const result = Number(a) / Number(b);
    console.log(chalk.green(`Result: ${result}`));
  });

calcCommand
  .command('percentage <part> <total>')
  .description('Calculate percentage')
  .action((part, total) => {
    if (Number(total) === 0) {
      console.log(chalk.red('Error: Total cannot be zero'));
      return;
    }
    const result = (Number(part) / Number(total)) * 100;
    console.log(chalk.green(`Result: ${result}%`));
  });
