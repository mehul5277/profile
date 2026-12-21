const fs = require('fs');
const path = require('path');

const content = `// Auto-generated at build time
export const BUILD_INFO = {
  timestamp: '${new Date().toISOString()}'
};
`;

const targetPath = path.join(__dirname, 'src/environments/build-info.ts');
fs.mkdirSync(path.dirname(targetPath), { recursive: true });
fs.writeFileSync(targetPath, content, 'utf8');
console.log('Generated build timestamp:', new Date().toISOString());