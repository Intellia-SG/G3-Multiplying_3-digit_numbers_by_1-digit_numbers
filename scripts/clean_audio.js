import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const AUDIO_DIR = path.join(__dirname, '../public/assets/audio');
const MAP_FILE = path.join(__dirname, '../src/utils/audioMap.js');

async function main() {
  if (!fs.existsSync(AUDIO_DIR)) {
    console.log('No audio directory found. Nothing to clean.');
    return;
  }

  if (!fs.existsSync(MAP_FILE)) {
    console.log('No audioMap.js found. Cannot determine active files.');
    return;
  }

  // Very naive extraction of filenames from the map file for this demo
  const mapContent = fs.readFileSync(MAP_FILE, 'utf-8');
  const activeFiles = new Set();
  
  const matches = mapContent.matchAll(/"\/assets\/audio\/([^"]+\.mp3)"/g);
  for (const match of matches) {
    activeFiles.add(match[1]);
  }

  const files = fs.readdirSync(AUDIO_DIR);
  let deletedCount = 0;

  for (const file of files) {
    if (file.endsWith('.mp3') && !activeFiles.has(file)) {
      fs.unlinkSync(path.join(AUDIO_DIR, file));
      console.log(`Deleted orphan: ${file}`);
      deletedCount++;
    }
  }

  console.log(`Cleanup complete. Removed ${deletedCount} orphan audio files.`);
}

main();
