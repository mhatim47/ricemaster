// Dracula Theme Preset
export default {
  name: 'dracula',
  description: 'Dark theme for all things',
  colors: {
    background: '#282a36',
    foreground: '#f8f8f2',
    cursor: '#f8f8f2',
    selection: '#44475a',
    black: '#21222c',
    red: '#ff5555',
    green: '#50fa7b',
    yellow: '#f1fa8c',
    blue: '#bd93f9',
    magenta: '#ff79c6',
    cyan: '#8be9fd',
    white: '#f8f8f2',
    brightBlack: '#6272a4',
    brightRed: '#ff5555',
    brightGreen: '#50fa7b',
    brightYellow: '#f1fa8c',
    brightBlue: '#bd93f9',
    brightMagenta: '#ff79c6',
    brightCyan: '#8be9fd',
    brightWhite: '#f8f8f2',
  },
  dotfiles: {
    '.bashrc': `# ~/.bashrc — Dracula Theme
PS1='[\\[\\033[38;2;139;233;253m\\]\\u\\[\\033[0m\\]@\\[\\033[38;2;255;121;198m\\]\\h\\[\\033[0m\\]] \\[\\033[38;2;80;250;123m\\]\\w\\[\\033[0m\\]\\n$ '

export CLICOLOR=1
alias ls='ls --color=auto'
alias grep='grep --color=auto'
alias ll='ls -alF --color'
alias la='ls -A --color'

eval "\$(dircolors -b)"
`,
    '.zshrc': `# ~/.zshrc — Dracula Theme
autoload -U colors && colors

PROMPT='[%F{#8be9fd}%n%f@%F{#ff79c6}%m%f] %F{#50fa7b}%~ %F{#bd93f9}❯%f '

# LS colors
export LS_COLORS="di=1;38;5;141:ln=38;5;110:*.sh=38;5;77:*.js=38;5;185:*.py=38;5;161"

# Syntax highlighting
if [ -f /usr/share/zsh/plugins/zsh-syntax-highlighting/zsh-syntax-highlighting.zsh ]; then
  source /usr/share/zsh/plugins/zsh-syntax-highlighting/zsh-syntax-highlighting.zsh
  ZSH_HIGHLIGHT_STYLES[comment]='fg=#6272a4'
fi
`,
    '.vimrc': `" ~/.vimrc — Dracula Theme
set termguicolors
set background=dark

highlight Normal       guifg=#f8f8f2 guibg=#282a36
highlight Comment      guifg=#6272a4 gui=italic
highlight Constant     guifg=#bd93f9
highlight String       guifg=#f1fa8c
highlight Identifier   guifg=#8be9fd
highlight Function     guifg=#8be9fd
highlight Statement    guifg=#ff79c6
highlight Keyword      guifg=#ff79c6
highlight PreProc      guifg=#ff79c6
highlight Type         guifg=#8be9fd
highlight Special      guifg=#50fa7b
highlight LineNr       guifg=#6272a4 guibg=#282a36
highlight CursorLine   guibg=#44475a
highlight Visual       guifg=#f8f8f2 guibg=#44475a
highlight StatusLine   guifg=#f8f8f2 guibg=#44475a
highlight StatusLineNC guifg=#6272a4 guibg=#21222c
set cursorline
`,
  },
};
