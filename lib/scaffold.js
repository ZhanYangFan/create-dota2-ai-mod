"use strict";

const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");
const { overlayAiWorkflow } = require("./overlay");

const TEMPLATE_REPO = "https://github.com/ModDota/TypeScriptAddonTemplate.git";

function printHelp() {
  console.log(`
create-dota2-ai-mod — Dota 2 TypeScript + Cursor AI 工作流脚手架

用法:
  npx create-dota2-ai-mod <addon_name> [directory]
  npx create-dota2-ai-mod create <addon_name> [directory]
  npx create-dota2-ai-mod init [directory]

选项:
  --skip-install   不自动 npm install（不创建 Steam junction）
  --skip-git       不保留模板 git 历史（默认会删除 .git 以便你新建仓库）
  -h, --help       显示帮助

本地 / GitHub:
  npx --yes github:ZhanYangFan/create-dota2-ai-mod my_addon
  npx --yes github:ZhanYangFan/create-dota2-ai-mod my_addon D:/Mods/my_addon

仓库:
  https://github.com/ZhanYangFan/create-dota2-ai-mod

流程:
  1) 拉取 ModDota TypeScriptAddonTemplate
  2) 叠加 .cursor rules/skills + GDD/TODO 模板
  3) 写入 package.json name
  4) npm install → 链到 Steam dota_addons/<name>
`);
}

async function createProject({ addonName, targetDir, skipInstall, skipGit }) {
  if (fs.existsSync(targetDir) && fs.readdirSync(targetDir).length > 0) {
    throw new Error(`Target directory is not empty: ${targetDir}`);
  }

  console.log(`[1/4] Cloning TypeScriptAddonTemplate → ${targetDir}`);
  cloneTemplate(targetDir);

  if (!skipGit) {
    const gitDir = path.join(targetDir, ".git");
    if (fs.existsSync(gitDir)) {
      fs.rmSync(gitDir, { recursive: true, force: true });
      console.log("      Removed template .git (start a fresh repo when ready)");
    }
  }

  console.log(`[2/4] Overlay AI workflow templates`);
  overlayAiWorkflow(targetDir, { addonName });

  console.log(`[3/4] Set package.json name = "${addonName}"`);
  setPackageName(targetDir, addonName);

  writeProjectReadme(targetDir, addonName);

  if (skipInstall) {
    console.log(`[4/4] Skipped npm install (--skip-install)`);
    printNextSteps(addonName, targetDir, false);
    return;
  }

  console.log(`[4/4] npm install (symlink into Steam dota_addons/${addonName})`);
  const r = spawnSync("npm", ["install"], {
    cwd: targetDir,
    stdio: "inherit",
    shell: process.platform === "win32",
  });
  if (r.status !== 0) {
    console.warn("npm install failed — fix Steam/Tools path then run npm install in the project.");
    printNextSteps(addonName, targetDir, false);
    return;
  }

  printNextSteps(addonName, targetDir, true);
}

async function initWorkflowOnly(targetDir, { skipInstall }) {
  if (!fs.existsSync(path.join(targetDir, "package.json"))) {
    throw new Error(`Not a project root (no package.json): ${targetDir}`);
  }

  let addonName = "my_addon";
  try {
    const pkg = JSON.parse(fs.readFileSync(path.join(targetDir, "package.json"), "utf8"));
    if (pkg.name) addonName = pkg.name;
  } catch (_) {}

  console.log(`[init] Overlay AI workflow into ${targetDir}`);
  overlayAiWorkflow(targetDir, { addonName });
  console.log("Done. Open this folder in Cursor to load .cursor/rules & skills.");

  if (!skipInstall && fs.existsSync(path.join(targetDir, "src", "vscripts"))) {
    console.log("(Optional) run npm install if junctions are not set yet.");
  }
}

function cloneTemplate(targetDir) {
  fs.mkdirSync(path.dirname(targetDir), { recursive: true });
  const r = spawnSync(
    "git",
    ["clone", "--depth", "1", TEMPLATE_REPO, targetDir],
    { stdio: "inherit", shell: process.platform === "win32" }
  );
  if (r.status !== 0) {
    throw new Error(
      "git clone failed. Install git, or manually clone ModDota/TypeScriptAddonTemplate then run: create-dota2-ai-mod init"
    );
  }
}

function setPackageName(targetDir, addonName) {
  const pkgPath = path.join(targetDir, "package.json");
  const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
  pkg.name = addonName;
  fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 4) + "\n", "utf8");
}

function writeProjectReadme(targetDir, addonName) {
  const body = `# ${addonName}

Dota 2 custom game — **TypeScript** (ModDota TSTL) + **Cursor AI workflow**.

Scaffolded by \`create-dota2-ai-mod\`.

## Quick start

\`\`\`bash
npm run dev      # watch: tstl + panorama tsc
npm run launch   # open Workshop Tools with this addon
\`\`\`

Then Hammer F9 or:

\`\`\`text
dota_launch_custom_game ${addonName} <map_name>
\`\`\`

## AI workflow

- Design: \`GDD.md\`, \`TODO.md\`
- Cursor rules: \`.cursor/rules/\`
- Project skill: \`.cursor/skills/dota2-workshop-modding/\`
- Personal skills (recommended): \`dota2-typescript-mod\`, \`dota2-workshop-tools\`

Agent discipline: check **pitfalls.md** before coding.

## Layout

- \`src/vscripts\` → Lua (tstl)
- \`src/panorama\` → Panorama JS (tsc)
- \`src/common\` → shared \`.d.ts\`
- \`game/scripts/npc\` → KV
- \`content/\` → maps, panorama xml/css
`;
  fs.writeFileSync(path.join(targetDir, "README.md"), body, "utf8");
}

function printNextSteps(addonName, targetDir, installed) {
  console.log(`
══════════════════════════════════════════════════
  Project ready: ${targetDir}
  Addon name:    ${addonName}
══════════════════════════════════════════════════
Next:
  1. Open the folder in Cursor
  2. ${installed ? "Already installed." : "Run: npm install"}
  3. npm run dev
  4. npm run launch
  5. Fill GDD.md / TODO.md, then implement systems in src/vscripts

Ensure Dota 2 Workshop Tools is installed so junctions work.
`);
}

module.exports = {
  createProject,
  initWorkflowOnly,
  printHelp,
};
