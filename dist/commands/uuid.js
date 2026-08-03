"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.uuidCommand = void 0;
const commander_1 = require("commander");
const chalk_1 = __importDefault(require("chalk"));
const uuid_1 = require("uuid");
exports.uuidCommand = new commander_1.Command('uuid')
    .description('UUID Generator');
exports.uuidCommand
    .command('generate')
    .description('Generate a new v4 UUID')
    .action(() => {
    const result = (0, uuid_1.v4)();
    console.log(chalk_1.default.green(`UUID: ${result}`));
});
