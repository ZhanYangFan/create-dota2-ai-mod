#!/usr/bin/env node
"use strict";

const path = require("path");
const { createProject, initWorkflowOnly, printHelp } = require("../lib/scaffold");

async function main() {
  const args = process.argv.slice(2);
  if (args.length === 0 || args.includes("-h") || args.includes("--help")) {
    printHelp();
    process.exit(0);
  }

  const cmd = args[0];
  const flags = new Set(args.filter((a) => a.startsWith("-")));
  const positionals = args.filter((a) => !a.startsWith("-"));

  if (cmd === "init") {
    const target = path.resolve(positionals[1] || process.cwd());
    await initWorkflowOnly(target, { skipInstall: flags.has("--skip-install") });
    return;
  }

  // Default: create <addon-name> [directory]
  const addonName = cmd === "create" ? positionals[1] : positionals[0];
  if (!addonName) {
    console.error("Missing addon name.\n");
    printHelp();
    process.exit(1);
  }

  const dirArg = cmd === "create" ? positionals[2] : positionals[1];
  const targetDir = path.resolve(dirArg || path.join(process.cwd(), addonName));

  await createProject({
    addonName: sanitizeAddonName(addonName),
    targetDir,
    skipInstall: flags.has("--skip-install"),
    skipGit: flags.has("--skip-git"),
  });
}

function sanitizeAddonName(name) {
  const n = String(name)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, "_")
    .replace(/^_+|_+$/g, "");
  if (!n) {
    throw new Error("Invalid addon name");
  }
  return n;
}

main().catch((err) => {
  console.error("\n[create-dota2-ai-mod] failed:", err.message || err);
  process.exit(1);
});
