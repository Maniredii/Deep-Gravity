const fs = require('fs');
const path = require('path');

function createCheckpoint() {
  const cwd = process.cwd();
  const checkpointFile = path.join(cwd, '.antigravity-checkpoint.md');
  const now = new Date().toISOString();

  let gitInfo = 'Git repository not detected';
  try {
    const { execSync } = require('child_process');
    const branch = execSync('git branch --show-current', { encoding: 'utf8', cwd }).trim();
    const status = execSync('git status -s', { encoding: 'utf8', cwd }).trim();
    gitInfo = `Branch: ${branch}\nStatus:\n${status || 'Working tree clean'}`;
  } catch {}

  const content = `# DeepGravity Session Checkpoint
Generated: ${now}
Directory: ${cwd}

## Version Control State
${gitInfo}

## Active Tasks & Deliverables
- [x] Checkpoint created before /compact
- [ ] Resume current milestone

## Compaction Recovery Instruction
When starting after /compact, read this file to restore context immediately in 1 step.
`;

  fs.writeFileSync(checkpointFile, content, 'utf8');
  console.log('====================================================');
  console.log('  DEEPGRAVITY CHECKPOINT CREATED                   ');
  console.log('====================================================\n');
  console.log(`[+] Saved checkpoint: ${checkpointFile}`);
  console.log('\nYou can now safely run /compact in Antigravity.');
  console.log('Your session context and active branch state have been preserved.\n');
}

module.exports = {
  createCheckpoint
};
