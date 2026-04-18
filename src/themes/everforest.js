// Everforest Dark Theme Preset
export default {
  name: 'everforest',
  description: 'A cozy, warm green forest palette',
  colors: {
    background: '#2d353b',
    foreground: '#d3c6aa',
    cursor: '#d3c6aa',
    selection: '#3d484d',
    black: '#475258',
    red: '#e67e80',
    green: '#a7c080',
    yellow: '#dbbc7f',
    blue: '#7fbbb3',
    magenta: '#d699b6',
    cyan: '#83c092',
    white: '#d3c6aa',
    brightBlack: '#5c6a72',
    brightRed: '#e67e80',
    brightGreen: '#a7c080',
    brightYellow: '#dbbc7f',
    brightBlue: '#7fbbb3',
    brightMagenta: '#d699b6',
    brightCyan: '#83c092',
    brightWhite: '#d3c6aa',
  },
  dotfiles: {
    '.bashrc': `# ~/.bashrc — Everforest Dark Theme
PS1='[\\[\\033[38;2;127;187;179m\\]\\u\\[\\033[0m\\]@\\[\\033[38;2;214;153;182m\\]\\h\\[\\033[0m\\]] \\[\\033[38;2;167;192;128m\\]\\w\\[\\033[0m\\]\\n\\[\\033[38;2;131;192;146m\\]❯ \\[\\033[0m\\]'

export CLICOLOR=1
alias ls='ls --color=auto'
alias grep='grep --color=auto'
alias ll='ls -alF --color'
alias la='ls -A --color'

export LS_COLORS="di=1;38;5;108:ln=38;5;109:*.sh=38;5;142:*.js=38;5;179:*.py=38;5;174"
`,
    '.zshrc': `# ~/.zshrc — Everforest Dark Theme
autoload -U colors && colors

PROMPT='[%F{#7fbbb3}%n%f@%F{#d699b6}%m%f] %F{#a7c080}%~ %F{#83c092}❯%f '

export LS_COLORS="di=1;38;5;108:ln=38;5;109:*.sh=38;5;142:*.js=38;5;179:*.py=38;5;174"
`,
    '.vimrc': `" ~/.vimrc — Everforest Dark Theme
set termguicolors
set background=dark

highlight Normal        guifg=#d3c6aa guibg=#2d353b
highlight Comment       guifg=#5c6a72 gui=italic
highlight Constant      guifg=#d699b6
highlight String        guifg=#a7c080
highlight Identifier    guifg=#7fbbb3
highlight Function      guifg=#a7c080
highlight Statement     guifg=#e67e80
highlight Keyword       guifg=#e67e80
highlight PreProc       guifg=#dbbc7f
highlight Type          guifg=#dbbc7f
highlight Special       guifg=#83c092
highlight LineNr        guifg=#5c6a72 guibg=#2d353b
highlight CursorLine    guibg=#3d484d
highlight Visual        guifg=#d3c6aa guibg=#3d484d
highlight StatusLine    guifg=#2d353b guibg=#a7c080
highlight StatusLineNC  guifg=#2d353b guibg=#5c6a72
set cursorline
`,
    '.config/nvim/init.vim': `" ~/.config/nvim/init.vim — Everforest Dark Theme
set termguicolors
set background=dark
set cursorline
set number relativenumber

highlight Normal        guifg=#d3c6aa guibg=#2d353b
highlight Comment       guifg=#5c6a72 gui=italic
highlight Constant      guifg=#d699b6
highlight String        guifg=#a7c080
highlight Identifier    guifg=#7fbbb3
highlight Function      guifg=#a7c080
highlight Statement     guifg=#e67e80
highlight Keyword       guifg=#e67e80
highlight PreProc       guifg=#dbbc7f
highlight Type          guifg=#dbbc7f
highlight Special       guifg=#83c092
highlight LineNr        guifg=#5c6a72 guibg=#2d353b
highlight CursorLine    guibg=#3d484d
highlight Visual        guifg=#d3c6aa guibg=#3d484d
highlight StatusLine    guifg=#2d353b guibg=#a7c080
highlight StatusLineNC  guifg=#2d353b guibg=#5c6a72
highlight NormalFloat   guifg=#d3c6aa guibg=#3d484d
highlight FloatBorder   guifg=#a7c080 guibg=#3d484d
`,
    '.config/alacritty/alacritty.toml': `# ~/.config/alacritty/alacritty.toml — Everforest Dark Theme
[colors.primary]
background = "#2d353b"
foreground = "#d3c6aa"

[colors.cursor]
text   = "#2d353b"
cursor = "#d3c6aa"

[colors.normal]
black   = "#475258"
red     = "#e67e80"
green   = "#a7c080"
yellow  = "#dbbc7f"
blue    = "#7fbbb3"
magenta = "#d699b6"
cyan    = "#83c092"
white   = "#d3c6aa"

[colors.bright]
black   = "#5c6a72"
red     = "#e67e80"
green   = "#a7c080"
yellow  = "#dbbc7f"
blue    = "#7fbbb3"
magenta = "#d699b6"
cyan    = "#83c092"
white   = "#d3c6aa"
`,
    '.tmux.conf': `# ~/.tmux.conf — Everforest Dark Theme
set -g default-terminal "tmux-256color"
set -ag terminal-overrides ",xterm-256color:RGB"

set -g status-style "bg=#3d484d,fg=#d3c6aa"
set -g status-left "#[fg=#2d353b,bg=#a7c080,bold] #S #[default] "
set -g status-right "#[fg=#2d353b,bg=#d699b6] %H:%M #[fg=#2d353b,bg=#dbbc7f] %d %b "
set -g window-status-format "#[fg=#5c6a72] #I:#W "
set -g window-status-current-format "#[fg=#2d353b,bg=#dbbc7f,bold] #I:#W "
set -g pane-border-style "fg=#3d484d"
set -g pane-active-border-style "fg=#a7c080"
set -g message-style "bg=#3d484d,fg=#dbbc7f"
`,
  },
};
