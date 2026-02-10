const fs = require('fs');
const path = require('path');

// Use raw string for Windows path to avoid escape issues
const filePath = String.raw`c:\WLC_WEBSITE\www.wlc.org.in\assets\index-USTDMNoO.js`;

try {
    console.log(`Reading file: ${filePath}`);
    const content = fs.readFileSync(filePath, 'utf8');

    // 1. Extract HTTPS Links (potential external assets)
    const linkRegex = /https?:\/\/[^\s"'`)]+/g;
    const links = content.match(linkRegex) || [];
    const uniqueLinks = [...new Set(links)];

    console.log("\n--- EXTERNAL LINKS FOUND ---");
    uniqueLinks.forEach(link => {
        // Filter for likely asset hosts
        if (link.includes('cloudinary') || link.includes('amazonaws') || link.includes('imgur') || link.includes('drive') || link.endsWith('.jpg') || link.endsWith('.png')) {
            console.log(link);
        }
    });

    // 2. Extract Local Asset References (with hashes)
    const assetRegex = /[\w-]+\.(png|jpg|jpeg|webp|svg|mp4)/g;
    const assets = content.match(assetRegex) || [];
    const uniqueAssets = [...new Set(assets)];

    console.log("\n--- LOCAL ASSETS REFERENCED ---");
    uniqueAssets.forEach(asset => console.log(asset));

    // 3. Search for Specific Content Strings
    const terms = ["We Ignite", "Why Women Leadership", "Meet the Founder", "Rupa Vora"];
    console.log("\n--- CONTENT CONTEXT ---");
    terms.forEach(term => {
        const index = content.indexOf(term);
        if (index !== -1) {
            console.log(`Found '${term}' at index ${index}`);
            // Print a small snippet around it
            const start = Math.max(0, index - 50);
            const end = Math.min(content.length, index + 150);
            console.log(`Context: ...${content.substring(start, end).replace(/\n/g, ' ')}...`);
        } else {
            console.log(`Not found: '${term}'`);
        }
    });

} catch (err) {
    console.error("Error:", err.message);
}
