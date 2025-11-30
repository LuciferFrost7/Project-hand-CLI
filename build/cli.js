import createCommandDir from './commands/dir.command.js';
import createCommandFile from './commands/file.command.js';
import { Command } from 'commander';
const program = new Command();
program
    .name('hand')
    .description('Smart CLI tool for creating files and directories.')
    .version('1.0.0');
program.addCommand(createCommandDir());
program.addCommand(createCommandFile());
program.parse();
