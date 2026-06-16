#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const targetDir = process.cwd();
const templateDir = path.join(__dirname, '..', 'template');

function copyFolderSync(from, to) {
  if (!fs.existsSync(to)) {
    fs.mkdirSync(to, { recursive: true });
  }
  const elements = fs.readdirSync(from);
  for (const element of elements) {
    const fromPath = path.join(from, element);
    const toPath = path.join(to, element);
    const stat = fs.lstatSync(fromPath);
    if (stat.isFile()) {
      fs.copyFileSync(fromPath, toPath);
      console.log(`Copied: ${element}`);
    } else if (stat.isDirectory()) {
      copyFolderSync(fromPath, toPath);
    }
  }
}

console.log('Initializing Agent Skills...');

try {
  if (!fs.existsSync(templateDir)) {
    throw new Error('Template directory not found at ' + templateDir);
  }
  copyFolderSync(templateDir, targetDir);
  console.log('Initialization complete! Agent skills copied to your project.');
} catch (error) {
  console.error('Error initializing agent skills:', error);
  process.exit(1);
}
