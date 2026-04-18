import { createInterface } from 'readline';
import { writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';
import chalk from 'chalk';

export async function runWizard() {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  const ask = (q) => new Promise((res) => rl.question(q, res));

  console.log();
  console.log(chalk.magenta.bold('  ✨ Custom Theme Wizard'));
  console.log(chalk.gray('  Answer the prompts to generate your theme.\n'));

  const name = (await ask(`  ${chalk.cyan('Theme name')} (e.g. "mybrand"): `)).trim().toLowerCase().replace(/\s+/g, '-');
  if (!name) {
    console.log(chalk.red('\n  Name cannot be empty.\n'));
    rl.close();
    return null;
  }

  const desc = (await ask(`  ${chalk.cyan('Description')}: `)).trim() || 'My custom theme';

  console.log(chalk.gray('\n  Enter hex colors (e.g. #1a1a2e). Press Enter to use defaults.\n'));

  async function askColor(label, fallback) {
    const val = (await ask(`  ${chalk.cyan(label)} [${chalk.gray(fallback)}]: `)).trim();
    return /^#[0-9a-fA-F]{6}$/.test(val) ? val : fallback;
  }

  const bg  = await askColor('Background', '#1a1a2e');
  const fg  = await askColor('Foreground', '#eaeaea');
  const red  = await askColor('Red      ', '#ff5555');
  const green = await askColor('Green    ', '#50fa7b');
  const yellow = await askColor('Yellow   ', '#f1fa8c');
  const blue  = await askColor('Blue     ', '#6272a4');
  const magenta = await askColor('Magenta  ', '#ff79c6');
  const cyan  = await askColor('Cyan     ', '#8be9fd');
  const white  = await askColor('White    ', '#f8f8f2');
  const black  = await askColor('Black    ', '#21222c');

  rl.close();

  const colors = { background: bg, foreground: fg, cursor: fg, selection: blue,
    black, red, green, yellow, blue, magenta, cyan, white,
    brightBlack: black, brightRed: red, brightGreen: green, brightYellow: yellow,
    brightBlue: blue, brightMagenta: magenta, brightCyan: cyan, brightWhite: white };

  const colorsStr = JSON.stringify(colors, null, 4).replace(/"(\w+)":/g, '$1:');

  const source = `// Custom Theme: ${name}
export default {
  name: '${name}',
  description: '${desc}',
  colors: ${colorsStr},
  dotfiles: {
    '.bashrc': \`# ~/.bashrc — ${name} theme
PS1='[\\\\[\\\\033[38;2;${hexTo3Parts(blue)}m\\\\]\\\\u\\\\[\\\\033[0m\\\\]@\\\\[\\\\033[38;2;${hexTo3Parts(magenta)}m\\\\]\\\\h\\\\[\\\\033[0m\\\\]] \\\\[\\\\033[38;2;${hexTo3Parts(green)}m\\\\]\\\\w\\\\[\\\\033[0m\\\\]\\\\n\\\\[\\\\033[38;2;${hexTo3Parts(cyan)}m\\\\]\\\\$ \\\\[\\\\033[0m\\\\]'

export CLICOLOR=1
alias ls='ls --color=auto'
alias grep='grep --color=auto'
\`,
    '.zshrc': \`# ~/.zshrc — ${name} theme
autoload -U colors && colors
PROMPT='[%F{${blue}}%n%f@%F{${magenta}}%m%f] %F{${green}}%~ %F{${cyan}}❯%f '
\`,
    '.vimrc': \`" ~/.vimrc — ${name} theme
set termguicolors
set background=dark
highlight Normal   guifg=${fg} guibg=${bg}
highlight Comment  guifg=${black} gui=italic
highlight String   guifg=${green}
highlight Keyword  guifg=${magenta}
highlight Function guifg=${blue}
highlight Type     guifg=${yellow}
highlight Special  guifg=${cyan}
set cursorline
\`,
  },
};
`;

  const customDir = join(process.env.HOME || '/tmp', '.ricemaster', 'custom-themes');
  mkdirSync(customDir, { recursive: true });
  const outPath = join(customDir, `${name}.js`);
  writeFileSync(outPath, source, 'utf8');

  console.log();
  console.log(chalk.green.bold(`  ✨ Theme "${name}" saved!`));
  console.log(chalk.gray(`  Location: ${outPath}`));
  console.log(chalk.cyan(`\n  Apply it with: ricemaster apply ${name}\n`));

  return name;
}

function hexTo3Parts(hex) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `${r};${g};${b}`;
}
