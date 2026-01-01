# Confidence - KSA VAT Compliance App

A mobile-friendly web app for Saudi micro-SMEs to capture receipts, extract VAT data with AI, and prepare ZATCA tax returns.

## 🚀 Deploy to Replit

### Step 1: Create a Repl
1. Go to [replit.com](https://replit.com)
2. Click **"+ Create Repl"**
3. Choose **"Node.js"** (not HTML/CSS/JS)
4. Name it `confidence-vat`

### Step 2: Upload Files
Delete any default files, then upload all files from this folder:
- `index.html`
- `styles.css`
- `app.js`
- `config.js`
- `server.js`
- `.replit`

### Step 3: Add Your API Key
1. Click the **🔒 Secrets** tab (lock icon in left panel)
2. Add a new secret:
   - **Key:** `GEMINI_API_KEY`
   - **Value:** Your Gemini API key

### Step 4: Run!
Click the green **Run** button. Your app will be live at:
```
https://confidence-vat.yourusername.repl.co
```

---

## 📁 Files

| File | Purpose |
|------|---------|
| `index.html` | Main app UI (Arabic + English) |
| `styles.css` | Styling (RTL/LTR support) |
| `app.js` | Frontend logic |
| `config.js` | Configuration |
| `server.js` | Backend server (secures API key) |
| `.replit` | Replit run configuration |

---

## 🔒 Security

- Your Gemini API key is stored in **Replit Secrets** (environment variable)
- The frontend calls `/api/ocr` on your server
- The server adds the API key and calls Gemini
- Users never see your API key

---

## ✨ Features

- 📸 Receipt capture via camera or upload
- 🤖 AI-powered data extraction (Gemini Vision)
- 🌐 Arabic + English language toggle
- 📊 ZATCA Portal Mirror (Fields 7, 9, 10)
- 🔗 Audit trail with receipt images
- 💾 Local storage for transactions

---

## 💰 Cost

- Gemini API: ~$0.0025 per receipt (~$2.50 per 1,000 receipts)
- Replit hosting: Free tier available
