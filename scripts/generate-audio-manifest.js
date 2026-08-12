const fs = require('fs');
const path = require('path');

const audioDir = path.join(__dirname, '..', 'audio');
const manifestPath = path.join(__dirname, '..', 'netlify', 'functions', 'audio-manifest.json');
const validExtensions = ['.mp3', '.wav', '.ogg', '.m4a', '.aac'];

if (!fs.existsSync(audioDir)) {
  console.error('Audio directory not found:', audioDir);
  process.exit(1);
}

const files = fs.readdirSync(audioDir).filter((file) => {
  const ext = path.extname(file).toLowerCase();
  return validExtensions.includes(ext);
});

fs.mkdirSync(path.dirname(manifestPath), { recursive: true });
fs.writeFileSync(manifestPath, JSON.stringify(files, null, 2), 'utf8');
console.log(`Audio manifest written to ${manifestPath} (${files.length} files)`);
