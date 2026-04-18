# 🍚 RiceMaster

> Rice your Linux world with beautiful theme presets and dotfile management.

RiceMaster is a Node.js CLI tool that applies curated color themes to your Linux dotfiles (`.bashrc`, `.zshrc`, `.vimrc`, Neovim, Alacritty, tmux) in seconds — with full backup and restore support.

---

## Features

- 🎨 **7 built-in themes** — Nord, Dracula, Catppuccin, Gruvbox, Rose Pine, Tokyo Night, Everforest
- 🖥️ **Covers all major configs** — `.bashrc`, `.zshrc`, `.vimrc`, `nvim/init.vim`, `alacritty.toml`, `.tmux.conf`
- 💾 **Backup & restore** dotfiles before applying any theme
- ✨ **Custom theme wizard** — create your own theme interactively
- 📦 **Export themes as JSON** — pipe color palettes into scripts or wallpaper tools
- 📺 **Terminal preview** — see colors before applying
- ⚡ **Interactive + CLI modes**

---

## Requirements

- Node.js >= 18
- npm

---

## Install

```bash
git clone <repo>
cd ricemaster
npm install
# optionally link globally:
npm link
```

---

## Usage

### Interactive mode
```bash
node src/index.js
# or if linked globally:
ricemaster
```

### CLI commands
```
ricemaster list                   List available themes
ricemaster preview <theme>        Preview color scheme in terminal
ricemaster apply <theme>          Apply a theme to your dotfiles
ricemaster backup <file>          Backup a dotfile (e.g. ~/.bashrc)
ricemaster restore <file>         Restore a dotfile from backup
ricemaster backups                List all backups with size and date
ricemaster create                 Create a custom theme interactively
ricemaster export <theme>         Export theme palette as JSON
ricemaster version                Show version
ricemaster help                   Show help
```

---

## Built-in Themes

| Theme       | Description                    |
|-------------|-------------------------------|
| `nord`      | Arctic, north-bluish palette   |
| `dracula`   | Classic dark theme             |
| `catppuccin`| Painless Mocha variant         |
| `gruvbox`   | Warm retro palette             |
| `rosepine`  | Warm, muted Rose Pine tones    |
| `tokyonight`| Neon-dark Tokyo Night          |
| `everforest`| Cozy, warm green forest        |

---

## Custom Themes

Run `ricemaster create` and answer the prompts. Custom themes are saved to `~/.ricemaster/custom-themes/` and appear in `ricemaster list` automatically.

---

## Backups

All dotfiles are backed up before applying a theme to `~/.ricemaster/backups/`. Use `ricemaster restore <file>` to roll back any change.

---

## After Applying a Theme

Source your shell to see changes immediately:

```bash
source ~/.bashrc
# or
source ~/.zshrc
```

For Neovim and Alacritty, the config files are written to `~/.config/nvim/init.vim` and `~/.config/alacritty/alacritty.toml` respectively — restart those apps after applying.
