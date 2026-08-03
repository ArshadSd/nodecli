import { Command } from 'commander';
import chalk from 'chalk';
import { v4 as uuidv4 } from 'uuid';

export const uuidCommand = new Command('uuid')
  .description('UUID Generator');

uuidCommand
  .command('generate')
  .description('Generate a new v4 UUID')
  .action(() => {
    const result = uuidv4();
    console.log(chalk.green(`UUID: ${result}`));
  });
