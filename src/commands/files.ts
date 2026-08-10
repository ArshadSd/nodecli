import { Command } from 'commander';
import chalk from 'chalk';
import fs from 'fs';
import path from 'path';

export const filesCommand = new Command('files')
  .description('File manager utilities');

filesCommand
  .command('list [directory]')
  .description('List files in a directory (defaults to current)')
  .action((directory) => {
    const dirPath = directory ? path.resolve(process.cwd(), directory) : process.cwd();
    if (!fs.existsSync(dirPath)) {
      console.log(chalk.red('Error: Directory does not exist.'));
      return;
    }
    const stat = fs.statSync(dirPath);
    if (!stat.isDirectory()) {
      console.log(chalk.red('Error: Path is not a directory.'));
      return;
    }
    const files = fs.readdirSync(dirPath);
    console.log(chalk.cyan(`Files in ${dirPath}:`));
    files.forEach(file => console.log(`- ${file}`));
  });

filesCommand
  .command('read <filename>')
  .description('Read contents of a file')
  .action((filename) => {
    const filePath = path.resolve(process.cwd(), filename);
    if (!fs.existsSync(filePath)) {
      console.log(chalk.red('Error: File does not exist.'));
      return;
    }
    const stat = fs.statSync(filePath);
    if (stat.isDirectory()) {
      console.log(chalk.red('Error: Path is a directory, not a file.'));
      return;
    }
    const content = fs.readFileSync(filePath, 'utf-8');
    console.log(chalk.cyan(`--- ${filename} ---`));
    console.log(content);
  });

filesCommand
  .command('write <filename> <content>')
  .description('Write content to a file (overwrites if exists)')
  .action((filename, content) => {
    const filePath = path.resolve(process.cwd(), filename);
    const stat = fs.existsSync(filePath) ? fs.statSync(filePath) : null;
    if (stat && stat.isDirectory()) {
      console.log(chalk.red('Error: Path is a directory, not a file.'));
      return;
    }
    fs.writeFileSync(filePath, content, 'utf-8');
    console.log(chalk.green(`File written successfully: ${filename}`));
  });

filesCommand
  .command('create <filename>')
  .description('Create an empty file')
  .action((filename) => {
    const filePath = path.resolve(process.cwd(), filename);
    if (fs.existsSync(filePath)) {
      console.log(chalk.yellow('Warning: File already exists.'));
      return;
    }
    fs.writeFileSync(filePath, '');
    console.log(chalk.green(`File created successfully: ${filename}`));
  });

filesCommand
  .command('delete <filename>')
  .description('Delete a file')
  .action((filename) => {
    const filePath = path.resolve(process.cwd(), filename);
    if (!fs.existsSync(filePath)) {
      console.log(chalk.red('Error: File does not exist.'));
      return;
    }
    const stat = fs.statSync(filePath);
    if (stat.isDirectory()) {
      console.log(chalk.red('Error: Cannot delete a directory using this command.'));
      return;
    }
    fs.unlinkSync(filePath);
    console.log(chalk.green(`File deleted successfully: ${filename}`));
  });

filesCommand
  .command('info <filename>')
  .description('Get information about a file')
  .action((filename) => {
    const filePath = path.resolve(process.cwd(), filename);
    if (!fs.existsSync(filePath)) {
      console.log(chalk.red('Error: File does not exist.'));
      return;
    }
    const stat = fs.statSync(filePath);
    console.log(chalk.cyan(`--- Info for ${filename} ---`));
    console.log(chalk.green('Size (bytes):'), stat.size);
    console.log(chalk.green('Created:'), stat.birthtime);
    console.log(chalk.green('Modified:'), stat.mtime);
    console.log(chalk.green('Is Directory:'), stat.isDirectory());
  });
