import chalk from 'chalk';

export function clearScreen() {
  process.stdout.write('\x1Bc');
}

export function renderHeader() {
  console.log();
  console.log(chalk.magenta.bold('  ╔══════════════════════════════════════════════╗'));
  console.log(chalk.magenta.bold('  ║') + chalk.cyan.bold('         🍚 RICE MASTER  v1.1.0            ') + chalk.magenta.bold(' ║'));
  console.log(chalk.magenta.bold('  ║') + chalk.gray('      Rice your Linux world beautifully     ') + chalk.magenta.bold('  ║'));
  console.log(chalk.magenta.bold('  ╚══════════════════════════════════════════════╝'));
  console.log();
}

export function renderMenu() {
  console.log(chalk.cyan.bold('  MENU:'));
  console.log();
  console.log(`  ${chalk.white.bold('1')}  ${chalk.cyan('Apply a theme')}`);
  console.log(`  ${chalk.white.bold('2')}  ${chalk.cyan('Preview a theme')}`);
  console.log(`  ${chalk.white.bold('3')}  ${chalk.cyan('Backup a dotfile')}`);
  console.log(`  ${chalk.white.bold('4')}  ${chalk.cyan('Restore a dotfile')}`);
  console.log(`  ${chalk.white.bold('5')}  ${chalk.cyan('List backups')}`);
  console.log(`  ${chalk.white.bold('6')}  ${chalk.cyan('Create a custom theme')}`);
  console.log(`  ${chalk.white.bold('7')}  ${chalk.cyan('Export theme colors (JSON)')}`);
  console.log(`  ${chalk.white.bold('8')}  ${chalk.cyan('Help')}`);
  console.log(`  ${chalk.white.bold('Q')}  ${chalk.cyan('Quit')}`);
}

export function renderHelp() {
  console.log();
  console.log(chalk.magenta.bold('  USAGE:'));
  console.log();
  console.log(`    ${chalk.cyan('ricemaster')}                   ${chalk.white('Interactive mode')}`);
  console.log(`    ${chalk.cyan('ricemaster list')}              ${chalk.white('List available themes')}`);
  console.log(`    ${chalk.cyan('ricemaster preview <theme>')}   ${chalk.white('Preview color scheme')}`);
  console.log(`    ${chalk.cyan('ricemaster apply <theme>')}     ${chalk.white('Apply a theme to your dotfiles')}`);
  console.log(`    ${chalk.cyan('ricemaster backup <file>')}     ${chalk.white('Backup a dotfile')}`);
  console.log(`    ${chalk.cyan('ricemaster restore <file>')}    ${chalk.white('Restore a dotfile from backup')}`);
  console.log(`    ${chalk.cyan('ricemaster backups')}           ${chalk.white('List all backups')}`);
  console.log(`    ${chalk.cyan('ricemaster create')}            ${chalk.white('Create a custom theme interactively')}`);
  console.log(`    ${chalk.cyan('ricemaster export <theme>')}    ${chalk.white('Export theme palette as JSON')}`);
  console.log(`    ${chalk.cyan('ricemaster version')}           ${chalk.white('Show version')}`);
  console.log();
  console.log(chalk.magenta.bold('  BUILT-IN THEMES:'));
  console.log();
  console.log(`    ${chalk.hex('#88c0d0')('nord')}         ${chalk.gray('Arctic, north-bluish palette')}`);
  console.log(`    ${chalk.hex('#bd93f9')('dracula')}      ${chalk.gray('Classic dark theme')}`);
  console.log(`    ${chalk.hex('#89b4fa')('catppuccin')}   ${chalk.gray('Painless Mocha variant')}`);
  console.log(`    ${chalk.hex('#fabd2f')('gruvbox')}      ${chalk.gray('Warm retro palette')}`);
  console.log(`    ${chalk.hex('#ebbcba')('rosepine')}     ${chalk.gray('Warm, muted Rose Pine tones')}`);
  console.log(`    ${chalk.hex('#7aa2f7')('tokyonight')}   ${chalk.gray('Neon-dark Tokyo Night')}`);
  console.log(`    ${chalk.hex('#a7c080')('everforest')}   ${chalk.gray('Cozy, warm green forest')}`);
  console.log();
}
