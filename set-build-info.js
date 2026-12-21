const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const pkg = require('./package.json');

function getGitInfo(command, fallback) {
    try {
        return execSync(command, { stdio: ['ignore', 'pipe', 'ignore'] })
            .toString()
            .trim();
    } catch {
        return fallback;
    }
}

// Extract major and minor from package.json (e.g., "1.2.0" -> "1.2")
const [major = '0', minor = '0'] = (pkg.version || '0.0.0').split('.');

// Total commits on current branch as the incrementing build number
const build = process.env.BUILD_NUMBER || getGitInfo('git rev-list --count HEAD', '0');

// Short commit hash (or CI run attempt) as the revision
const revision = process.env.BUILD_REVISION || getGitInfo('git rev-parse --short HEAD', 'local');

const fullVersion = `V ${major}.${minor}.${build}.${revision}`;
const timestamp = new Date().toISOString();

const content = `// Auto-generated at build time
export const BUILD_INFO = {
  version: '${fullVersion}',
  major: '${major}',
  minor: '${minor}',
  build: '${build}',
  revision: '${revision}',
  timestamp: '${timestamp}'
};
`;

const targetPath = path.join(__dirname, 'src/environments/build-info.ts');
fs.mkdirSync(path.dirname(targetPath), { recursive: true });
fs.writeFileSync(targetPath, content, 'utf8');
console.log(`Generated build info: ${fullVersion} (${timestamp})`);