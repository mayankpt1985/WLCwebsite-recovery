const fs = require('fs');
const path = require('path');

const jsPath = 'c:/WLC_WEBSITE/www.wlc.org.in/assets/index-USTDMNoO.js';
const outputDir = 'c:/WLC_WEBSITE/rebuild/public/assets';

const content = fs.readFileSync(jsPath, 'utf8');

// Regex to find variable declarations with data:image/svg+xml
const regex = /([a-zA-Z0-9]+)\s*=\s*"(data:image\/svg\+xml,[^"]+)"/g;
let match;

let count = 0;
while ((match = regex.exec(content)) !== null) {
    const varName = match[1];
    const dataUri = match[2];

    // Decode URI component if needed (though usually raw in JS strings)
    // Actually, data URIs are usually base64 or URL encoded. 
    // The snippet showed "data:image/svg+xml,%3csvg..." which is URL encoded.

    try {
        const svgContent = decodeURIComponent(dataUri.replace('data:image/svg+xml,', ''));
        const filename = `restored_${varName}.svg`;
        fs.writeFileSync(path.join(outputDir, filename), svgContent);
        console.log(`Extracted ${filename}`);
        count++;
    } catch (e) {
        console.error(`Failed to decode ${varName}: ${e.message}`);
    }
}

console.log(`Total SVGs extracted: ${count}`);
