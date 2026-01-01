/**
 * Project Confidence - Backend Server
 * 
 * This server:
 * 1. Serves the static frontend files
 * 2. Proxies Gemini API calls (keeps your API key hidden)
 * 
 * For Replit:
 * - Add your API key to Secrets as GEMINI_API_KEY
 * - Click Run to start the server
 */

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;

// MIME types for static files
const MIME_TYPES = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'application/javascript',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon'
};

const server = http.createServer(async (req, res) => {
    // CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
    }

    // API endpoint for Gemini OCR
    if (req.url === '/api/ocr' && req.method === 'POST') {
        await handleOcrRequest(req, res);
        return;
    }

    // Serve static files
    serveStaticFile(req, res);
});

async function handleOcrRequest(req, res) {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'API key not configured. Add GEMINI_API_KEY to Replit Secrets.' }));
        return;
    }

    try {
        // Read request body
        let body = '';
        for await (const chunk of req) {
            body += chunk;
        }
        const { imageData } = JSON.parse(body);

        if (!imageData) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'No image data provided' }));
            return;
        }

        // Call Gemini API
        const result = await callGeminiApi(apiKey, imageData);

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(result));

    } catch (error) {
        console.error('OCR Error:', error);
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: error.message }));
    }
}

async function callGeminiApi(apiKey, imageData) {
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

    // Remove data URL prefix to get base64
    const base64Data = imageData.replace(/^data:image\/\w+;base64,/, '');
    const mimeType = imageData.match(/^data:(image\/\w+);base64,/)?.[1] || 'image/jpeg';

    const prompt = `You are analyzing a Saudi Arabia VAT receipt/invoice. Extract the following information and return ONLY valid JSON (no markdown, no explanation):

{
    "supplierName": "business/store name",
    "supplierTin": "15-digit tax registration number starting with 3",
    "netAmount": <number - amount before VAT>,
    "vatAmount": <number - VAT amount (usually 15%)>,
    "totalAmount": <number - total including VAT>,
    "date": "YYYY-MM-DD format"
}

Rules:
- The TIN (الرقم الضريبي) is a 15-digit number starting with 3
- If you can't find a value, use null
- Amounts should be numbers, not strings
- Look for Arabic labels like: الإجمالي (total), ضريبة (tax), الرقم الضريبي (TIN)
- Date format: convert to YYYY-MM-DD regardless of original format`;

    const requestBody = {
        contents: [{
            parts: [
                { text: prompt },
                {
                    inline_data: {
                        mime_type: mimeType,
                        data: base64Data
                    }
                }
            ]
        }],
        generationConfig: {
            temperature: 0.1,
            maxOutputTokens: 500
        }
    };

    const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Gemini API error: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    const textResponse = data.candidates?.[0]?.content?.parts?.[0]?.text || '';

    // Parse JSON from response
    let jsonStr = textResponse.trim();
    if (jsonStr.startsWith('```')) {
        jsonStr = jsonStr.replace(/```json?\n?/g, '').replace(/```/g, '').trim();
    }

    return JSON.parse(jsonStr);
}

function serveStaticFile(req, res) {
    let filePath = req.url === '/' ? '/index.html' : req.url;

    // Security: prevent directory traversal
    filePath = path.normalize(filePath).replace(/^(\.\.[\/\\])+/, '');

    const fullPath = path.join(__dirname, filePath);
    const ext = path.extname(fullPath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    fs.readFile(fullPath, (err, content) => {
        if (err) {
            if (err.code === 'ENOENT') {
                res.writeHead(404, { 'Content-Type': 'text/plain' });
                res.end('File not found');
            } else {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Server error');
            }
        } else {
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content);
        }
    });
}

server.listen(PORT, () => {
    console.log(`✅ Confidence VAT App running at http://localhost:${PORT}`);
    console.log(`\n📋 Setup Checklist:`);
    console.log(`   1. Add GEMINI_API_KEY to Replit Secrets`);
    console.log(`   2. Click Run to start the server`);
    console.log(`   3. Share your Replit URL with users\n`);
});
