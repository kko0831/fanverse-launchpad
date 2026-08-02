const fs = require('fs');
const path = require('path');

const appDir = path.resolve(__dirname, '..');
const sourceDir = path.join(appDir, 'generated', 'prisma');
const targetDir = path.join(appDir, 'dist', 'generated', 'prisma');

if (!fs.existsSync(sourceDir)) {
  console.error(`Prisma client source not found at ${sourceDir}`);
  process.exit(1);
}

fs.mkdirSync(targetDir, { recursive: true });
fs.cpSync(sourceDir, targetDir, { recursive: true });
console.log(`Copied Prisma client to ${targetDir}`);
