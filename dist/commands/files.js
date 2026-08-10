"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.filesCommand = void 0;
const commander_1 = require("commander");
const chalk_1 = __importDefault(require("chalk"));
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
exports.filesCommand = new commander_1.Command('files')
    .description('File manager utilities');
exports.filesCommand
    .command('list [directory]')
    .description('List files in a directory (defaults to current)')
    .action((directory) => {
    const dirPath = directory ? path_1.default.resolve(process.cwd(), directory) : process.cwd();
    if (!fs_1.default.existsSync(dirPath)) {
        console.log(chalk_1.default.red('Error: Directory does not exist.'));
        return;
    }
    const stat = fs_1.default.statSync(dirPath);
    if (!stat.isDirectory()) {
        console.log(chalk_1.default.red('Error: Path is not a directory.'));
        return;
    }
    const files = fs_1.default.readdirSync(dirPath);
    console.log(chalk_1.default.cyan(`Files in ${dirPath}:`));
    files.forEach(file => console.log(`- ${file}`));
});
exports.filesCommand
    .command('read <filename>')
    .description('Read contents of a file')
    .action((filename) => {
    const filePath = path_1.default.resolve(process.cwd(), filename);
    if (!fs_1.default.existsSync(filePath)) {
        console.log(chalk_1.default.red('Error: File does not exist.'));
        return;
    }
    const stat = fs_1.default.statSync(filePath);
    if (stat.isDirectory()) {
        console.log(chalk_1.default.red('Error: Path is a directory, not a file.'));
        return;
    }
    const content = fs_1.default.readFileSync(filePath, 'utf-8');
    console.log(chalk_1.default.cyan(`--- ${filename} ---`));
    console.log(content);
});
exports.filesCommand
    .command('write <filename> <content>')
    .description('Write content to a file (overwrites if exists)')
    .action((filename, content) => {
    const filePath = path_1.default.resolve(process.cwd(), filename);
    const stat = fs_1.default.existsSync(filePath) ? fs_1.default.statSync(filePath) : null;
    if (stat && stat.isDirectory()) {
        console.log(chalk_1.default.red('Error: Path is a directory, not a file.'));
        return;
    }
    fs_1.default.writeFileSync(filePath, content, 'utf-8');
    console.log(chalk_1.default.green(`File written successfully: ${filename}`));
});
exports.filesCommand
    .command('create <filename>')
    .description('Create an empty file')
    .action((filename) => {
    const filePath = path_1.default.resolve(process.cwd(), filename);
    if (fs_1.default.existsSync(filePath)) {
        console.log(chalk_1.default.yellow('Warning: File already exists.'));
        return;
    }
    fs_1.default.writeFileSync(filePath, '');
    console.log(chalk_1.default.green(`File created successfully: ${filename}`));
});
exports.filesCommand
    .command('delete <filename>')
    .description('Delete a file')
    .action((filename) => {
    const filePath = path_1.default.resolve(process.cwd(), filename);
    if (!fs_1.default.existsSync(filePath)) {
        console.log(chalk_1.default.red('Error: File does not exist.'));
        return;
    }
    const stat = fs_1.default.statSync(filePath);
    if (stat.isDirectory()) {
        console.log(chalk_1.default.red('Error: Cannot delete a directory using this command.'));
        return;
    }
    fs_1.default.unlinkSync(filePath);
    console.log(chalk_1.default.green(`File deleted successfully: ${filename}`));
});
exports.filesCommand
    .command('info <filename>')
    .description('Get information about a file')
    .action((filename) => {
    const filePath = path_1.default.resolve(process.cwd(), filename);
    if (!fs_1.default.existsSync(filePath)) {
        console.log(chalk_1.default.red('Error: File does not exist.'));
        return;
    }
    const stat = fs_1.default.statSync(filePath);
    console.log(chalk_1.default.cyan(`--- Info for ${filename} ---`));
    console.log(chalk_1.default.green('Size (bytes):'), stat.size);
    console.log(chalk_1.default.green('Created:'), stat.birthtime);
    console.log(chalk_1.default.green('Modified:'), stat.mtime);
    console.log(chalk_1.default.green('Is Directory:'), stat.isDirectory());
});
