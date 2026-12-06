// Generates capacitor.config.json from the APP_URL environment variable.
import { writeFileSync } from 'node:fs';

const appUrl = (process.env.APP_URL || '').trim();
const appId = (process.env.APP_ID || 'com.boltdiy.app').trim();
const appName = (process.env.APP_NAME || 'bolt.diy').trim();

if (!/^https?:\/\//i.test(appUrl)) {
  console.error(
    'APP_URL is missing or invalid. Set it to your deployed bolt.diy URL, e.g. https://bolt.example.com',
  );
  process.exit(1);
}

const url = new URL(appUrl);

const config = {
  appId,
  appName,
  webDir: 'www',
  server: {
    url: url.origin + url.pathname.replace(/\/$/, ''),
    cleartext: url.protocol === 'http:',
    allowNavigation: [url.hostname, `*.${url.hostname}`],
  },
  android: {
    allowMixedContent: true,
  },
};

writeFileSync('capacitor.config.json', JSON.stringify(config, null, 2) + '\n');
console.log('Wrote capacitor.config.json for', config.server.url);
