import { Command } from 'commander';
import chalk from 'chalk';
import os from 'os';

export const systemCommand = new Command('system')
  .description('Display system information')
  .action(() => {
    console.log(chalk.cyan('--- System Information ---'));
    console.log(chalk.green('Node Version:'), process.version);
    console.log(chalk.green('OS:'), os.type(), os.release());
    console.log(chalk.green('Platform:'), os.platform());
    const cpus = os.cpus();
    console.log(chalk.green('CPU:'), cpus.length ? cpus[0].model : 'Unknown');
    console.log(chalk.green('Memory (Total):'), (os.totalmem() / 1024 / 1024 / 1024).toFixed(2), 'GB');
    console.log(chalk.green('Memory (Free):'), (os.freemem() / 1024 / 1024 / 1024).toFixed(2), 'GB');
    console.log(chalk.green('Current Working Directory:'), process.cwd());
    console.log(chalk.cyan('--------------------------'));
  });
