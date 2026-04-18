// Tokyo Night Theme Preset
export default {
  name: 'tokyonight',
  description: 'Neon-dark Tokyo cyberpunk vibes',
  colors: {
    background: '#1a1b26',
    foreground: '#c0caf5',
    cursor: '#c0caf5',
    selection: '#283457',
    black: '#15161e',
    red: '#f7768e',
    green: '#9ece6a',
    yellow: '#e0af68',
    blue: '#7aa2f7',
    magenta: '#bb9af7',
    cyan: '#7dcfff',
    white: '#a9b1d6',
    brightBlack: '#414868',
    brightRed: '#f7768e',
    brightGreen: '#9ece6a',
    brightYellow: '#e0af68',
    brightBlue: '#7aa2f7',
    brightMagenta: '#bb9af7',
    brightCyan: '#7dcfff',
    brightWhite: '#c0caf5',
  },
  dotfiles: {
    '.bashrc': `# ~/.bashrc — Tokyo Night Theme
PS1='[\\[\\033[38;2;122;162;247m\\]\\u\\[\\033[0m\\]@\\[\\033[38;2;187;154;247m\\]\\h\\[\\033[0m\\]] \\[\\033[38;2;158;206;106m\\]\\w\\[\\033[0m\\]\\n\\[\\033[38;2;125;207;255m\\]❯ \\[\\033[0m\\]'

export CLICOLOR=1
alias ls='ls --color=auto'
alias grep='grep --color=auto'
alias ll='ls -alF --color'
alias la='ls -A --color'

export LS_COLORS="di=1;38;5;111:ln=38;5;141:*.sh=38;5;77:*.js=38;5;185:*.py=38;5;219:*.rs=38;5;209"
`,
    '.zshrc': `# ~/.zshrc — Tokyo Night Theme
autoload -U colors && colors

PROMPT='[%F{#7aa2f7}%n%f@%F{#bb9af7}%m%f] %F{#9ece6a}%~ %F{#7dcfff}❯%f '

export LS_COLORS="di=1;38;5;111:ln=38;5;141:*.sh=38;5;77:*.js=38;5;185:*.py=38;5;219"
`,
    '.vimrc': `" ~/.vimrc — Tokyo Night Theme
set termguicolors
set background=dark

highlight Normal        guifg=#c0caf5 guibg=#1a1b26
highlight Comment       guifg=#565f89 gui=italic
highlight Constant      guifg=#ff9e64
highlight String        guifg=#9ece6a
highlight Identifier    guifg=#7dcfff
highlight Function      guifg=#7aa2f7
highlight Statement     guifg=#bb9af7
highlight Keyword       guifg=#bb9af7
highlight PreProc       guifg=#7dcfff
highlight Type          guifg=#2ac3de
highlight Special       guifg=#ff9e64
highlight LineNr        guifg=#414868 guibg=#1a1b26
highlight CursorLine    guibg=#283457
highlight Visual        guifg=#c0caf5 guibg=#2e3c64
highlight StatusLine    guifg=#1a1b26 guibg=#7aa2f7
highlight StatusLineNC  guifg=#1a1b26 guibg=#414868
set cursorline
`,
    '.config/nvim/init.vim': `" ~/.config/nvim/init.vim — Tokyo Night Theme
set termguicolors
set background=dark
set cursorline
set number relativenumber

highlight Normal        guifg=#c0caf5 guibg=#1a1b26
highlight Comment       guifg=#565f89 gui=italic
highlight Constant      guifg=#ff9e64
highlight String        guifg=#9ece6a
highlight Identifier    guifg=#7dcfff
highlight Function      guifg=#7aa2f7
highlight Statement     guifg=#bb9af7
highlight Keyword       guifg=#bb9af7
highlight PreProc       guifg=#7dcfff
highlight Type          guifg=#2ac3de
highlight Special       guifg=#ff9e64
highlight LineNr        guifg=#414868 guibg=#1a1b26
highlight CursorLine    guibg=#283457
highlight Visual        guifg=#c0caf5 guibg=#2e3c64
highlight StatusLine    guifg=#1a1b26 guibg=#7aa2f7
highlight StatusLineNC  guifg=#1a1b26 guibg=#414868
highlight NormalFloat   guifg=#c0caf5 guibg=#1f2335
highlight FloatBorder   guifg=#7aa2f7 guibg=#1f2335
`,
    '.config/alacritty/alacritty.toml': `# ~/.config/alacritty/alacritty.toml — Tokyo Night Theme
[colors.primary]
background = "#1a1b26"
foreground = "#c0caf5"

[colors.cursor]
text   = "#1a1b26"
cursor = "#c0caf5"

[colors.normal]
black   = "#15161e"
red     = "#f7768e"
green   = "#9ece6a"
yellow  = "#e0af68"
blue    = "#7aa2f7"
magenta = "#bb9af7"
cyan    = "#7dcfff"
white   = "#a9b1d6"

[colors.bright]
black   = "#414868"
red     = "#f7768e"
green   = "#9ece6a"
yellow  = "#e0af68"
blue    = "#7aa2f7"
magenta = "#bb9af7"
cyan    = "#7dcfff"
white   = "#c0caf5"
`,
    '.tmux.conf': `# ~/.tmux.conf — Tokyo Night Theme
set -g default-terminal "tmux-256color"
set -ag terminal-overrides ",xterm-256color:RGB"

set -g status-style "bg=#1f2335,fg=#c0caf5"
set -g status-left "#[fg=#1a1b26,bg=#7aa2f7,bold] #S #[default] "
set -g status-right "#[fg=#1a1b26,bg=#bb9af7] %H:%M #[fg=#1a1b26,bg=#7dcfff] %d %b "
set -g window-status-format "#[fg=#565f89] #I:#W "
set -g window-status-current-format "#[fg=#1a1b26,bg=#e0af68,bold] #I:#W "
set -g pane-border-style "fg=#1f2335"
set -g pane-active-border-style "fg=#7aa2f7"
set -g message-style "bg=#1f2335,fg=#e0af68"
`,
  },
};
