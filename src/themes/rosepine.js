// Rose Pine Theme Preset
export default {
  name: 'rosepine',
  description: 'Soho vibes — warm, muted, and timeless',
  colors: {
    background: '#191724',
    foreground: '#e0def4',
    cursor: '#e0def4',
    selection: '#26233a',
    black: '#26233a',
    red: '#eb6f92',
    green: '#31748f',
    yellow: '#f6c177',
    blue: '#9ccfd8',
    magenta: '#c4a7e7',
    cyan: '#ebbcba',
    white: '#e0def4',
    brightBlack: '#6e6a86',
    brightRed: '#eb6f92',
    brightGreen: '#31748f',
    brightYellow: '#f6c177',
    brightBlue: '#9ccfd8',
    brightMagenta: '#c4a7e7',
    brightCyan: '#ebbcba',
    brightWhite: '#e0def4',
  },
  dotfiles: {
    '.bashrc': `# ~/.bashrc — Rose Pine Theme
PS1='[\\[\\033[38;2;155;207;216m\\]\\u\\[\\033[0m\\]@\\[\\033[38;2;196;167;231m\\]\\h\\[\\033[0m\\]] \\[\\033[38;2;246;193;119m\\]\\w\\[\\033[0m\\]\\n\\[\\033[38;2;235;188;186m\\]❯ \\[\\033[0m\\]'

export CLICOLOR=1
alias ls='ls --color=auto'
alias grep='grep --color=auto'
alias ll='ls -alF --color'
alias la='ls -A --color'
`,
    '.zshrc': `# ~/.zshrc — Rose Pine Theme
autoload -U colors && colors

PROMPT='[%F{#9ccfd8}%n%f@%F{#c4a7e7}%m%f] %F{#f6c177}%~ %F{#ebbcba}❯%f '

export LS_COLORS="di=1;38;5;110:ln=38;5;175:*.sh=38;5;179:*.js=38;5;185:*.py=38;5;180"
`,
    '.vimrc': `" ~/.vimrc — Rose Pine Theme
set termguicolors
set background=dark

highlight Normal        guifg=#e0def4 guibg=#191724
highlight Comment       guifg=#6e6a86 gui=italic
highlight Constant      guifg=#ebbcba
highlight String        guifg=#f6c177
highlight Identifier    guifg=#9ccfd8
highlight Function      guifg=#9ccfd8
highlight Statement     guifg=#c4a7e7
highlight Keyword       guifg=#c4a7e7
highlight PreProc       guifg=#eb6f92
highlight Type          guifg=#31748f
highlight Special       guifg=#ebbcba
highlight LineNr        guifg=#6e6a86 guibg=#26233a
highlight CursorLine    guibg=#26233a
highlight Visual        guifg=#e0def4 guibg=#26233a
highlight StatusLine    guifg=#191724 guibg=#c4a7e7
highlight StatusLineNC  guifg=#191724 guibg=#6e6a86
set cursorline
`,
    '.config/nvim/init.vim': `" ~/.config/nvim/init.vim — Rose Pine Theme
set termguicolors
set background=dark
set cursorline
set number relativenumber

highlight Normal        guifg=#e0def4 guibg=#191724
highlight Comment       guifg=#6e6a86 gui=italic
highlight Constant      guifg=#ebbcba
highlight String        guifg=#f6c177
highlight Identifier    guifg=#9ccfd8
highlight Function      guifg=#9ccfd8
highlight Statement     guifg=#c4a7e7
highlight Keyword       guifg=#c4a7e7
highlight PreProc       guifg=#eb6f92
highlight Type          guifg=#31748f
highlight Special       guifg=#ebbcba
highlight LineNr        guifg=#6e6a86 guibg=#26233a
highlight CursorLine    guibg=#26233a
highlight Visual        guifg=#e0def4 guibg=#26233a
highlight StatusLine    guifg=#191724 guibg=#c4a7e7
highlight StatusLineNC  guifg=#191724 guibg=#6e6a86
highlight NormalFloat   guifg=#e0def4 guibg=#26233a
highlight FloatBorder   guifg=#c4a7e7 guibg=#26233a
`,
    '.config/alacritty/alacritty.toml': `# ~/.config/alacritty/alacritty.toml — Rose Pine Theme
[colors.primary]
background = "#191724"
foreground = "#e0def4"

[colors.cursor]
text   = "#191724"
cursor = "#e0def4"

[colors.normal]
black   = "#26233a"
red     = "#eb6f92"
green   = "#31748f"
yellow  = "#f6c177"
blue    = "#9ccfd8"
magenta = "#c4a7e7"
cyan    = "#ebbcba"
white   = "#e0def4"

[colors.bright]
black   = "#6e6a86"
red     = "#eb6f92"
green   = "#31748f"
yellow  = "#f6c177"
blue    = "#9ccfd8"
magenta = "#c4a7e7"
cyan    = "#ebbcba"
white   = "#e0def4"
`,
    '.tmux.conf': `# ~/.tmux.conf — Rose Pine Theme
set -g default-terminal "tmux-256color"
set -ag terminal-overrides ",xterm-256color:RGB"

set -g status-style "bg=#26233a,fg=#e0def4"
set -g status-left "#[fg=#191724,bg=#ebbcba,bold] #S #[default] "
set -g status-right "#[fg=#191724,bg=#c4a7e7] %H:%M #[fg=#191724,bg=#9ccfd8] %d %b "
set -g window-status-format "#[fg=#6e6a86] #I:#W "
set -g window-status-current-format "#[fg=#191724,bg=#f6c177,bold] #I:#W "
set -g pane-border-style "fg=#26233a"
set -g pane-active-border-style "fg=#c4a7e7"
set -g message-style "bg=#26233a,fg=#f6c177"
`,
  },
};
