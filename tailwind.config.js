/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      fontFamily: {
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      colors: {
        terminal: {
          bg: '#070b10',
          bg2: '#0a0e14',
          term: '#0d1117',
          term2: '#161b22',
          fg: '#e6edf3',
          muted: 'rgba(154, 164, 175, 0.78)',
          dim: 'rgba(154, 164, 175, 0.55)',
          accent: '#79c0ff',
          ok: '#3fb950',
          warn: '#d29922',
          err: '#f85149',
        },
      },
      boxShadow: {
        terminal: '0 22px 80px rgba(0,0,0,.60), 0 8px 32px rgba(0,0,0,.40)',
      },
    },
  },
  plugins: [],
}
