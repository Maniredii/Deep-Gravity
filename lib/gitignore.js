const fs = require('fs');
const path = require('path');

function injectGitignore() {
  const cwd = process.cwd();
  const gitignorePath = path.join(cwd, '.gitignore');
  const tokenHeavyPatterns = [
    '# DeepGravity & AI cache ignores',
    '.antigravity-checkpoint.md',
    '.gemini/',
    '.agents/brain/',
    '*.log',
    'build/',
    'dist/',
    '.dart_tool/'
  ];

  let currentContent = '';
  if (fs.existsSync(gitignorePath)) {
    currentContent = fs.readFileSync(gitignorePath, 'utf8');
  }

  const toAdd = tokenHeavyPatterns.filter((p) => !currentContent.includes(p));
  if (toAdd.length === 0) {
    console.log('[OK] .gitignore already contains token-heavy exclusion patterns.');
    return;
  }

  const newContent = currentContent + '\n' + toAdd.join('\n') + '\n';
  fs.writeFileSync(gitignorePath, newContent, 'utf8');
  console.log(`[+] Added ${toAdd.length} exclusion pattern(s) to ${gitignorePath}.`);
}

module.exports = {
  injectGitignore
};
