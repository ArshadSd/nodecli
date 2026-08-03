"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TODO_FILE = exports.NOTES_FILE = exports.writeData = exports.readData = void 0;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const os_1 = __importDefault(require("os"));
const DATA_DIR = path_1.default.join(os_1.default.homedir(), '.devtool');
const NOTES_FILE = path_1.default.join(DATA_DIR, 'notes.json');
exports.NOTES_FILE = NOTES_FILE;
const TODO_FILE = path_1.default.join(DATA_DIR, 'todo.json');
exports.TODO_FILE = TODO_FILE;
// Ensure directory exists
if (!fs_1.default.existsSync(DATA_DIR)) {
    fs_1.default.mkdirSync(DATA_DIR, { recursive: true });
}
const readData = (filePath, defaultData) => {
    if (!fs_1.default.existsSync(filePath)) {
        return defaultData;
    }
    const data = fs_1.default.readFileSync(filePath, 'utf-8');
    try {
        return JSON.parse(data);
    }
    catch (err) {
        return defaultData;
    }
};
exports.readData = readData;
const writeData = (filePath, data) => {
    fs_1.default.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
};
exports.writeData = writeData;
