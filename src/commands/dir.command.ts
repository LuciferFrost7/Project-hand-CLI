import isExist from '@/utils/access.utils.js';
import checkDirectory from '@/utils/check-directory.utils.js';
import paint from '@/utils/paint.utils.js';
import prompt from '@/utils/prompt.utils.js';
import { Command } from 'commander';
import fs from 'fs';

function createCommandDir(): Command {
  const command = new Command('dir');

  command
    .description('Help with creating directories')
    .option(
      '-n, --name <name>',
      'Flag --name control the name of creating directory',
    )
    .action((options) => {
      const dirName = options.name ?? 'default';

      if (isExist(dirName)) {
        const checkResult = checkDirectory(dirName);

        if (checkResult.files || checkResult.folders) {
          console.log(
            `${paint('WARNING!', 'yellow')} - folder "${dirName} contain ` +
              `${checkResult.folders} folders and ${checkResult.files} files"`,
          );
        }

        const answer: string = prompt(
          `Are you sure recreate directory "${dirName}"? (y/n): `,
        );

        if (answer !== 'y') {
          console.log(
            `* file ${paint(dirName, 'grey')} - ${paint('Created denied', 'red')}!`,
          );
          return;
        }
      }

      fs.rmSync(dirName, { recursive: true, force: true });
      fs.mkdirSync(dirName, { recursive: true });

      console.log(
        `* directory ${paint(dirName, 'grey')} - ${paint('Created successful', 'green')}!`,
      );
    });

  return command;
}

export default createCommandDir;
