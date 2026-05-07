#!/usr/bin/env node

/**
 * GLDN UI — Build Script
 *
 * 1. Reads src/gldn.css and resolves all @import statements
 * 2. Concatenates into dist/gldn.css
 * 3. Minifies with lightningcss into dist/gldn.min.css
 *
 * Usage: node build.js
 */

const fs = require('fs');
const path = require('path');

const SRC_DIR = path.join(__dirname, 'src');
const DIST_DIR = path.join(__dirname, 'dist');
const ENTRY = path.join(SRC_DIR, 'gldn.css');

// Ensure dist/ exists
if (!fs.existsSync(DIST_DIR)) {
  fs.mkdirSync(DIST_DIR);
}

/**
 * Resolve @import statements in a CSS file.
 * Simple single-level resolution — no nested imports.
 */
function resolveImports(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const dir = path.dirname(filePath);

  return content.replace(/@import\s+['"](.+?)['"]\s*;/g, (match, importPath) => {
    const resolved = path.join(dir, importPath);
    if (!fs.existsSync(resolved)) {
      console.warn(`⚠ Import not found: ${importPath}`);
      return `/* ${match} — file not found */`;
    }
    const imported = fs.readFileSync(resolved, 'utf8');
    return `/* ── ${importPath} ── */\n${imported}`;
  });
}

// Step 1: Resolve imports and concatenate
console.log('→ Resolving imports from src/gldn.css');
const concatenated = resolveImports(ENTRY);

// Step 2: Write concatenated dist/gldn.css
const distPath = path.join(DIST_DIR, 'gldn.css');
fs.writeFileSync(distPath, concatenated, 'utf8');
console.log(`✓ dist/gldn.css (${(Buffer.byteLength(concatenated) / 1024).toFixed(1)} KB)`);

// Step 3: Minify with lightningcss
try {
  const lightningcss = require('lightningcss');
  const { code } = lightningcss.transform({
    filename: 'gldn.css',
    code: Buffer.from(concatenated),
    minify: true,
  });
  const minPath = path.join(DIST_DIR, 'gldn.min.css');
  fs.writeFileSync(minPath, code, 'utf8');
  console.log(`✓ dist/gldn.min.css (${(code.length / 1024).toFixed(1)} KB)`);
} catch (err) {
  if (err.code === 'MODULE_NOT_FOUND') {
    console.warn('⚠ lightningcss not installed — skipping minified build');
    console.warn('  Run: npm install');
  } else {
    throw err;
  }
}

console.log('\nDone.');
