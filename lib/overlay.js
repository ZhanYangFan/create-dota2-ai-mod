"use strict";

const fs = require("fs");
const path = require("path");

const TEMPLATES_ROOT = path.join(__dirname, "..", "templates");

function overlayAiWorkflow(targetDir, { addonName }) {
  copyDir(path.join(TEMPLATES_ROOT, "cursor"), path.join(targetDir, ".cursor"));

  copyFile(
    path.join(TEMPLATES_ROOT, "root", "GDD.template.md"),
    path.join(targetDir, "GDD.md"),
    (t) => t.split("{{ADDON_NAME}}").join(addonName)
  );
  copyFile(
    path.join(TEMPLATES_ROOT, "root", "TODO.template.md"),
    path.join(targetDir, "TODO.md"),
    (t) => t.split("{{ADDON_NAME}}").join(addonName)
  );
  copyFile(
    path.join(TEMPLATES_ROOT, "docs", "AI_WORKFLOW.md"),
    path.join(targetDir, "docs", "AI_WORKFLOW.md"),
    (t) => t.split("{{ADDON_NAME}}").join(addonName)
  );

  const overview = `---
description: Project overview for ${addonName} — TS + AI workflow
alwaysApply: true
---

# ${addonName}

## Stack
- TypeScript VScripts via TSTL (\`src/vscripts\` → \`game/scripts/vscripts\`)
- TypeScript Panorama (\`src/panorama\` → \`content/panorama/scripts/custom_game\`)
- KV data in \`game/scripts/npc/\`
- Cursor AI workflow: \`.cursor/rules\` + \`.cursor/skills\`

## Principles
1. Design lives in \`GDD.md\` / \`TODO.md\` — implement against them
2. Before coding: read \`.cursor/skills/dota2-workshop-modding/pitfalls.md\`
3. Do not hand-edit generated \`.lua\` / \`.js\` from tstl/tsc
4. Communicate in 中文 when working with the team/AI
5. Steam \`dota_addons/${addonName}\` is linked via npm install junctions — edit this repo
`;
  writeFile(path.join(targetDir, ".cursor", "rules", "project-overview.mdc"), overview);
}

function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const from = path.join(src, entry.name);
    const to = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(from, to);
    else if (entry.isFile()) {
      fs.mkdirSync(path.dirname(to), { recursive: true });
      fs.copyFileSync(from, to);
    }
  }
}

function copyFile(src, dest, transform) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  let text = fs.readFileSync(src, "utf8");
  if (transform) text = transform(text);
  fs.writeFileSync(dest, text, "utf8");
}

function writeFile(dest, text) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, text, "utf8");
}

module.exports = { overlayAiWorkflow };
