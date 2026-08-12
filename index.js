#!/usr/bin/env node

const chalk = require('chalk');
const figlet = require('figlet');
const fs = require('fs');
const os = require('os');
const path = require('path');

const name = process.argv[2];

if (!name) {
  console.log(chalk.red('Please provide a name: npx namestyle Jaikaran'));
  process.exit(1);
}

const textStyles = [
  (s) => chalk.italic(s),
  (s) => chalk.bold(s),
  (s) => chalk.underline(s),
  (s) => chalk.strikethrough(s),
  (s) => chalk.bold.italic.magenta(s),
];

const asciiFonts = ['Standard', 'Slant', 'Small', 'Shadow', 'Big'];
const totalStyles = textStyles.length + asciiFonts.length;

const stateFile = path.join(os.homedir(), '.namestyle-state.json');

function getNextIndex() {
  let index = 0;
  if (fs.existsSync(stateFile)) {
    const data = JSON.parse(fs.readFileSync(stateFile, 'utf8'));
    index = (data.index + 1) % totalStyles;
  }
  fs.writeFileSync(stateFile, JSON.stringify({ index }));
  return index;
}

const i = getNextIndex();

if (i < textStyles.length) {
  console.log(textStyles[i](name));
} else {
  const font = asciiFonts[i - textStyles.length];
  console.log(chalk.cyan(figlet.textSync(name, { font })));
}