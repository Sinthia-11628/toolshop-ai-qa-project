const fs = require('fs/promises');
const { AUTH_STATE_PATH } = require('../src/fixtures/auth-state');

module.exports = async () => {
  await fs.rm(AUTH_STATE_PATH, { force: true });
};
