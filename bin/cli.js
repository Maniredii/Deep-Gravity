#!/usr/bin/env node

/**
 * DeepGravity CLI
 * Extreme AI Token & Quota Optimizer for Google Antigravity & Gemini CLI.
 */

const { installGlobal, installProject, checkStatus, uninstall } = require('../lib/installer');
const { runDoctor } = require('../lib/doctor');
const { createCheckpoint } = require('../lib/checkpoint');
const { listPlugins, setPluginState, applyProfile } = require('../lib/plugins');
const { auditMcp, estimateSavings } = require('../lib/mcp');
const { printModels } = require('../lib/models');
const { cleanCache } = require('../lib/cleaner');
const { injectGitignore } = require('../lib/gitignore');

function printHelp() {
  console.log(`
DeepGravity - Extreme AI Token & Quota Optimizer for Antigravity

Usage:
  npx deepgravity [command] [options]
  npx deepgravity-token-saver [command] [options]
  npx dg-saver [command] [options]

Commands:
  install (default)         Install global DeepGravity rules for ALL projects
  project                   Install GEMINI.md in the current working directory
  status                    Check if token-saving rules are currently active
  doctor                    Run diagnostic health check with A-F grading & recommendations
  checkpoint                Save active task & git state before running /compact
  models                    Show Antigravity model tiers & token quota economics
  estimate                  Estimate token savings and prompt footprint
  profile <name>            Apply plugin profile: minimal | mobile | web | full
  prune-science             Disable all unused science/bio plugins in one command
  plugins                   List all installed plugins and their enabled status
  disable <plugin-name>     Disable a plugin to stop it injecting skills into prompts
  enable <plugin-name>      Re-enable an installed plugin
  clean                     Prune stale logs and crash files from ~/.gemini
  gitignore                 Add AI cache & build exclusions to current .gitignore
  uninstall                 Remove global token-saving rules
  help                      Show this help message

Options:
  --project                 Install at current project level instead of globally
`);
}

// CLI Arg router
const args = process.argv.slice(2);
const command = args[0] || 'install';

switch (command) {
  case 'install':
    if (args.includes('--project')) {
      installProject();
    } else {
      installGlobal();
    }
    break;
  case 'project':
  case 'init':
    installProject();
    break;
  case 'status':
    checkStatus();
    break;
  case 'doctor':
  case 'check':
    runDoctor();
    break;
  case 'checkpoint':
    createCheckpoint();
    break;
  case 'models':
  case 'model-tiers':
    printModels();
    break;
  case 'audit':
    auditMcp();
    break;
  case 'estimate':
    estimateSavings();
    break;
  case 'prune-science':
  case 'prune-plugins':
    applyProfile('minimal');
    break;
  case 'profile':
    if (!args[1]) {
      console.log('[!] Specify profile: minimal | mobile | web | full');
    } else {
      applyProfile(args[1].toLowerCase());
    }
    break;
  case 'plugins':
  case 'list-plugins':
    listPlugins();
    break;
  case 'disable':
    if (!args[1]) {
      console.log('[!] Specify plugin name: npx deepgravity disable <name>');
    } else {
      setPluginState(args[1], false);
    }
    break;
  case 'enable':
    if (!args[1]) {
      console.log('[!] Specify plugin name: npx deepgravity enable <name>');
    } else {
      setPluginState(args[1], true);
    }
    break;
  case 'clean':
  case 'prune':
    cleanCache();
    break;
  case 'gitignore':
    injectGitignore();
    break;
  case 'uninstall':
  case 'remove':
    uninstall();
    break;
  case 'help':
  case '--help':
  case '-h':
    printHelp();
    break;
  default:
    console.log(`[!] Unknown command: ${command}`);
    printHelp();
    process.exit(1);
}
