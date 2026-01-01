/**
 * Project Confidence - Configuration
 * 
 * For Replit Deployment:
 * - OCR calls go through the backend (API key hidden in Replit Secrets)
 * - No API key needed in this file!
 */

const CONFIG = {
    // OCR Provider: 'gemini' (uses backend) or 'tesseract' (free, client-side)
    OCR_PROVIDER: 'gemini',

    // Backend API endpoint (automatically detected)
    API_ENDPOINT: '/api/ocr'
};
