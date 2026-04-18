import chalk from 'chalk';

const FRAMES = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];

export function createSpinner(text = 'Working...') {
  let i = 0;
  let interval = null;

  const spinner = {
    start() {
      process.stdout.write('\n');
      interval = setInterval(() => {
        process.stdout.write(`\r  ${chalk.cyan(FRAMES[i % FRAMES.length])} ${chalk.gray(text)}`);
        i++;
      }, 80);
      return spinner;
    },
    stop(successMsg = null, failMsg = null) {
      clearInterval(interval);
      process.stdout.write('\r\x1b[2K'); // clear line
      if (successMsg) {
        console.log(`  ${chalk.green('✔')} ${chalk.green.bold(successMsg)}`);
      } else if (failMsg) {
        console.log(`  ${chalk.red('✖')} ${chalk.red.bold(failMsg)}`);
      }
    },
  };

  return spinner;
}
