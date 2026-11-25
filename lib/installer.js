const fs = require('fs');
const path = require('path');
const {
  TEMPLATES_DIR,
  GLOBAL_GEMINI_DIR,
  GLOBAL_GEMINI_RULE,
  GLOBAL_AGENTS_RULES_DIR,
  GLOBAL_AGENTS_RULE,
  GLOBAL_SKILLS_DIR,
  GLOBAL_SKILL_FILE,
  ensureDirSync
} = require('./paths');

function installGlobal() {
  console.log('====================================================');
  console.log('  DEEPGRAVITY - GLOBAL INSTALLER                    ');
  console.log('====================================================\n');
  console.log('[*] Target: All workspaces and projects on this machine.\n');

  ensureDirSync(GLOBAL_GEMINI_DIR);
  ensureDirSync(GLOBAL_AGENTS_RULES_DIR);
  ensureDirSync(GLOBAL_SKILLS_DIR);

  const ruleTemplate = fs.readFileSync(path.join(TEMPLATES_DIR, 'GEMINI.md'), 'utf8');
  const skillTemplate = fs.readFileSync(path.join(TEMPLATES_DIR, 'SKILL.md'), 'utf8');

  fs.writeFileSync(GLOBAL_GEMINI_RULE, ruleTemplate, 'utf8');
  console.log(`[+] Installed global rule:      ${GLOBAL_GEMINI_RULE}`);

  fs.writeFileSync(GLOBAL_AGENTS_RULE, ruleTemplate, 'utf8');
  console.log(`[+] Installed global agent rule: ${GLOBAL_AGENTS_RULE}`);

  fs.writeFileSync(GLOBAL_SKILL_FILE, skillTemplate, 'utf8');
  console.log(`[+] Installed global skill:      ${GLOBAL_SKILL_FILE}`);

  console.log('\n[SUCCESS] DeepGravity is active globally!');
}

function installProject() {
  const cwd = process.cwd();
  console.log(`[*] Installing project-level GEMINI.md in: ${cwd}\n`);

  const ruleTemplate = fs.readFileSync(path.join(TEMPLATES_DIR, 'GEMINI.md'), 'utf8');
  const projectRule = path.join(cwd, 'GEMINI.md');

  fs.writeFileSync(projectRule, ruleTemplate, 'utf8');
  console.log(`[+] Created project rule: ${projectRule}`);
  console.log('[SUCCESS] Project rule created.');
}

function checkStatus() {
  console.log('====================================================');
  console.log('  DEEPGRAVITY - STATUS CHECK                        ');
  console.log('====================================================\n');

  const geminiExists = fs.existsSync(GLOBAL_GEMINI_RULE);
  const agentsRuleExists = fs.existsSync(GLOBAL_AGENTS_RULE);
  const skillExists = fs.existsSync(GLOBAL_SKILL_FILE);

  console.log(`  Global GEMINI.md:        [${geminiExists ? 'ACTIVE' : 'MISSING'}] (${GLOBAL_GEMINI_RULE})`);
  console.log(`  Global Agents Rule:      [${agentsRuleExists ? 'ACTIVE' : 'MISSING'}] (${GLOBAL_AGENTS_RULE})`);
  console.log(`  Global Quota Skill:      [${skillExists ? 'ACTIVE' : 'MISSING'}] (${GLOBAL_SKILL_FILE})`);

  if (geminiExists && agentsRuleExists && skillExists) {
    console.log('\n[STATUS: FULLY OPERATIONAL] DeepGravity rules are protecting all workspaces.');
  } else {
    console.log('\n[STATUS: INCOMPLETE] Run "npx deepgravity install" to activate.');
  }
}

function uninstall() {
  console.log('[*] Uninstalling DeepGravity global rules...\n');
  [GLOBAL_GEMINI_RULE, GLOBAL_AGENTS_RULE, GLOBAL_SKILL_FILE].forEach((file) => {
    if (fs.existsSync(file)) {
      fs.unlinkSync(file);
      console.log(`[-] Removed: ${file}`);
    }
  });
  console.log('\n[SUCCESS] Uninstalled successfully.');
}

module.exports = {
  installGlobal,
  installProject,
  checkStatus,
  uninstall
};
