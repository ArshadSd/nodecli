#!/usr/bin/env node
import { Command } from 'commander';
import chalk from 'chalk';
import figlet from 'figlet';

const program = new Command();

// Display CLI Banner
console.log(
  chalk.cyan(
    figlet.textSync('DevTool', { horizontalLayout: 'full' })
  )
);

program
  .name('devtool')
  .description('A comprehensive Node.js CLI Utility for developers')
  .version('1.0.0', '-v, --version', 'Output the current version');

// Handle unknown commands
program.on('command:*', function (operands) {
  console.error(chalk.red(`\nerror: unknown command '${operands[0]}'\n`));
  program.outputHelp();
  process.exitCode = 1;
});

// Parse commands
program.parse(process.argv);

// If no arguments provided, output help
if (!process.argv.slice(2).length) {
  program.outputHelp();
}
