# namestyle

[![npm version](https://img.shields.io/npm/v/namestyle.svg)](https://www.npmjs.com/package/namestyle)
[![npm downloads](https://img.shields.io/npm/dt/namestyle.svg)](https://www.npmjs.com/package/namestyle)
[![license](https://img.shields.io/npm/l/namestyle.svg)](https://github.com/jaikaran109/NameStyle-NPM-Package/blob/main/LICENSE)

A fun CLI tool that prints your name in a **different style or font every single time you run it** — italic, bold, underline, strikethrough, colored, or full ASCII art fonts. Inspired by tools like `cowsay`, but for styled text.

## ✨ Features

- 🎨 Cycles automatically through 10 different styles on every run
- 🔤 Includes both text styling (bold, italic, underline) and ASCII art fonts (via `figlet`)
- 💾 Remembers where you left off between runs
- ⚡ Zero configuration — just install and run

## 📦 Installation

Install globally to use it as a command anywhere:

```bash
npm install -g namestyle
```

Or run it directly without installing, using `npx`:

```bash
npx namestyle YourName
```

## 🚀 Usage

```bash
namestyle Jaikaran
```

Run it again, and again:

```bash
namestyle Jaikaran
namestyle Jaikaran
namestyle Jaikaran
```

Each run prints your name in a new style, cycling through:

| Run # | Style |
|-------|-------|
| 1 | *Italic* |
| 2 | **Bold** |
| 3 | <u>Underline</u> |
| 4 | ~~Strikethrough~~ |
| 5 | Bold + Italic + Colored |
| 6 | ASCII Art — Standard font |
| 7 | ASCII Art — Slant font |
| 8 | ASCII Art — Small font |
| 9 | ASCII Art — Shadow font |
| 10 | ASCII Art — Big font |

After the 10th run, it loops back to style #1.

## 🛠️ How it works

`namestyle` keeps a small state file (`~/.namestyle-state.json`) to remember which style was last used, so every new run automatically shows the next one in sequence — no flags or arguments needed beyond your name.

## 📄 License

MIT © [Jaikaran](https://github.com/jaikaran109)

## 🤝 Contributing

Issues and PRs welcome! Check out the [repository](https://github.com/jaikaran109/NameStyle-NPM-Package).