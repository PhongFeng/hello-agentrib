#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildAll } from './build.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'site');

function getArg(flag, fallback) {
  const i = process.argv.indexOf(flag);
  return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
}

const targetDir = path.resolve(getArg('--target', path.resolve(ROOT, '..', 'Agentrib', 'learn')));

function copyDirClean(src, dst) {
  if (fs.existsSync(dst)) {
    fs.rmSync(dst, { recursive: true, force: true });
  }
  fs.mkdirSync(dst, { recursive: true });
  let count = 0;
  function walk(curSrc, curDst) {
    for (const entry of fs.readdirSync(curSrc, { withFileTypes: true })) {
      const sPath = path.join(curSrc, entry.name);
      const dPath = path.join(curDst, entry.name);
      if (entry.isDirectory()) {
        fs.mkdirSync(dPath, { recursive: true });
        walk(sPath, dPath);
      } else {
        fs.copyFileSync(sPath, dPath);
        count++;
      }
    }
  }
  walk(src, dst);
  return count;
}

buildAll();
const copied = copyDirClean(SRC, targetDir);
console.log(`Synced ${copied} files from ${SRC} -> ${targetDir}`);
