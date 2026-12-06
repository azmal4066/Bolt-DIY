// Small post-`cap add android` tweaks to AndroidManifest.xml.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const manifestPath = 'android/app/src/main/AndroidManifest.xml';

if (!existsSync(manifestPath)) {
  console.error('AndroidManifest.xml not found. Run `npx cap add android` first.');
  process.exit(1);
}

let xml = readFileSync(manifestPath, 'utf8');

// Allow plain-http servers (e.g. a LAN / VPS without TLS).
if (!xml.includes('usesCleartextTraffic')) {
  xml = xml.replace('<application', '<application\n        android:usesCleartextTraffic="true"');
}

// Make sure the soft keyboard resizes the page instead of covering the chat input.
if (!xml.includes('windowSoftInputMode')) {
  xml = xml.replace('<activity', '<activity\n            android:windowSoftInputMode="adjustResize"');
}

// Microphone / camera / file access used by the web app (voice prompt, image upload).
for (const perm of ['android.permission.INTERNET', 'android.permission.RECORD_AUDIO', 'android.permission.MODIFY_AUDIO_SETTINGS']) {
  if (!xml.includes(perm)) {
    xml = xml.replace('</manifest>', `    <uses-permission android:name="${perm}" />\n</manifest>`);
  }
}

writeFileSync(manifestPath, xml);
console.log('Patched', manifestPath);
