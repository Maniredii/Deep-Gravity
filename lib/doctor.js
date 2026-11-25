const fs = require('fs');
const {
  GLOBAL_GEMINI_RULE,
  GLOBAL_AGENTS_RULE,
  GLOBAL_SKILL_FILE,
  GLOBAL_CONFIG_FILE,
  MCP_CONFIG_FILE
} = require('./paths');

function runDoctor() {
  console.log('====================================================');
  console.log('  DEEPGRAVITY DOCTOR - HEALTH CHECK                 ');
  console.log('====================================================\n');

  let score = 0;
  const issues = [];

  if (fs.existsSync(GLOBAL_GEMINI_RULE)) {
    console.log('  [PASS] Global GEMINI.md is active (+20 pts)');
    score += 20;
  } else {
    console.log('  [FAIL] Global GEMINI.md missing (0 pts)');
    issues.push('Run "npx deepgravity install" to create global GEMINI.md.');
  }

  if (fs.existsSync(GLOBAL_AGENTS_RULE)) {
    console.log('  [PASS] Global Agents Rules active (+20 pts)');
    score += 20;
  } else {
    console.log('  [FAIL] Global Agents Rules missing (0 pts)');
    issues.push('Run "npx deepgravity install" to create agents rules.');
  }

  if (fs.existsSync(GLOBAL_SKILL_FILE)) {
    console.log('  [PASS] Global Quota Skill installed (+20 pts)');
    score += 20;
  } else {
    console.log('  [FAIL] Global Quota Skill missing (0 pts)');
    issues.push('Run "npx deepgravity install" to deploy the quota skill.');
  }

  let scienceDisabled = true;
  if (fs.existsSync(GLOBAL_CONFIG_FILE)) {
    try {
      const config = JSON.parse(fs.readFileSync(GLOBAL_CONFIG_FILE, 'utf8'));
      const plugins = config.plugins || {};
      const scienceList = ['chemistry', 'genomics', 'structural-biology', 'scientific-literature'];
      scienceList.forEach((s) => {
        if (plugins[s] && plugins[s].enabled !== false) scienceDisabled = false;
      });
    } catch {}
  }
  if (scienceDisabled) {
    console.log('  [PASS] Unused science plugins pruned (+20 pts)');
    score += 20;
  } else {
    console.log('  [WARN] Unused science plugins are active, inflating prompt tokens (0 pts)');
    issues.push('Run "npx deepgravity prune-science" to reclaim ~2,250 tokens per turn.');
  }

  let mcpCount = 0;
  if (fs.existsSync(MCP_CONFIG_FILE)) {
    try {
      const mcp = JSON.parse(fs.readFileSync(MCP_CONFIG_FILE, 'utf8'));
      mcpCount = Object.keys(mcp.mcpServers || {}).length;
    } catch {}
  }
  if (mcpCount <= 4) {
    console.log(`  [PASS] MCP servers count (${mcpCount}) is minimal (+20 pts)`);
    score += 20;
  } else {
    console.log(`  [WARN] High MCP server count (${mcpCount}), schemas inflating turns (0 pts)`);
    issues.push('Audit and disable unnecessary MCP servers in ~/.gemini/config/mcp_config.json.');
  }

  let grade = 'F';
  if (score === 100) grade = 'A+ (Optimal Token Preservation)';
  else if (score >= 80) grade = 'A (Good Protection)';
  else if (score >= 60) grade = 'B (Moderate Protection)';
  else if (score >= 40) grade = 'C (High Token Risk)';

  console.log(`\nOVERALL SCORE: ${score}/100 [GRADE: ${grade}]`);

  if (issues.length > 0) {
    console.log('\nRecommendations:');
    issues.forEach((rec, i) => console.log(`  ${i + 1}. ${rec}`));
  } else {
    console.log('\nYour Antigravity environment is configured for maximum token efficiency.');
  }
}

module.exports = {
  runDoctor
};
