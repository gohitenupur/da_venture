const fs = require('fs');
const path = require('path');
const viewsDir = 'frontend/src/views';
const files = fs.readdirSync(viewsDir).filter(f => f.endsWith('.jsx'));
let totalReplacements = 0;

files.forEach(file => {
    const fPath = path.join(viewsDir, file);
    let content = fs.readFileSync(fPath, 'utf8');
    let original = content;

    content = content.replace(/'#0a0b14'/g, "'var(--bg-main)'");
    content = content.replace(/'#fff'/g, "'var(--text-heading)'");
    content = content.replace(/"#fff"/g, '"var(--text-heading)"');
    content = content.replace(/'#9ca3af'/g, "'var(--text-muted)'");
    content = content.replace(/'#6b7280'/g, "'var(--subtle-text)'");
    content = content.replace(/'rgba\(255,255,255,0\.07\)'/g, "'var(--border-color)'");
    content = content.replace(/'rgba\(255,255,255,0\.1\)'/g, "'var(--border-color)'");
    content = content.replace(/'rgba\(255,255,255,0\.02\)'/g, "'var(--stat-bg)'");
    content = content.replace(/'rgba\(255,255,255,0\.05\)'/g, "'var(--input-bg)'");
    content = content.replace(/background: 'rgba\\(16,17,31,0\\.95\\)'/g, "background: 'var(--admin-header-bg)'");
    content = content.replace(/background: 'linear-gradient\\(180deg,#10111f 0%,#0a0b14 100%\\)'/g, "background: 'var(--sidebar-bg)'");

    if (original !== content) {
        fs.writeFileSync(fPath, content);
        totalReplacements++;
        console.log(`Updated ${file}`);
    }
});
console.log('Modified files:', totalReplacements);
