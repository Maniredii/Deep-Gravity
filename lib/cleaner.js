const fs = require('fs');
const path = require('path');
const { LOGS_DIR, CRASHES_DIR } = require('./paths');

function cleanCache() {
  console.log('====================================================');
  console.log('  DEEPGRAVITY CACHE & LOG PRUNER                   ');
  console.log('====================================================\n');

  let freedCount = 0;
  [LOGS_DIR, CRASHES_DIR].forEach((dir) => {
    if (fs.existsSync(dir)) {
      try {
        const files = fs.readdirSync(dir);
        files.forEach((f) => {
          const fp = path.join(dir, f);
          try {
            if (fs.statSync(fp).isFile()) {
              fs.unlinkSync(fp);
              freedCount++;
            }
          } catch {}
        });
      } catch {}
    }
  });

  console.log(`[+] Cleaned ${freedCount} stale log and crash dump file(s).`);
  console.log('[SUCCESS] Cache pruned.');
}

module.exports = {
  cleanCache
};
