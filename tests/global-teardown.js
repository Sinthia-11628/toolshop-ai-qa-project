const fs = require('fs/promises');
const { AUTH_DIR } = require('../src/fixtures/auth-state');

module.exports = async () => {
  await fs.rm(AUTH_DIR, { recursive: true, force: true });
};
