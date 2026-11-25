const fs = require('fs');
const { GLOBAL_CONFIG_FILE } = require('./paths');

function listPlugins() {
  console.log('====================================================');
  console.log('  DEEPGRAVITY INSTALLED PLUGINS AUDITOR            ');
  console.log('====================================================\n');

  if (!fs.existsSync(GLOBAL_CONFIG_FILE)) {
    console.log(`[-] Config file not found: ${GLOBAL_CONFIG_FILE}`);
    return;
  }

  try {
    const raw = fs.readFileSync(GLOBAL_CONFIG_FILE, 'utf8');
    const config = JSON.parse(raw);
    const plugins = config.plugins || {};
    const names = Object.keys(plugins);

    console.log(`Found ${names.length} installed plugin(s):\n`);
    names.forEach((name) => {
      const p = plugins[name];
      const isEnabled = p.enabled !== false;
      const statusStr = isEnabled ? '[ENABLED] ' : '[DISABLED]';
      console.log(`  ${statusStr} ${name}`);
    });

    console.log('\nTip: Switch profiles easily:');
    console.log('  npx deepgravity profile minimal   (Disables heavy science/bio plugins)');
    console.log('  npx deepgravity profile full      (Enables all plugins)');
    console.log('  npx deepgravity profile mobile    (Enables Flutter/Android, disables science)');
  } catch (err) {
    console.error('[-] Error reading plugins:', err.message);
  }
}

function setPluginState(pluginName, state) {
  if (!fs.existsSync(GLOBAL_CONFIG_FILE)) {
    console.log(`[-] Config file not found: ${GLOBAL_CONFIG_FILE}`);
    return;
  }

  try {
    const raw = fs.readFileSync(GLOBAL_CONFIG_FILE, 'utf8');
    const config = JSON.parse(raw);
    config.plugins = config.plugins || {};

    if (!config.plugins[pluginName]) {
      console.log(`[-] Plugin "${pluginName}" is not registered in config.json.`);
      return;
    }

    config.plugins[pluginName].enabled = state;
    fs.writeFileSync(GLOBAL_CONFIG_FILE, JSON.stringify(config, null, 2), 'utf8');
    console.log(`[+] Plugin "${pluginName}" set to enabled = ${state}.`);
  } catch (err) {
    console.error('[-] Error updating plugin state:', err.message);
  }
}

function applyProfile(profileName) {
  if (!fs.existsSync(GLOBAL_CONFIG_FILE)) {
    console.log(`[-] Config file not found: ${GLOBAL_CONFIG_FILE}`);
    return;
  }

  const sciencePlugins = ['chemistry', 'genomics', 'science-overview', 'scientific-literature', 'structural-biology'];
  const mobilePlugins = ['android-cli-plugin', 'flutter'];
  const webPlugins = ['chrome-devtools-plugin', 'modern-web-guidance-plugin'];

  try {
    const raw = fs.readFileSync(GLOBAL_CONFIG_FILE, 'utf8');
    const config = JSON.parse(raw);
    config.plugins = config.plugins || {};

    console.log(`[*] Applying profile: "${profileName.toUpperCase()}"...\n`);

    Object.keys(config.plugins).forEach((pName) => {
      if (profileName === 'minimal') {
        if (sciencePlugins.includes(pName)) {
          config.plugins[pName].enabled = false;
        }
      } else if (profileName === 'mobile') {
        if (sciencePlugins.includes(pName)) config.plugins[pName].enabled = false;
        if (mobilePlugins.includes(pName) || webPlugins.includes(pName)) config.plugins[pName].enabled = true;
      } else if (profileName === 'web') {
        if (sciencePlugins.includes(pName) || mobilePlugins.includes(pName)) config.plugins[pName].enabled = false;
        if (webPlugins.includes(pName)) config.plugins[pName].enabled = true;
      } else if (profileName === 'full') {
        config.plugins[pName].enabled = true;
      }
    });

    fs.writeFileSync(GLOBAL_CONFIG_FILE, JSON.stringify(config, null, 2), 'utf8');
    console.log(`[SUCCESS] Profile "${profileName}" applied successfully.`);
    listPlugins();
  } catch (err) {
    console.error('[-] Error applying profile:', err.message);
  }
}

module.exports = {
  listPlugins,
  setPluginState,
  applyProfile
};
