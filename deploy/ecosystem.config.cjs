// PM2 process file for the inquiry API.
//
//   pm2 start /var/www/tazari/deploy/ecosystem.config.cjs
//   pm2 save
//   pm2 startup            # prints one command to run once, so PM2 comes back after reboot
//
// Settings (PORT, DATA_DIR, NODE_ENV) are read from /var/www/tazari/.env.
// Node 22 loads that file with --env-file-if-exists, so a missing file is not
// fatal; the API then falls back to its own defaults (port 4000, ./data).

module.exports = {
  apps: [
    {
      name: 'tazari-api',
      cwd: '/var/www/tazari/server',
      script: 'index.js',
      node_args: '--env-file-if-exists=/var/www/tazari/.env',

      instances: 1,
      exec_mode: 'fork',
      autorestart: true,
      max_restarts: 10,
      min_uptime: '10s',
      max_memory_restart: '300M',
      kill_timeout: 5000,

      out_file: '/var/log/tazari/api.out.log',
      error_file: '/var/log/tazari/api.err.log',
      merge_logs: true,
      time: true,
    },
  ],
}
