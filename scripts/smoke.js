const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');

function check(file, expected) {
  const content = fs.readFileSync(path.join(root, file), 'utf8');
  for (const exp of expected) {
    if (!content.includes(exp)) {
      console.error(`FAIL: ${file} missing "${exp}"`);
      process.exit(1);
    }
  }
  console.log(`OK: ${file}`);
}

check('src/app/page.tsx', ['framer-motion', 'motion.h1', 'bg-gradient-to-r', 'text-3xl', 'font-bold']);
check('src/app/globals.css', ['@import "tailwindcss"']);
check('postcss.config.mjs', ['@tailwindcss/postcss']);
check('package.json', ['framer-motion', 'lucide-react']);

console.log('\nAll smoke checks passed.');
