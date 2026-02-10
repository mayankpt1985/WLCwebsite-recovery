const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');
const url = require('url');

const TARGET_URL = 'https://wlc.org.in';
const DUMP_DIR = String.raw`c:\WLC_WEBSITE\fresh_dump`;

// Ensure dump directory exists
if (!fs.existsSync(DUMP_DIR)) {
    fs.mkdirSync(DUMP_DIR, { recursive: true });
}

const visited = new Set();
const assetQueue = [];

// Helper to download a file
const downloadFile = (fileUrl, localPath) => {
    const proto = fileUrl.startsWith('https') ? https : http;
    const file = fs.createWriteStream(localPath);

    proto.get(fileUrl, (response) => {
        if (response.statusCode !== 200) {
            console.log(`Failed to download ${fileUrl}: ${response.statusCode}`);
            return;
        }
        response.pipe(file);
        file.on('finish', () => {
            file.close();
            console.log(`Downloaded: ${path.basename(localPath)}`);
        });
    }).on('error', (err) => {
        fs.unlink(localPath, () => { }); // Delete failed file
        console.error(`Error downloading ${fileUrl}: ${err.message}`);
    });
};

// Helper to crawl and parse
const crawl = (pageUrl) => {
    if (visited.has(pageUrl)) return;
    visited.add(pageUrl);

    console.log(`Crawling: ${pageUrl}`);

    const proto = pageUrl.startsWith('https') ? https : http;

    proto.get(pageUrl, (res) => {
        let data = '';
        res.on('data', (chunk) => data += chunk);
        res.on('end', () => {
            //Regex for src/href
            const resourceRegex = /(?:src|href)=["']([^"']+)["']/g;
            let match;
            while ((match = resourceRegex.exec(data)) !== null) {
                let resPath = match[1];

                // Handle relative paths
                if (!resPath.startsWith('http')) {
                    resPath = new url.URL(resPath, pageUrl).href;
                }

                // Filter for assets (img, css, js, font, video)
                if (resPath.match(/\.(png|jpg|jpeg|gif|svg|mp4|webm|css|js|woff2|woff|ttf|ico)/i)) {
                    // Determine local filename
                    const fileName = path.basename(new url.URL(resPath).pathname);
                    const localPath = path.join(DUMP_DIR, fileName);

                    if (!fs.existsSync(localPath)) {
                        downloadFile(resPath, localPath);
                    }
                }
            }
        });

    }).on('error', (err) => {
        console.error(`Error crawling ${pageUrl}: ${err.message}`);
    });
};

// Start Crawl
crawl(TARGET_URL);
