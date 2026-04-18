// Nord Theme Preset
export default {
  name: 'nord',
  description: 'An arctic, north-bluish color palette',
  colors: {
    background: '#2e3440',
    foreground: '#d8dee9',
    cursor: '#d8dee9',
    selection: '#434c5e',
    black: '#3b4252',
    red: '#bf616a',
    green: '#a3be8c',
    yellow: '#ebcb8b',
    blue: '#81a1c1',
    magenta: '#b48ead',
    cyan: '#88c0d0',
    white: '#e5e9f0',
    brightBlack: '#4c566a',
    brightRed: '#bf616a',
    brightGreen: '#a3be8c',
    brightYellow: '#ebcb8b',
    brightBlue: '#81a1c1',
    brightMagenta: '#b48ead',
    brightCyan: '#88c0d0',
    brightWhite: '#eceff4',
  },
  dotfiles: {
    '.bashrc': `# ~/.bashrc — Nord Theme
PS1='[\\[\\033[38;2;129;162;193m\\]\\u\\[\\033[0m\\]@\\[\\033[38;2;163;190;140m\\]\\h\\[\\033[0m\\]] \\[\\033[38;2;216;222;233m\\]\\w\\[\\033[0m\\]\n\\[\\033[38;2;136;192;208m\\]\\ \\$ \\[\\033[0m\\]'

export CLICOLOR=1
export LS_COLORS="di=1;38;5;110:ln=38;5;111:so=38;5;137:pi=38;5;186:ex=38;5;148:*.sh=38;5;148:*.js=38;5;185:*.py=38;5;180:*.rs=38;5;174"
alias ls='ls --color=auto'
alias grep='grep --color=auto'
alias diff='diff --color=auto'
`,
    '.zshrc': `# ~/.zshrc — Nord Theme
autoload -U colors && colors

PROMPT='%F{#81a1c1}[%F{#88c0d0}%n%F{#81a1c1}@%F{#a3be8c}%m%F{#81a1c1}] %F{#d8dee9}%~ %F{#81a1c1}❯%f '

export LS_COLORS="di=1;38;5;110:ln=38;5;111:*.sh=38;5;148:*.js=38;5;185"
`,
    '.vimrc': `" ~/.vimrc — Nord Theme
set termguicolors
set background=dark

highlight Normal      guifg=#d8dee9 guibg=#2e3440
highlight Comment     guifg=#616e88 gui=italic
highlight Constant    guifg=#81a1c1
highlight String      guifg=#a3be8c
highlight Identifier  guifg=#88c0d0
highlight Function    guifg=#88c0d0
highlight Statement   guifg=#b48ead
highlight Keyword     guifg=#b48ead
highlight PreProc     guifg=#81a1c1
highlight Type        guifg=#ebcb8b
highlight Special     guifg=#88c0d0
highlight LineNr      guifg=#616e88 guibg=#3b4252
highlight CursorLine  guibg=#3b4252
highlight Visual      guifg=#d8dee9 guibg=#434c5e
highlight StatusLine  guifg=#2e3440 guibg=#81a1c1
highlight StatusLineNC guifg=#2e3440 guibg=#4c566a
set cursorline
`,
    '.config/nvim/init.vim': `" ~/.config/nvim/init.vim — Nord Theme
set termguicolors
set background=dark
set cursorline
set number relativenumber

highlight Normal       guifg=#d8dee9 guibg=#2e3440
highlight Comment      guifg=#616e88 gui=italic
highlight Constant     guifg=#81a1c1
highlight String       guifg=#a3be8c
highlight Identifier   guifg=#88c0d0
highlight Function     guifg=#88c0d0
highlight Statement    guifg=#b48ead
highlight Keyword      guifg=#b48ead
highlight PreProc      guifg=#81a1c1
highlight Type         guifg=#ebcb8b
highlight Special      guifg=#88c0d0
highlight LineNr       guifg=#616e88 guibg=#3b4252
highlight CursorLine   guibg=#3b4252
highlight Visual       guifg=#d8dee9 guibg=#434c5e
highlight StatusLine   guifg=#2e3440 guibg=#81a1c1
highlight StatusLineNC guifg=#2e3440 guibg=#4c566a
highlight NormalFloat  guifg=#d8dee9 guibg=#3b4252
highlight FloatBorder  guifg=#81a1c1 guibg=#3b4252
`,
    '.config/alacritty/alacritty.toml': `# ~/.config/alacritty/alacritty.toml — Nord Theme
[colors.primary]
background = "#2e3440"
foreground = "#d8dee9"

[colors.cursor]
text   = "#2e3440"
cursor = "#d8dee9"

[colors.normal]
black   = "#3b4252"
red     = "#bf616a"
green   = "#a3be8c"
yellow  = "#ebcb8b"
blue    = "#81a1c1"
magenta = "#b48ead"
cyan    = "#88c0d0"
white   = "#e5e9f0"

[colors.bright]
black   = "#4c566a"
red     = "#bf616a"
green   = "#a3be8c"
yellow  = "#ebcb8b"
blue    = "#81a1c1"
magenta = "#b48ead"
cyan    = "#88c0d0"
white   = "#eceff4"
`,
    '.tmux.conf': `# ~/.tmux.conf — Nord Theme
set -g default-terminal "tmux-256color"
set -ag terminal-overrides ",xterm-256color:RGB"

set -g status-style "bg=#3b4252,fg=#d8dee9"
set -g status-left "#[fg=#2e3440,bg=#88c0d0,bold] #S #[default] "
set -g status-right "#[fg=#2e3440,bg=#b48ead] %H:%M #[fg=#2e3440,bg=#81a1c1] %d %b "
set -g window-status-format "#[fg=#616e88] #I:#W "
set -g window-status-current-format "#[fg=#2e3440,bg=#ebcb8b,bold] #I:#W "
set -g pane-border-style "fg=#3b4252"
set -g pane-active-border-style "fg=#81a1c1"
set -g message-style "bg=#3b4252,fg=#ebcb8b"
`,
  },
};
