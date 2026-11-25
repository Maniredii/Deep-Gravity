/**
 * Antigravity Token Saver
 * Core exports for programmatic integration
 */

const path = require('path');
const fs = require('fs');

module.exports = {
  templates: {
    getRuleTemplate: () => fs.readFileSync(path.join(__dirname, 'templates', 'GEMINI.md'), 'utf8'),
    getSkillTemplate: () => fs.readFileSync(path.join(__dirname, 'templates', 'SKILL.md'), 'utf8')
  }
};
