import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const srcDir = path.resolve(__dirname, 'src');

function getAllFiles(dirPath, arrayOfFiles) {
  const files = fs.readdirSync(dirPath);
  arrayOfFiles = arrayOfFiles || [];

  files.forEach(function(file) {
    if (fs.statSync(dirPath + "/" + file).isDirectory()) {
      arrayOfFiles = getAllFiles(dirPath + "/" + file, arrayOfFiles);
    } else {
      arrayOfFiles.push(path.join(dirPath, "/", file));
    }
  });

  return arrayOfFiles;
}

const allFiles = getAllFiles(srcDir).filter(f => f.endsWith('.ts') || f.endsWith('.tsx'));

allFiles.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  if (content.includes('@/')) {
    const fileDir = path.dirname(file);
    const relativeToSrc = path.relative(fileDir, srcDir);
    const prefix = relativeToSrc === '' ? './' : relativeToSrc.replace(/\\/g, '/') + '/';
    
    const newContent = content.replace(/from\s+['"]@\/(.*?)['"]/g, (match, p1) => {
      return `from '${prefix}${p1}'`;
    }).replace(/import\s+['"]@\/(.*?)['"]/g, (match, p1) => {
      return `import '${prefix}${p1}'`;
    });
    
    if (content !== newContent) {
      console.log(`Updating ${file}`);
      fs.writeFileSync(file, newContent);
    }
  }
});
