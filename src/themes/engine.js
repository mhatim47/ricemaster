import { readdirSync, readFileSync, writeFileSync, appendFileSync, existsSync, mkdirSync } from 'fs';
import { join, dirname, resolve as resolvePath } from 'path';
import { pathToFileURL } from 'url';
import chalk from 'chalk';

const THEMES_DIR = dirname(resolvePath(import.meta.url.replace('file://', '')));
const CUSTOM_DIR = join(process.env.HOME || '/tmp', '.ricemaster', 'custom-themes');

export function listPresets() {
  const files = readdirSync(THEMES_DIR).filter(
    (f) => f.endsWith('.js') && !f.startsWith('_') && f !== 'engine.js' && f !== 'wizard.js'
  );
  const builtIn = files.map((f) => f.replace('.js', ''));

  let custom = [];
  if (existsSync(CUSTOM_DIR)) {
    custom = readdirSync(CUSTOM_DIR)
      .filter((f) => f.endsWith('.js'))
      .map((f) => f.replace('.js', ''));
  }
  return [...new Set([...builtIn, ...custom])];
}

async function loadPreset(name) {
  try {
    const builtInPath = join(THEMES_DIR, `${name}.js`);
    if (existsSync(builtInPath)) {
      const mod = await import(pathToFileURL(builtInPath).href);
      return mod.default || null;
    }
    const customPath = join(CUSTOM_DIR, `${name}.js`);
    if (existsSync(customPath)) {
      const mod = await import(pathToFileURL(customPath).href);
      return mod.default || null;
    }
    return null;
  } catch {
    return null;
  }
}

export async function applyPreset(name, logFn = () => {}) {
  const preset = await loadPreset(name);
  if (!preset) {
    return { success: false, error: `Theme "${name}" not found` };
  }

  const homeDir = process.env.HOME;
  const backupDir = join(homeDir, '.ricemaster', 'backups');
  mkdirSync(backupDir, { recursive: true });

  const dotfilesToApply = preset.dotfiles || {};
  for (const [fileName, content] of Object.entries(dotfilesToApply)) {
    const target = join(homeDir, fileName);

    // backup existing
    if (existsSync(target)) {
      const safeName = fileName.replace(/\./g, '_');
      const backupPath = join(backupDir, `${safeName}.backup`);
      writeFileSync(backupPath, readFileSync(target));
      logFn(`Backed up ${fileName} → ${backupPath}`);
    }

    if (fileName === '.bashrc' || fileName === '.zshrc') {
      // Append theme to existing rc files instead of overwriting
      const marker = `# rice-master: ${name} theme`;
      if (!existsSync(target) || !readFileSync(target).includes(marker)) {
        appendFileSync(target, `\n${content}\n# rice-master end\n`);
        logFn(`Applied dotfile: ${fileName}`);
      } else {
        // Replace old rice-master section
        const existing = readFileSync(target, 'utf8');
        const updated = existing.replace(
          /# rice-master:.*?# rice-master end/s,
          `${marker}\n${content}\n# rice-master end`
        );
        writeFileSync(target, updated);
        logFn(`Updated dotfile: ${fileName}`);
      }
    } else {
      // Ensure parent directory exists (e.g. ~/.config/nvim/, ~/.config/alacritty/)
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, content);
      logFn(`Applied dotfile: ${fileName}`);
    }
  }

  return { success: true };
}

export async function previewPreset(name) {
  const preset = await loadPreset(name);
  if (!preset || !preset.colors) {
    console.error(chalk.red(`Could not load "${name}" for preview`));
    return;
  }

  const c = preset.colors;
  console.log();
  console.log(chalk.bold(`  ${name} — ${preset.description}`));
  console.log();

  // Terminal preview box
  console.log(chalk.hex(c.foreground).bgHex(c.background)(`  ${' '.repeat(52)}`));
  console.log(chalk.hex(c.foreground).bgHex(c.background)(`  ~ ❯ ${' '.repeat(45)}`));
  console.log(chalk.hex(c.red).bgHex(c.background)(`  file.txt  `) +
    chalk.hex(c.blue).bgHex(c.background)(`dir/  `) +
    chalk.hex(c.green).bgHex(c.background)(`script.sh  `) +
    chalk.hex(c.cyan).bgHex(c.background)(`${' '.repeat(31)}`));
  console.log(chalk.hex(c.yellow).bgHex(c.background)(`  ${'$'} echo "hello world" ${' '.repeat(32)}`));
  console.log(chalk.hex(c.magenta).bgHex(c.background)(`  hello world${' '.repeat(38)}`));
  console.log(chalk.hex(c.foreground).bgHex(c.background)(`  ❯ ${' '.repeat(48)}`));
  console.log(chalk.hex(c.foreground).bgHex(c.background)(`  ${' '.repeat(52)}`));
  console.log();

  // Color swatches
  console.log(chalk.bold('  Colors:'));
  const swatches = [
    { label: 'black', value: c.black },
    { label: 'red', value: c.red },
    { label: 'green', value: c.green },
    { label: 'yellow', value: c.yellow },
    { label: 'blue', value: c.blue },
    { label: 'magenta', value: c.magenta },
    { label: 'cyan', value: c.cyan },
    { label: 'white', value: c.white },
  ];
  console.log('  ' + swatches.map((s) => chalk.hex(s.value).bgHex(c.background)('███')).join(' '));
  console.log('  ' + swatches.map((s) => chalk.hex(s.value).bgHex(c.background).bold(s.label.padEnd(7))).join(''));

  const brightSwatches = [
    { label: 'br-black', value: c.brightBlack },
    { label: 'br-red', value: c.brightRed },
    { label: 'br-green', value: c.brightGreen },
    { label: 'br-yellow', value: c.brightYellow },
    { label: 'br-blue', value: c.brightBlue },
    { label: 'br-magenta', value: c.brightMagenta },
    { label: 'br-cyan', value: c.brightCyan },
    { label: 'br-white', value: c.brightWhite },
  ];
  console.log('  ' + brightSwatches.map((s) => chalk.hex(s.value).bgHex(c.background)('███')).join(' '));
  console.log('  ' + brightSwatches.map((s) => chalk.hex(s.value).bgHex(c.background).bold(s.label.padEnd(10))).join(''));
  console.log();
}
