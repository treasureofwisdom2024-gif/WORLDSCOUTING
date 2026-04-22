const fs = require('fs');
const path = require('path');

const csvPath = path.join(__dirname, 'public', 'alfohod_data.csv');

if (!fs.existsSync(csvPath)) {
    console.error('CSV file not found at:', csvPath);
    process.exit(1);
}

const content = fs.readFileSync(csvPath, 'utf8');
const lines = content.split('\n');

if (lines.length === 0) {
    console.error('CSV is empty');
    process.exit(1);
}

const header = lines[0];
const dataLines = lines.slice(1);

const cleanedLines = dataLines.filter(line => {
    const parts = line.split(',');
    if (parts.length < 5) return false; // Missing columns
    const url = parts[4]?.trim();
    const title = parts[1]?.trim();
    // Keep only if both title and URL are present and valid
    return title && url && url.startsWith('http');
});

console.log(`Original lines: ${dataLines.length}`);
console.log(`Cleaned lines: ${cleanedLines.length}`);
console.log(`Removed: ${dataLines.length - cleanedLines.length}`);

const newContent = [header, ...cleanedLines].join('\n');
fs.writeFileSync(csvPath, newContent, 'utf8');

console.log('CSV cleaned successfully!');
