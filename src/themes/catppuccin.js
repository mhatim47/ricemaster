// Catppuccin Mocha Preset
export default {
  name: 'catppuccin',
  description: 'Painless themes for your soul (Mocha variant)',
  colors: {
    background: '#1e1e2e',
    foreground: '#cdd6f4',
    cursor: '#f5e0dc',
    selection: '#313244',
    black: '#45475a',
    red: '#f38ba8',
    green: '#a6e3a1',
    yellow: '#f9e2af',
    blue: '#89b4fa',
    magenta: '#cba6f7',
    cyan: '#94e2d5',
    white: '#bac2de',
    brightBlack: '#585b70',
    brightRed: '#f38ba8',
    brightGreen: '#a6e3a1',
    brightYellow: '#f9e2af',
    brightBlue: '#89b4fa',
    brightMagenta: '#cba6f7',
    brightCyan: '#94e2d5',
    brightWhite: '#a6adc8',
  },
  dotfiles: {
    '.bashrc': `# ~/.bashrc — Catppuccin Mocha
PS1='[\\[\\033[38;2;137;180;250m\\]\\u\\[\\033[0m\\]@\\[\\033[38;2;203;166;247m\\]\\h\\[\\033[0m\\]] \\[\\033[38;2;166;227;161m\\]\\w\\[\\033[0m\\]\\n\\[\\033[38;2;245;224;220m\\]\\$ \\[\\033[0m\\]'

export CLICOLOR=1
alias ls='ls --color=auto'
alias grep='grep --color=auto'
alias cat='bat --theme="Catppuccin Mocha"' 2>/dev/null
alias vim='nvim' 2>/dev/null

# FZF colors
export FZF_DEFAULT_OPTS='--color=fg:#cdd6f4,bg:#1e1e2e,hl:#f9e2af --color=fg+:#cdd6f4,bg+:#313244,hl+:#f9e2af --color=info:#89b4fa,prompt:#cba6f7,pointer:#f5e0dc --color=marker:#f38ba8,spinner:#f5e0dc,header:#a6e3a1'
`,
    '.zshrc': `# ~/.zshrc — Catppuccin Mocha
autoload -U colors && colors

PROMPT='[%F{#89b4fa}%n%f@%F{#cba6f7}%m%f] %F{#a6e3a1}%~ %F{#94e2d5}❯%f '

# FZF
export FZF_DEFAULT_OPTS='--color=fg:#cdd6f4,bg:#1e1e2e,hl:#f9e2af,fg+:#cdd6f4,bg+:#313244,hl+:#f9e2af,info:#89b4fa,prompt:#cba6f7,pointer:#f5e0dc,marker:#f38ba8,spinner:#f5e0dc,header:#a6e3a1'
`,
    '.vimrc': `" ~/.vimrc — Catppuccin Mocha
set termguicolors
set background=dark

highlight Normal        guifg=#cdd6f4 guibg=#1e1e2e
highlight Comment       guifg=#585b70 gui=italic
highlight Constant      guifg=#f38ba8
highlight String        guifg=#a6e3a1
highlight Identifier    guifg=#89b4fa
highlight Function      guifg=#89b4fa
highlight Statement     guifg=#cba6f7
highlight Keyword       guifg=#cba6f7
highlight PreProc       guifg=#cba6f7
highlight Type          guifg=#94e2d5
highlight Special       guifg=#94e2d5
highlight LineNr        guifg=#585b70 guibg=#1e1e2e
highlight CursorLine    guibg=#313244
highlight Visual        guifg=#cdd6f4 guibg=#313244
highlight StatusLine    guifg=#1e1e2e guibg=#cba6f7
highlight StatusLineNC  guifg=#1e1e2e guibg=#585b70
set cursorline
`,
  },
};
