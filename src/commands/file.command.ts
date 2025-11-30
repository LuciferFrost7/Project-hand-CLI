import isExist from '@/utils/access.utils.js';
import paint from '@/utils/paint.utils.js';
import prompt from '@/utils/prompt.utils.js';
import { Command } from 'commander';
import fs from 'fs';
import path from 'path';

function createCommandFile(): Command {
  const command = new Command('file');

  command
    .alias('fl')
    .description('Help with creating files')
    .option(
      '-n, --name <name>',
      'Flag --name control the name of creating file',
    )
    .action((options) => {
      const fileName = options.name ?? 'default.txt';

      if (isExist(fileName)) {
        const answer: string = prompt(
          `Are you sure recreate file "${fileName}"? (y/n): `,
        );

        if (answer !== 'y') {
          console.log(
            `* file ${paint(fileName, 'grey')} - ${paint('Created denied', 'red')}!`,
          );
          return;
        }
      }

      const dirName = path.dirname(fileName);
      fs.mkdirSync(dirName, { recursive: true });

      fs.writeFileSync(fileName, '');
      console.log(
        `* file ${paint(fileName, 'grey')} - ${paint('Created successful', 'green')}!`,
      );
    });

  return command;
}

export default createCommandFile;
