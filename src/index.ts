#!/usr/bin/env node
import { Command } from 'commander';
import chalk from 'chalk';
import figlet from 'figlet';

import { notesCommand } from './commands/notes';
import { todoCommand } from './commands/todo';
import { calcCommand } from './commands/calc';
import { randomCommand } from './commands/random';
import { uuidCommand } from './commands/uuid';
import { systemCommand } from './commands/system';
import { filesCommand } from './commands/files';

const program = new Command();

// Display CLI Banner
const isHelpOrNoArgs = process.argv.length === 2 || process.argv.includes('-h') || process.argv.includes('--help');
if (isHelpOrNoArgs) {
  console.log(
    chalk.cyan(
      figlet.textSync('DevTool', { horizontalLayout: 'full' })
    )
  );
}

program
  .name('devtool')
  .description('A comprehensive Node.js CLI Utility for developers')
  .version('1.0.0', '-v, --version', 'Output the current version');

// Register commands
program.addCommand(notesCommand);
program.addCommand(todoCommand);
program.addCommand(calcCommand);
program.addCommand(randomCommand);
program.addCommand(uuidCommand);
program.addCommand(systemCommand);
program.addCommand(filesCommand);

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
