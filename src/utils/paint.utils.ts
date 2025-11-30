import chalk from 'chalk';

function paint(
  content: string,
  color: 'red' | 'blue' | 'green' | 'yellow' | 'grey',
) {
  switch (color) {
    case 'red':
      return chalk.red(content);
    case 'blue':
      return chalk.blue(content);
    case 'green':
      return chalk.green(content);
    case 'yellow':
      return chalk.yellow(content);
    case 'grey':
      return chalk.grey(content);
  }
}

export default paint;
