"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.notesCommand = void 0;
const commander_1 = require("commander");
const chalk_1 = __importDefault(require("chalk"));
const storage_1 = require("../services/storage");
exports.notesCommand = new commander_1.Command('notes')
    .description('Manage your notes');
exports.notesCommand
    .command('add <title> <content>')
    .description('Add a new note')
    .action((title, content) => {
    const notes = (0, storage_1.readData)(storage_1.NOTES_FILE, []);
    const newNote = {
        id: Date.now().toString(),
        title,
        content,
        createdAt: new Date().toISOString(),
    };
    notes.push(newNote);
    (0, storage_1.writeData)(storage_1.NOTES_FILE, notes);
    console.log(chalk_1.default.green('Note added successfully!'));
});
exports.notesCommand
    .command('list')
    .description('List all notes')
    .action(() => {
    const notes = (0, storage_1.readData)(storage_1.NOTES_FILE, []);
    if (notes.length === 0) {
        console.log(chalk_1.default.yellow('No notes found.'));
        return;
    }
    notes.forEach((note) => {
        console.log(chalk_1.default.cyan(`[${note.id}] ${note.title}`));
        console.log(`${note.content}\n`);
    });
});
exports.notesCommand
    .command('delete <id>')
    .description('Delete a note by ID')
    .action((id) => {
    const notes = (0, storage_1.readData)(storage_1.NOTES_FILE, []);
    const newNotes = notes.filter(n => n.id !== id);
    if (notes.length === newNotes.length) {
        console.log(chalk_1.default.red('Note not found.'));
        return;
    }
    (0, storage_1.writeData)(storage_1.NOTES_FILE, newNotes);
    console.log(chalk_1.default.green('Note deleted successfully!'));
});
