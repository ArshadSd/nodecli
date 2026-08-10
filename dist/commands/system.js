"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.systemCommand = void 0;
const commander_1 = require("commander");
const chalk_1 = __importDefault(require("chalk"));
const os_1 = __importDefault(require("os"));
exports.systemCommand = new commander_1.Command('system')
    .description('Display system information')
    .action(() => {
    console.log(chalk_1.default.cyan('--- System Information ---'));
    console.log(chalk_1.default.green('Node Version:'), process.version);
    console.log(chalk_1.default.green('OS:'), os_1.default.type(), os_1.default.release());
    console.log(chalk_1.default.green('Platform:'), os_1.default.platform());
    const cpus = os_1.default.cpus();
    console.log(chalk_1.default.green('CPU:'), cpus.length ? cpus[0].model : 'Unknown');
    console.log(chalk_1.default.green('Memory (Total):'), (os_1.default.totalmem() / 1024 / 1024 / 1024).toFixed(2), 'GB');
    console.log(chalk_1.default.green('Memory (Free):'), (os_1.default.freemem() / 1024 / 1024 / 1024).toFixed(2), 'GB');
    console.log(chalk_1.default.green('Current Working Directory:'), process.cwd());
    console.log(chalk_1.default.cyan('--------------------------'));
});
