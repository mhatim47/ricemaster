#!/usr/bin/env node

import { createInterface } from 'readline';
import { existsSync } from 'fs';
import { join, dirname, resolve as resolvePath } from 'path';
import { pathToFileURL } from 'url';
import chalk from 'chalk';
import { listPresets, applyPreset, previewPreset } from './themes/engine.js';
import { backupDotfile, restoreDotfile, listBackups } from './dotfiles/manager.js';
import { renderHeader, renderMenu, clearScreen, renderHelp } from './ui/render.js';
import { createSpinner } from './ui/spinner.js';
import { runWizard } from './themes/wizard.js';

const VERSION = '1.1.0';
const THEMES_DIR = dirname(resolvePath(new URL('./themes/engine.js', import.meta.url).pathname));
const CUSTOM_DIR  = join(process.env.HOME || '/tmp', '.ricemaster', 'custom-themes');

const rl = createInterface({ input: process.stdin, output: process.stdout });

function ask(question) {
  return new Promise((resolve) => rl.question(question, resolve));
}

async function exportTheme(name) {
  let mod = null;
  const builtInPath = join(THEMES_DIR, `${name}.js`);
  const customPath  = join(CUSTOM_DIR, `${name}.js`);
  try {
    if (existsSync(builtInPath)) {
      const m = await import(pathToFileURL(builtInPath).href);
      mod = m.default;
    } else if (existsSync(customPath)) {
      const m = await import(pathToFileURL(customPath).href);
      mod = m.default;
    }
  } catch { /* ignore */ }

  if (!mod || !mod.colors) {
    console.log(chalk.red.bold(`\nTheme "${name}" not found or has no colors.\n`));
    return;
  }
  console.log('\n' + JSON.stringify({ name: mod.name, description: mod.description, colors: mod.colors }, null, 2) + '\n');
}

