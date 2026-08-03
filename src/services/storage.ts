import fs from 'fs';
import path from 'path';
import os from 'os';

const DATA_DIR = path.join(os.homedir(), '.devtool');
const NOTES_FILE = path.join(DATA_DIR, 'notes.json');
const TODO_FILE = path.join(DATA_DIR, 'todo.json');

// Ensure directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

export const readData = <T>(filePath: string, defaultData: T): T => {
  if (!fs.existsSync(filePath)) {
    return defaultData;
  }
  const data = fs.readFileSync(filePath, 'utf-8');
  try {
    return JSON.parse(data);
  } catch (err) {
    return defaultData;
  }
};

export const writeData = <T>(filePath: string, data: T): void => {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
};

export { NOTES_FILE, TODO_FILE };
