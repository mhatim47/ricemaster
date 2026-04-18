import { readFileSync, writeFileSync, statSync, existsSync, mkdirSync, readdirSync } from 'fs';
import { join } from 'path';
import chalk from 'chalk';

const BACKUP_DIR = join(process.env.HOME || '/tmp', '.ricemaster', 'backups');

export async function backupDotfile(filePath, logFn = () => {}) {
  const fullPath = filePath.startsWith('~')
    ? join(process.env.HOME || '', filePath.slice(2))
    : filePath;

  if (!existsSync(fullPath)) {
    return { success: false, error: `File not found: ${fullPath}` };
  }

  mkdirSync(BACKUP_DIR, { recursive: true });
  const name = fullPath.split('/').pop().replace(/^\./, '');
  const backupPath = join(BACKUP_DIR, `${name}.backup`);
  writeFileSync(backupPath, readFileSync(fullPath));
  logFn(`Backed up ${fullPath} → ${backupPath}`);
  return { success: true, message: `Backed up to ${backupPath}` };
}

export async function restoreDotfile(filePath) {
  const fullPath = filePath.startsWith('~')
    ? join(process.env.HOME || '', filePath.slice(2))
    : filePath;

  const name = fullPath.split('/').pop().replace(/^\./, '');
  const backupPath = join(BACKUP_DIR, `${name}.backup`);

  if (!existsSync(backupPath)) {
    return { success: false, error: `No backup found for ${name}` };
  }

  writeFileSync(fullPath, readFileSync(backupPath));
  return { success: true, message: `Restored ${fullPath} from backup` };
}

export function listBackups() {
  if (!existsSync(BACKUP_DIR)) {
    console.log(chalk.yellow('\n  No backups found.\n'));
    return;
  }

  const files = readdirSync(BACKUP_DIR).filter((f) => f.endsWith('.backup'));
  if (files.length === 0) {
    console.log(chalk.yellow('\n  No backups found.\n'));
    return;
  }

  console.log(chalk.magenta.bold('\n  Backups:\n'));
  files.forEach((f) => {
    const originalName = `.${f.replace('.backup', '')}`;
    const fullPath = join(BACKUP_DIR, f);
    const stat = statSync(fullPath);
    const size = `${(stat.size / 1024).toFixed(1)} KB`;
    const date = stat.mtime.toLocaleString();
    console.log(
      `    ${chalk.cyan('•')} ${chalk.white.bold(originalName.padEnd(20))} ` +
      `${chalk.gray(size.padStart(8))}  ${chalk.gray(date)}`
    );
  });
  console.log();
}

