import { Command } from 'commander';
import chalk from 'chalk';
import { readData, writeData, NOTES_FILE } from '../services/storage';
import { Note } from '../types';

export const notesCommand = new Command('notes')
  .description('Manage your notes');

notesCommand
  .command('add <title> <content>')
  .description('Add a new note')
  .action((title, content) => {
    const notes = readData<Note[]>(NOTES_FILE, []);
    const newNote: Note = {
      id: Date.now().toString(),
      title,
      content,
      createdAt: new Date().toISOString(),
    };
    notes.push(newNote);
    writeData(NOTES_FILE, notes);
    console.log(chalk.green('Note added successfully!'));
  });

notesCommand
  .command('list')
  .description('List all notes')
  .action(() => {
    const notes = readData<Note[]>(NOTES_FILE, []);
    if (notes.length === 0) {
      console.log(chalk.yellow('No notes found.'));
      return;
    }
    notes.forEach((note) => {
      console.log(chalk.cyan(`[${note.id}] ${note.title}`));
      console.log(`${note.content}\n`);
    });
  });

notesCommand
  .command('delete <id>')
  .description('Delete a note by ID')
  .action((id) => {
    const notes = readData<Note[]>(NOTES_FILE, []);
    const newNotes = notes.filter(n => n.id !== id);
    if (notes.length === newNotes.length) {
      console.log(chalk.red('Note not found.'));
      return;
    }
    writeData(NOTES_FILE, newNotes);
    console.log(chalk.green('Note deleted successfully!'));
  });
