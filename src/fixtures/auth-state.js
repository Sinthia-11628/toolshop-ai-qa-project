const path = require('path');

const AUTH_DIR = path.resolve(__dirname, '../../playwright/.auth');
const AUTH_STATE_PATH = path.join(AUTH_DIR, 'user.json');
const AUTH_CREDENTIALS_PATH = path.join(AUTH_DIR, 'credentials.json');

module.exports = {
  AUTH_DIR,
  AUTH_STATE_PATH,
  AUTH_CREDENTIALS_PATH
};
