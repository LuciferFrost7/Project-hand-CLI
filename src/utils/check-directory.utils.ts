import type { DirectoryContain } from '@/types/directory-contain.js';
import { lstatSync, readdirSync } from 'fs';

function checkDirectory(dirName: string): DirectoryContain {
  const dirMembers = readdirSync(dirName);

  let fileCount = 0;
  let folderCount = 0;

  dirMembers.forEach((elem) => {
    const stat = lstatSync(`${dirName}/${elem}`);

    stat.isDirectory() ? folderCount++ : fileCount++;
  });

  return {
    files: fileCount,
    folders: folderCount,
  };
}

export default checkDirectory;