async function main() {
  const args = process.argv.slice(2);
  const command = args[0]?.toLowerCase();

  // CLI mode
  if (command) {
    switch (command) {
      case 'list': {
        const presets = listPresets();
        console.log(chalk.magenta.bold(`\n  Available Themes (${presets.length}):\n`));
        presets.forEach((p) => console.log(`    ${chalk.cyan('•')} ${chalk.white(p)}`));
        console.log();
        break;
      }
      case 'apply': {
        const theme = args[1];
        if (!theme) {
          console.log(chalk.red.bold('\nUsage: ricemaster apply <theme-name>\n'));
          break;
        }
        const spinner = createSpinner(`Applying "${theme}"...`).start();
        const result = await applyPreset(theme, () => {});
        spinner.stop(
          result.success ? `Applied "${theme}" successfully!` : null,
          result.success ? null : result.error
        );
        if (result.success) {
          console.log(chalk.gray(`  Source your shell to see changes: source ~/.bashrc (or ~/.zshrc)\n`));
        }
        break;
      }
      case 'preview': {
        const theme = args[1];
        if (!theme) {
          console.log(chalk.red.bold('\nUsage: ricemaster preview <theme-name>\n'));
          break;
        }
        await previewPreset(theme);
        break;
      }
      case 'backup': {
        const file = args[1];
        if (file) {
          const result = await backupDotfile(file, (msg) => console.log(chalk.yellow(`  ${msg}`)));
          console.log(result.success ? chalk.green.bold(`\n✓ ${result.message}\n`) : chalk.red.bold(`\n✗ ${result.error}\n`));
        } else {
          console.log(chalk.red.bold('\nUsage: ricemaster backup ~/.bashrc\n'));
        }
        break;
      }
      case 'restore': {
        const file = args[1];
        if (file) {
          const result = await restoreDotfile(file);
          console.log(result.success ? chalk.green.bold(`\n✓ ${result.message}\n`) : chalk.red.bold(`\n✗ ${result.error}\n`));
        } else {
          console.log(chalk.red.bold('\nUsage: ricemaster restore ~/.bashrc\n'));
        }
        break;
      }
      case 'backups':
        listBackups();
        break;
      case 'create':
        await runWizard();
        break;
      case 'export': {
        const theme = args[1];
        if (!theme) {
          console.log(chalk.red.bold('\nUsage: ricemaster export <theme-name>\n'));
          break;
        }
        await exportTheme(theme);
        break;
      }
      case 'version':
      case '--version':
      case '-v':
        console.log(chalk.magenta.bold(`\n  🍚 RICE MASTER v${VERSION}\n`));
        break;
      case 'help':
      case '--help':
        renderHelp();
        break;
      default:
        console.log(chalk.red.bold(`\nUnknown command: "${command}". Try "ricemaster help"\n`));
    }
    rl.close();
    return;
  }

  // Interactive mode
  clearScreen();
  renderHeader();

  while (true) {
    renderMenu();
    const choice = (await ask('\n  choice › ')).trim().toLowerCase();

    switch (choice) {
      case '1': {
        clearScreen();
        console.log(chalk.magenta.bold('\n  Available Themes:\n'));
        const presets = listPresets();
        presets.forEach((p) => console.log(`    ${chalk.cyan('•')} ${chalk.white.bold(p)}`));
        console.log();
        const pick = (await ask('  apply theme › ')).trim().toLowerCase();
        if (pick && presets.includes(pick)) {
          const spinner = createSpinner(`Applying "${pick}"...`).start();
          const result = await applyPreset(pick, () => {});
          spinner.stop(
            result.success ? `Applied "${pick}"!` : null,
            result.success ? null : result.error
          );
          if (result.success) {
            console.log(chalk.gray('  Source your shell: source ~/.bashrc (or ~/.zshrc)\n'));
          }
        } else if (pick) {
          console.log(chalk.red('\n  Unknown theme.\n'));
        }
        break;
      }
      case '2': {
        clearScreen();
        const presets = listPresets();
        console.log(chalk.magenta.bold('\n  Available Themes:\n'));
        presets.forEach((p) => console.log(`    ${chalk.cyan('•')} ${chalk.white(p)}`));
        console.log();
        const pick = (await ask('  preview theme › ')).trim().toLowerCase();
        if (pick && presets.includes(pick)) {
          await previewPreset(pick);
        } else if (pick) {
          console.log(chalk.red('\n  Unknown theme.\n'));
        }
        break;
      }
      case '3': {
        const file = (await ask('  file to backup › ')).trim();
        if (file) {
          const result = await backupDotfile(file, (msg) => console.log(chalk.yellow(`    ${msg}`)));
          console.log(result.success ? chalk.green.bold(`\n  ✓ ${result.message}`) : chalk.red.bold(`\n  ✗ ${result.error}`));
        }
        break;
      }
      case '4': {
        listBackups();
        const file = (await ask('  restore › ')).trim();
        if (file) {
          const result = await restoreDotfile(file);
          console.log(result.success ? chalk.green.bold(`\n  ✓ ${result.message}`) : chalk.red.bold(`\n  ✗ ${result.error}`));
        }
        break;
      }
      case '5':
        listBackups();
        break;
      case '6':
        await runWizard();
        break;
      case '7': {
        const presets = listPresets();
        console.log(chalk.magenta.bold('\n  Available Themes:\n'));
        presets.forEach((p) => console.log(`    ${chalk.cyan('•')} ${chalk.white(p)}`));
        console.log();
        const pick = (await ask('  export theme › ')).trim().toLowerCase();
        if (pick && presets.includes(pick)) {
          await exportTheme(pick);
        } else if (pick) {
          console.log(chalk.red('\n  Unknown theme.\n'));
        }
        break;
      }
      case '8':
        renderHelp();
        break;
      case 'q':
      case 'exit':
        console.log(chalk.green.bold('\n  Stay riiced! ✌️\n'));
        rl.close();
        return;
      default:
        break;
    }
  }
}

main().catch((err) => {
  console.error(chalk.red.bold('\nError:'), err.message);
  rl.close();
});
