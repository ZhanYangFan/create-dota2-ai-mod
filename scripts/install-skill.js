#!/usr/bin/env node
"use strict";

/**
 * Install / refresh the global Cursor skill so every workspace can see it.
 * Target: ~/.cursor/skills/dota2-create-ai-mod/
 */
const fs = require("fs");
const path = require("path");
const os = require("os");

const srcDir = path.join(__dirname, "..", "cursor-skill");
const destDir = path.join(os.homedir(), ".cursor", "skills", "dota2-create-ai-mod");

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const from = path.join(src, entry.name);
    const to = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(from, to);
    else fs.copyFileSync(from, to);
  }
}

if (!fs.existsSync(path.join(srcDir, "SKILL.md"))) {
  console.error("Missing cursor-skill/SKILL.md");
  process.exit(1);
}

if (fs.existsSync(destDir)) {
  fs.rmSync(destDir, { recursive: true, force: true });
}
copyDir(srcDir, destDir);
console.log("Installed global Cursor skill →", destDir);
console.log("Visible in all projects; use only for Dota 2 mod tasks.");
