function printModels() {
  console.log('====================================================');
  console.log('  DEEPGRAVITY MODEL TIERS & TOKEN ECONOMICS         ');
  console.log('====================================================\n');
  console.log('1. PRO (Gemini 2.5 / 1.5 Pro):');
  console.log('   - Quota Weight:  HIGHEST (Strict RPM & TPM caps).');
  console.log('   - Output Ratio:  Generation tokens cost 3x-4x more quota than input.');
  console.log('   - Compaction:    Mandatory every 4-6 turns to avoid quadratic context drain.');
  console.log('   - Best For:      Coordinator role, high-level architecture, complex bugs.\n');

  console.log('2. FLASH (Gemini 2.5 / 1.5 Flash):');
  console.log('   - Quota Weight:  MEDIUM-LOW (~5x - 10x cheaper than Pro).');
  console.log('   - Rate Limits:   High throughput, balanced reasoning.');
  console.log('   - Compaction:    Recommended every 8-10 turns.');
  console.log('   - Best For:      Feature coding, unit test authoring, standard tool calling.\n');

  console.log('3. FLASH-LITE (Gemini Flash-Lite):');
  console.log('   - Quota Weight:  NEAR-ZERO (~20x - 30x cheaper than Pro).');
  console.log('   - Rate Limits:   Ultra-high.');
  console.log('   - Best For:      Subagents running file searches, grep, git diffs, syntax checks.\n');

  console.log('4. INHERIT (Default Subagent Setting):');
  console.log('   - WARNING: If the parent session runs on Pro, subagents inherit Pro!');
  console.log('   - DeepGravity rule strictly forbids inheriting Pro for routine tasks.');
}

module.exports = {
  printModels
};
