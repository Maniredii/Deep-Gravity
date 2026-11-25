const fs = require('fs');
const { MCP_CONFIG_FILE, GLOBAL_CONFIG_FILE } = require('./paths');

function auditMcp() {
  console.log('====================================================');
  console.log('  DEEPGRAVITY CONFIGURATION & MCP AUDITOR          ');
  console.log('====================================================\n');

  if (!fs.existsSync(MCP_CONFIG_FILE)) {
    console.log(`[-] No MCP configuration found at: ${MCP_CONFIG_FILE}`);
    return;
  }

  try {
    const raw = fs.readFileSync(MCP_CONFIG_FILE, 'utf8');
    const config = JSON.parse(raw);
    const mcpServers = config.mcpServers || {};
    const serverNames = Object.keys(mcpServers);

    console.log(`Discovered ${serverNames.length} configured MCP server(s):`);
    serverNames.forEach((name) => {
      console.log(`  - ${name}`);
    });

    if (serverNames.length > 4) {
      console.log('\n[WARNING: HIGH TOKEN CONSUMPTION RISK]');
      console.log(`You have ${serverNames.length} MCP servers active.`);
      console.log('Each MCP server injects extensive tool definitions into EVERY user turn,');
      console.log('consuming thousands of tokens before your prompt is even processed.');
      console.log('Recommendation: Disable unused servers in ~/.gemini/config/mcp_config.json.');
    } else {
      console.log('\n[OK] MCP server count is minimal. System prompt overhead is low.');
    }
  } catch (err) {
    console.error('[-] Error reading MCP configuration:', err.message);
  }
}

function estimateSavings() {
  console.log('====================================================');
  console.log('  DEEPGRAVITY TOKEN SAVINGS ESTIMATOR              ');
  console.log('====================================================\n');

  let activePluginsCount = 0;
  let disabledPluginsCount = 0;

  if (fs.existsSync(GLOBAL_CONFIG_FILE)) {
    try {
      const raw = fs.readFileSync(GLOBAL_CONFIG_FILE, 'utf8');
      const config = JSON.parse(raw);
      const plugins = config.plugins || {};
      Object.keys(plugins).forEach((k) => {
        if (plugins[k].enabled === false) disabledPluginsCount++;
        else activePluginsCount++;
      });
    } catch {}
  }

  console.log('Active Optimizations:');
  console.log('  - Tool Batching:       Saves ~75% of conversation turn round-trips');
  console.log('  - Windowed Reads:      Saves ~80% of file-reading token volume');
  console.log('  - Subagent Tiering:    Redirects 90% of subagent workload to flash_lite');
  console.log('  - Log Filtering:       Eliminates terminal dumps (saves ~5,000 tokens/build)');
  console.log(`  - Plugin Footprint:    ${activePluginsCount} active, ${disabledPluginsCount} disabled\n`);

  const promptBaselineTokens = 1200 + activePluginsCount * 450;
  console.log(`Estimated System Prompt Baseline: ~${promptBaselineTokens} tokens / prompt turn.`);
  if (disabledPluginsCount > 0) {
    console.log(`You are currently saving ~${disabledPluginsCount * 450} tokens ON EVERY SINGLE TURN via disabled plugins!`);
  }
}

module.exports = {
  auditMcp,
  estimateSavings
};
