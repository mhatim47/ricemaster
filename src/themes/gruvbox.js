// Gruvbox Dark Hard Preset
export default {
  name: 'gruvbox',
  description: 'A gritty, retro-inspired warm color palette',
  colors: {
    background: '#1d2021',
    foreground: '#ebdbb2',
    cursor: '#ebdbb2',
    selection: '#3c3836',
    black: '#282828',
    red: '#cc241d',
    green: '#98971a',
    yellow: '#d79921',
    blue: '#458588',
    magenta: '#b16286',
    cyan: '#689d6a',
    white: '#a89984',
    brightBlack: '#928374',
    brightRed: '#fb4934',
    brightGreen: '#b8bb26',
    brightYellow: '#fabd2f',
    brightBlue: '#83a598',
    brightMagenta: '#d3869b',
    brightCyan: '#8ec07c',
    brightWhite: '#ebdbb2',
  },
  dotfiles: {
    '.bashrc': `# ~/.bashrc — Gruvbox Dark Hard
PS1='[\\[\\033[38;2;131;165;152m\\]\\u\\[\\033[0m\\]@\\[\\033[38;2;214;93;146m\\]\\h\\[\\033[0m\\]] \\[\\033[38;2;184;187;38m\\]\\w\\[\\033[0m\\]\\n\\[\\033[38;2;235;219;178m\\]\\$ \\[\\033[0m\\]'

export CLICOLOR=1
alias ls='ls --color=auto'
alias grep='grep --color=auto'
alias ll='ls -alF --color'
alias la='ls -A --color'
`,
    '.zshrc': `# ~/.zshrc — Gruvbox Dark Hard
autoload -U colors && colors

PROMPT='[%F{#458588}%n%f@%F{#b16286}%m%f] %F{#b8bb26}%~ %F{#fabd2f}❯%f '
`,
    '.vimrc': `" ~/.vimrc — Gruvbox Dark Hard
set termguicolors
set background=dark

highlight Normal        guifg=#ebdbb2 guibg=#1d2021
highlight Comment       guifg=#928374 gui=italic
highlight Constant      guifg=#d3869b
highlight String        guifg=#b8bb26
highlight Identifier    guifg=#8ec07c
highlight Function      guifg=#b8bb26
highlight Statement     guifg=#fb4934
highlight Keyword       guifg=#fb4934
highlight PreProc       guifg=#8ec07c
highlight Type          guifg=#fabd2f
highlight Special       guifg=#fe8019
highlight LineNr        guifg=#665c54 guibg=#1d2021
highlight CursorLine    guibg=#32302f
highlight Visual        guifg=#ebdbb2 guibg=#3c3836
highlight StatusLine    guifg=#1d2021 guibg=#fabd2f
highlight StatusLineNC  guifg=#1d2021 guibg=#665c54
set cursorline
`,
  },
};
