const path = require('path');
const os = require('os');
const fs = require('fs');

const HOME = os.homedir();
const TEMPLATES_DIR = path.join(__dirname, '..', 'templates');

const GLOBAL_GEMINI_DIR = path.join(HOME, '.gemini');
const GLOBAL_CONFIG_FILE = path.join(GLOBAL_GEMINI_DIR, 'config', 'config.json');
const GLOBAL_GEMINI_RULE = path.join(GLOBAL_GEMINI_DIR, 'GEMINI.md');

const GLOBAL_AGENTS_RULES_DIR = path.join(HOME, '.agents', 'rules');
const GLOBAL_AGENTS_RULE = path.join(GLOBAL_AGENTS_RULES_DIR, 'antigravity-quota-saver.md');

const GLOBAL_SKILLS_DIR = path.join(HOME, '.agents', 'skills', 'antigravity-quota-saver');
const GLOBAL_SKILL_FILE = path.join(GLOBAL_SKILLS_DIR, 'SKILL.md');

const MCP_CONFIG_FILE = path.join(GLOBAL_GEMINI_DIR, 'config', 'mcp_config.json');
const LOGS_DIR = path.join(GLOBAL_GEMINI_DIR, 'logs');
const CRASHES_DIR = path.join(GLOBAL_GEMINI_DIR, 'antigravity', 'crashes');

function ensureDirSync(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

module.exports = {
  HOME,
  TEMPLATES_DIR,
  GLOBAL_GEMINI_DIR,
  GLOBAL_CONFIG_FILE,
  GLOBAL_GEMINI_RULE,
  GLOBAL_AGENTS_RULES_DIR,
  GLOBAL_AGENTS_RULE,
  GLOBAL_SKILLS_DIR,
  GLOBAL_SKILL_FILE,
  MCP_CONFIG_FILE,
  LOGS_DIR,
  CRASHES_DIR,
  ensureDirSync
};
