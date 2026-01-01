/**
 * Project Confidence - KSA VAT Compliance App
 * Main Application Logic with i18n Support
 */

// =============================================================================
// Translations
// =============================================================================

const translations = {
    ar: {
        // App
        appSubtitle: 'إدارة ضريبة القيمة المضافة',

        // Navigation
        navCapture: 'التقاط',
        navTransactions: 'المعاملات',
        navPortal: 'الإقرار',

        // Capture Screen
        btnCapture: 'التقاط الفاتورة',
        btnCapturePhoto: 'التقاط الصورة',
        btnUpload: 'رفع صورة',
        ocrExtracting: 'جاري استخراج البيانات...',
        ocrWait: 'قد يستغرق هذا بضع ثوانٍ',

        // Review Screen
        reviewTitle: 'مراجعة البيانات المستخرجة',
        reviewNote: 'يرجى التحقق من صحة البيانات وتعديلها إذا لزم الأمر',
        labelSupplier: 'اسم المورد',
        placeholderSupplier: 'اسم الشركة أو المحل',
        labelTin: 'الرقم الضريبي (15 رقم)',
        labelNet: 'المبلغ قبل الضريبة',
        labelVat: 'ضريبة القيمة المضافة',
        labelTotal: 'المبلغ الإجمالي',
        labelDate: 'تاريخ الفاتورة',
        labelCategory: 'تصنيف الضريبة',
        catStandard: 'مشتريات خاضعة للنسبة الأساسية (15%)',
        catZero: 'مشتريات صفرية',
        catReverse: 'مشتريات خاضعة للاحتساب العكسي',
        catNonRecoverable: 'غير قابل للاسترداد',
        btnSave: 'حفظ المعاملة',
        btnCancel: 'إلغاء',

        // Transactions Screen
        transactionsTitle: 'المعاملات المسجلة',
        labelPeriod: 'الفترة الضريبية:',
        emptyTitle: 'لا توجد معاملات مسجلة',
        emptyNote: 'ابدأ بالتقاط فاتورة جديدة',
        sumPurchases: 'إجمالي المشتريات',
        sumVat: 'إجمالي الضريبة',

        // Portal Screen
        portalTitle: 'ملخص إقرار ضريبة القيمة المضافة',
        confidenceLabel: 'مستوى الثقة',
        sectionInputVat: 'المشتريات (ضريبة المدخلات)',
        field7Name: 'المشتريات الخاضعة للنسبة الأساسية',
        field9Name: 'الاحتساب العكسي',
        field10Name: 'المشتريات الصفرية',
        labelAmount: 'المبلغ',
        labelTax: 'الضريبة',
        btnShowReceipts: 'عرض الفواتير',
        totalInputVat: 'إجمالي ضريبة المدخلات القابلة للخصم',
        nextStep: 'الخطوة التالية:',
        nextStepDesc: 'انقل هذه الأرقام إلى بوابة هيئة الزكاة والضريبة والجمارك الرسمية',
        openZatca: 'فتح بوابة هيئة الزكاة ↗',

        // Modal
        modalTotal: 'المجموع:',
        modalTitleField7: 'الفواتير الداعمة: المشتريات الخاضعة للنسبة الأساسية',
        modalTitleField9: 'الفواتير الداعمة: الاحتساب العكسي',
        modalTitleField10: 'الفواتير الداعمة: المشتريات الصفرية',
        noReceiptsInCategory: 'لا توجد فواتير في هذا التصنيف',

        // Validation & Flags
        tinRequired: '⚠️ الرقم الضريبي مطلوب لاسترداد الضريبة',
        tinInvalid: '⚠️ الرقم الضريبي يجب أن يكون 15 رقم ويبدأ بـ 3',
        tinValid: '✓ رقم ضريبي صالح',
        flagNoTin: 'الرقم الضريبي غير موجود - لا يمكن استرداد الضريبة من هذه الفاتورة',
        flagPersonal: 'قد تكون هذه فاتورة شخصية - تأكد أنها متعلقة بالنشاط التجاري',
        flagLowConfidence: 'دقة الاستخراج منخفضة - يرجى التحقق من جميع البيانات يدوياً',
        notAvailable: 'غير متوفر',

        // Toast Messages
        toastSaved: 'تم حفظ المعاملة بنجاح',
        toastSaveError: 'خطأ في حفظ البيانات',
        toastCameraError: 'لا يمكن الوصول إلى الكاميرا. يرجى استخدام زر رفع صورة',
        toastOcrError: 'خطأ في معالجة الصورة. يرجى المحاولة مرة أخرى',

        // Periods
        quarter1: 'الربع الأول',
        quarter2: 'الربع الثاني',
        quarter3: 'الربع الثالث',
        quarter4: 'الربع الرابع',

        // Misc
        unknownSupplier: 'مورد غير معروف',
        vatLabel: 'ضريبة:',
        nonRecoverable: 'غير قابل للاسترداد'
    },

    en: {
        // App
        appSubtitle: 'VAT Management',

        // Navigation
        navCapture: 'Capture',
        navTransactions: 'Transactions',
        navPortal: 'Return',

        // Capture Screen
        btnCapture: 'Capture Receipt',
        btnCapturePhoto: 'Take Photo',
        btnUpload: 'Upload Image',
        ocrExtracting: 'Extracting data...',
        ocrWait: 'This may take a few seconds',

        // Review Screen
        reviewTitle: 'Review Extracted Data',
        reviewNote: 'Please verify the data and correct if necessary',
        labelSupplier: 'Supplier Name',
        placeholderSupplier: 'Company or store name',
        labelTin: 'Tax Number (15 digits)',
        labelNet: 'Amount Before Tax',
        labelVat: 'VAT Amount',
        labelTotal: 'Total Amount',
        labelDate: 'Invoice Date',
        labelCategory: 'Tax Classification',
        catStandard: 'Standard Rated Purchases (15%)',
        catZero: 'Zero-Rated Purchases',
        catReverse: 'Reverse Charge Purchases',
        catNonRecoverable: 'Non-Recoverable',
        btnSave: 'Save Transaction',
        btnCancel: 'Cancel',

        // Transactions Screen
        transactionsTitle: 'Recorded Transactions',
        labelPeriod: 'Tax Period:',
        emptyTitle: 'No transactions recorded',
        emptyNote: 'Start by capturing a new receipt',
        sumPurchases: 'Total Purchases',
        sumVat: 'Total VAT',

        // Portal Screen
        portalTitle: 'VAT Return Summary',
        confidenceLabel: 'Confidence Level',
        sectionInputVat: 'Purchases (Input VAT)',
        field7Name: 'Standard Rated Purchases',
        field9Name: 'Reverse Charge',
        field10Name: 'Zero-Rated Purchases',
        labelAmount: 'Amount',
        labelTax: 'Tax',
        btnShowReceipts: 'Show Receipts',
        totalInputVat: 'Total Deductible Input VAT',
        nextStep: 'Next Step:',
        nextStepDesc: 'Transfer these numbers to the official ZATCA portal',
        openZatca: 'Open ZATCA Portal ↗',

        // Modal
        modalTotal: 'Total:',
        modalTitleField7: 'Supporting Receipts: Standard Rated Purchases',
        modalTitleField9: 'Supporting Receipts: Reverse Charge',
        modalTitleField10: 'Supporting Receipts: Zero-Rated Purchases',
        noReceiptsInCategory: 'No receipts in this category',

        // Validation & Flags
        tinRequired: '⚠️ Tax number required for VAT recovery',
        tinInvalid: '⚠️ Tax number must be 15 digits starting with 3',
        tinValid: '✓ Valid tax number',
        flagNoTin: 'Tax number not found - VAT cannot be recovered from this invoice',
        flagPersonal: 'This may be a personal expense - ensure it is business-related',
        flagLowConfidence: 'Low extraction accuracy - please verify all data manually',
        notAvailable: 'Not available',

        // Toast Messages
        toastSaved: 'Transaction saved successfully',
        toastSaveError: 'Error saving data',
        toastCameraError: 'Cannot access camera. Please use upload button',
        toastOcrError: 'Error processing image. Please try again',

        // Periods
        quarter1: 'Q1',
        quarter2: 'Q2',
        quarter3: 'Q3',
        quarter4: 'Q4',

        // Misc
        unknownSupplier: 'Unknown Supplier',
        vatLabel: 'VAT:',
        nonRecoverable: 'Non-recoverable'
    }
};

// =============================================================================
// App State & Storage
// =============================================================================

const STORAGE_KEY = 'confidence_transactions';
const LANG_KEY = 'confidence_language';

const state = {
    transactions: [],
    currentImage: null,
    currentOcrResult: null,
    selectedPeriod: getCurrentQuarter(),
    language: 'ar'
};

// Initialize app
document.addEventListener('DOMContentLoaded', init);

function init() {
    loadLanguage();
    loadTransactions();
    setupLanguageToggle();
    setupNavigation();
    setupCaptureScreen();
    setupReviewScreen();
    setupTransactionsScreen();
    setupPortalScreen();
    setupModal();
    updateAllViews();
}

// =============================================================================
// Language / i18n Functions
// =============================================================================

function loadLanguage() {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved && (saved === 'ar' || saved === 'en')) {
        state.language = saved;
    }
    applyLanguage();
}

function setupLanguageToggle() {
    const btn = document.getElementById('lang-toggle');
    btn.addEventListener('click', toggleLanguage);
    updateLanguageButton();
}

function toggleLanguage() {
    state.language = state.language === 'ar' ? 'en' : 'ar';
    localStorage.setItem(LANG_KEY, state.language);
    applyLanguage();
    updateLanguageButton();
    updateAllViews();
}

function applyLanguage() {
    const lang = state.language;
    const html = document.documentElement;

    // Update HTML attributes
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

    // Update all elements with data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    // Update placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.dataset.i18nPlaceholder;
        if (translations[lang][key]) {
            el.placeholder = translations[lang][key];
        }
    });

    // Update select options
    document.querySelectorAll('select option[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });
}

function updateLanguageButton() {
    const btn = document.getElementById('lang-toggle');
    if (state.language === 'ar') {
        btn.innerHTML = '<span class="lang-flag">🇬🇧</span><span class="lang-code">EN</span>';
        btn.title = 'Switch to English';
    } else {
        btn.innerHTML = '<span class="lang-flag">🇸🇦</span><span class="lang-code">AR</span>';
        btn.title = 'التبديل إلى العربية';
    }
}

function t(key) {
    return translations[state.language][key] || key;
}

// =============================================================================
// Storage Functions
// =============================================================================

function loadTransactions() {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        state.transactions = data ? JSON.parse(data) : [];
    } catch (e) {
        console.error('Error loading transactions:', e);
        state.transactions = [];
    }
}

function saveTransactions() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state.transactions));
    } catch (e) {
        console.error('Error saving transactions:', e);
        showToast(t('toastSaveError'), 'error');
    }
}

function addTransaction(transaction) {
    transaction.id = generateId();
    transaction.createdAt = new Date().toISOString();
    state.transactions.push(transaction);
    saveTransactions();
    updateAllViews();
    return transaction;
}

// =============================================================================
// Navigation
// =============================================================================

function setupNavigation() {
    const navBtns = document.querySelectorAll('.nav-btn');
    navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const screenId = btn.dataset.screen;
            navigateTo(screenId);
        });
    });
}

function navigateTo(screenId) {
    // Update nav buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.screen === screenId);
    });

    // Update screens
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(`screen-${screenId}`).classList.add('active');

    // Update data on navigation
    if (screenId === 'transactions') {
        renderTransactionsList();
    } else if (screenId === 'portal') {
        updatePortalView();
    }
}

// =============================================================================
// Capture Screen
// =============================================================================

let cameraStream = null;

function setupCaptureScreen() {
    const btnCapture = document.getElementById('btn-capture');
    const btnUpload = document.getElementById('btn-upload');
    const fileInput = document.getElementById('file-input');

    btnCapture.addEventListener('click', handleCaptureClick);
    btnUpload.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', handleFileSelect);
}

async function handleCaptureClick() {
    const video = document.getElementById('camera-feed');
    const capturedImg = document.getElementById('captured-image');

    // If camera not started, start it
    if (!cameraStream) {
        try {
            cameraStream = await navigator.mediaDevices.getUserMedia({
                video: {
                    facingMode: 'environment',
                    width: { ideal: 1920 },
                    height: { ideal: 1080 }
                }
            });
            video.srcObject = cameraStream;
            video.style.display = 'block';
            capturedImg.style.display = 'none';
            document.getElementById('btn-capture').querySelector('[data-i18n]').textContent = t('btnCapturePhoto');
        } catch (e) {
            console.error('Camera error:', e);
            showToast(t('toastCameraError'), 'error');
            document.getElementById('file-input').click();
        }
    } else {
        // Capture the frame
        const canvas = document.getElementById('capture-canvas');
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(video, 0, 0);

        // Stop camera
        cameraStream.getTracks().forEach(track => track.stop());
        cameraStream = null;
        video.style.display = 'none';

        // Show captured image
        const imageData = canvas.toDataURL('image/jpeg', 0.8);
        capturedImg.src = imageData;
        capturedImg.style.display = 'block';

        // Process with OCR
        state.currentImage = imageData;
        processReceiptOCR(imageData);
    }
}

function handleFileSelect(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (event) {
        const imageData = event.target.result;
        const capturedImg = document.getElementById('captured-image');
        const video = document.getElementById('camera-feed');

        video.style.display = 'none';
        capturedImg.src = imageData;
        capturedImg.style.display = 'block';

        state.currentImage = imageData;
        processReceiptOCR(imageData);
    };
    reader.readAsDataURL(file);

    e.target.value = '';
}

// =============================================================================
// OCR Processing
// =============================================================================

async function processReceiptOCR(imageData) {
    const loadingEl = document.getElementById('ocr-loading');
    loadingEl.classList.remove('hidden');

    try {
        let extractedData;

        // Check if using Gemini (via backend API)
        if (typeof CONFIG !== 'undefined' && CONFIG.OCR_PROVIDER === 'gemini') {
            // Use backend API (which calls Gemini)
            loadingEl.querySelector('[data-i18n="ocrExtracting"]').textContent =
                state.language === 'ar' ? 'جاري تحليل الفاتورة بالذكاء الاصطناعي...' : 'Analyzing receipt with AI...';

            extractedData = await processWithBackend(imageData);
        } else {
            // Fallback to Tesseract.js
            console.log('Using Tesseract.js for OCR');
            extractedData = await processWithTesseract(imageData, loadingEl);
        }

        state.currentOcrResult = extractedData;
        loadingEl.classList.add('hidden');
        showReviewScreen(extractedData);

    } catch (error) {
        console.error('OCR Error:', error);
        loadingEl.classList.add('hidden');
        showToast(t('toastOcrError'), 'error');
    }
}

// Backend API Processing (keeps API key secure on server)
async function processWithBackend(imageData) {
    const apiUrl = CONFIG.API_ENDPOINT || '/api/ocr';

    const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageData })
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `Server error: ${response.status}`);
    }

    const parsed = await response.json();
    console.log('Backend response:', parsed);

    // Convert to our format with high confidence scores
    return {
        supplierName: parsed.supplierName || '',
        supplierTin: parsed.supplierTin || '',
        netAmount: parsed.netAmount || 0,
        vatAmount: parsed.vatAmount || 0,
        totalAmount: parsed.totalAmount || 0,
        date: parsed.date || new Date().toISOString().split('T')[0],
        confidence: {
            supplier: parsed.supplierName ? 0.95 : 0,
            tin: parsed.supplierTin ? 0.95 : 0,
            net: parsed.netAmount ? 0.95 : 0,
            vat: parsed.vatAmount ? 0.95 : 0,
            total: parsed.totalAmount ? 0.95 : 0,
            date: parsed.date ? 0.95 : 0
        }
    };
}

// Tesseract.js Fallback Processing
async function processWithTesseract(imageData, loadingEl) {
    const result = await Tesseract.recognize(
        imageData,
        'ara+eng',
        {
            logger: m => {
                if (m.status === 'recognizing text') {
                    const percent = Math.round(m.progress * 100);
                    loadingEl.querySelector('[data-i18n="ocrExtracting"]').textContent =
                        `${t('ocrExtracting')} ${percent}%`;
                }
            }
        }
    );

    return parseReceiptText(result.data.text);
}

function parseReceiptText(text) {
    const result = {
        supplierName: '',
        supplierTin: '',
        netAmount: 0,
        vatAmount: 0,
        totalAmount: 0,
        date: new Date().toISOString().split('T')[0],
        confidence: {}
    };

    const lines = text.split('\n').filter(l => l.trim());

    // Try to find TIN (15 digits starting with 3)
    const tinMatch = text.match(/3\d{14}/);
    if (tinMatch) {
        result.supplierTin = tinMatch[0];
        result.confidence.tin = 0.9;
    } else {
        result.confidence.tin = 0;
    }

    // Try to find VAT amount
    const vatPatterns = [
        /(?:vat|ضريبة|الضريبة)[:\s]*(\d+[.,]\d{2})/i,
        /(?:15%)[:\s]*(\d+[.,]\d{2})/i,
        /(\d+[.,]\d{2})[:\s]*(?:vat|ضريبة)/i
    ];

    for (const pattern of vatPatterns) {
        const match = text.match(pattern);
        if (match) {
            result.vatAmount = parseFloat(match[1].replace(',', '.'));
            result.confidence.vat = 0.7;
            break;
        }
    }

    // Try to find total amount
    const totalPatterns = [
        /(?:total|المجموع|الإجمالي|إجمالي)[:\s]*(\d+[.,]\d{2})/i,
        /(\d+[.,]\d{2})[:\s]*(?:sar|ريال|ر\.س)/i
    ];

    for (const pattern of totalPatterns) {
        const match = text.match(pattern);
        if (match) {
            result.totalAmount = parseFloat(match[1].replace(',', '.'));
            result.confidence.total = 0.7;
            break;
        }
    }

    // Calculate net if we have total and VAT
    if (result.totalAmount && result.vatAmount) {
        result.netAmount = result.totalAmount - result.vatAmount;
        result.confidence.net = 0.8;
    } else if (result.totalAmount) {
        result.netAmount = result.totalAmount / 1.15;
        result.vatAmount = result.totalAmount - result.netAmount;
        result.confidence.net = 0.5;
        result.confidence.vat = 0.5;
    }

    // Try to find supplier name
    if (lines.length > 0) {
        for (const line of lines.slice(0, 5)) {
            const cleaned = line.trim();
            if (cleaned.length > 2 && !/^\d+$/.test(cleaned)) {
                result.supplierName = cleaned.substring(0, 50);
                result.confidence.supplier = 0.6;
                break;
            }
        }
    }

    // Try to find date
    const datePatterns = [
        /(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})/,
        /(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})/
    ];

    for (const pattern of datePatterns) {
        const match = text.match(pattern);
        if (match) {
            try {
                const parts = match.slice(1).map(p => parseInt(p));
                let date;
                if (parts[0] > 31) {
                    date = new Date(parts[0], parts[1] - 1, parts[2]);
                } else {
                    const year = parts[2] > 100 ? parts[2] : 2000 + parts[2];
                    date = new Date(year, parts[1] - 1, parts[0]);
                }
                if (!isNaN(date.getTime())) {
                    result.date = date.toISOString().split('T')[0];
                    result.confidence.date = 0.7;
                    break;
                }
            } catch (e) { }
        }
    }

    return result;
}

// =============================================================================
// Review Screen
// =============================================================================

function setupReviewScreen() {
    const btnSave = document.getElementById('btn-save-transaction');
    const btnCancel = document.getElementById('btn-cancel-review');
    const tinInput = document.getElementById('supplier-tin');

    btnSave.addEventListener('click', saveReviewedTransaction);
    btnCancel.addEventListener('click', () => navigateTo('capture'));
    tinInput.addEventListener('input', validateTinField);
}

function showReviewScreen(data) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById('screen-review').classList.add('active');

    document.getElementById('review-receipt-img').src = state.currentImage;

    document.getElementById('supplier-name').value = data.supplierName || '';
    document.getElementById('supplier-tin').value = data.supplierTin || '';
    document.getElementById('net-amount').value = data.netAmount ? data.netAmount.toFixed(2) : '';
    document.getElementById('vat-amount').value = data.vatAmount ? data.vatAmount.toFixed(2) : '';
    document.getElementById('total-amount').value = data.totalAmount ? data.totalAmount.toFixed(2) : '';
    document.getElementById('transaction-date').value = data.date || '';
    document.getElementById('zatca-field').value = '7';

    updateConfidenceBadge('conf-supplier', data.confidence.supplier);
    updateConfidenceBadge('conf-tin', data.confidence.tin);

    validateTinField();
    showReviewFlags(data);
}

function updateConfidenceBadge(elementId, confidence) {
    const el = document.getElementById(elementId);
    if (!el) return;

    if (!confidence) {
        el.textContent = t('notAvailable');
        el.className = 'confidence-badge low';
    } else if (confidence < 0.7) {
        el.textContent = `${Math.round(confidence * 100)}%`;
        el.className = 'confidence-badge low';
    } else {
        el.textContent = `${Math.round(confidence * 100)}%`;
        el.className = 'confidence-badge';
    }
}

function validateTinField() {
    const input = document.getElementById('supplier-tin');
    const msg = document.getElementById('tin-validation');
    const value = input.value.trim();

    if (!value) {
        msg.textContent = t('tinRequired');
        msg.className = 'validation-msg error';
        return false;
    }

    if (!/^3\d{13}[03]$/.test(value)) {
        msg.textContent = t('tinInvalid');
        msg.className = 'validation-msg error';
        return false;
    }

    msg.textContent = t('tinValid');
    msg.className = 'validation-msg success';
    return true;
}

function showReviewFlags(data) {
    const flagsContainer = document.getElementById('review-flags');
    flagsContainer.innerHTML = '';

    const flags = [];

    if (!data.supplierTin) {
        flags.push({ type: 'warning', icon: '⚠️', text: t('flagNoTin') });
    }

    const personalKeywords = [
        'سوبرماركت', 'بقالة', 'مطعم', 'كافيه', 'مقهى', 'صيدلية',
        'supermarket', 'grocery', 'restaurant', 'cafe', 'pharmacy'
    ];
    const textLower = (data.supplierName || '').toLowerCase();
    for (const keyword of personalKeywords) {
        if (textLower.includes(keyword.toLowerCase())) {
            flags.push({ type: 'warning', icon: '🏠', text: t('flagPersonal') });
            break;
        }
    }

    const avgConfidence = Object.values(data.confidence).reduce((a, b) => a + b, 0) /
        Math.max(1, Object.values(data.confidence).length);
    if (avgConfidence < 0.5) {
        flags.push({ type: 'info', icon: '📝', text: t('flagLowConfidence') });
    }

    flags.forEach(flag => {
        const div = document.createElement('div');
        div.className = `flag-item ${flag.type === 'error' ? 'error' : ''}`;
        div.innerHTML = `<span class="flag-icon">${flag.icon}</span><span>${flag.text}</span>`;
        flagsContainer.appendChild(div);
    });
}

function saveReviewedTransaction() {
    const tinValid = validateTinField();
    const zatcaField = document.getElementById('zatca-field').value;

    const transaction = {
        supplierName: document.getElementById('supplier-name').value.trim() || t('unknownSupplier'),
        supplierTin: document.getElementById('supplier-tin').value.trim(),
        netAmount: parseFloat(document.getElementById('net-amount').value) || 0,
        vatAmount: parseFloat(document.getElementById('vat-amount').value) || 0,
        totalAmount: parseFloat(document.getElementById('total-amount').value) || 0,
        date: document.getElementById('transaction-date').value,
        zatcaField: parseInt(zatcaField),
        isRecoverable: tinValid && zatcaField !== '0',
        image: state.currentImage,
        period: getQuarterFromDate(document.getElementById('transaction-date').value)
    };

    addTransaction(transaction);
    showToast(t('toastSaved'), 'success');

    resetCaptureScreen();
    navigateTo('transactions');
}

function resetCaptureScreen() {
    state.currentImage = null;
    state.currentOcrResult = null;
    document.getElementById('captured-image').style.display = 'none';
    document.getElementById('camera-feed').style.display = 'none';
    if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
        cameraStream = null;
    }
    document.getElementById('btn-capture').querySelector('[data-i18n]').textContent = t('btnCapture');
}

// =============================================================================
// Transactions Screen
// =============================================================================

function setupTransactionsScreen() {
    const periodSelect = document.getElementById('period-select');
    populatePeriodSelect(periodSelect);
    periodSelect.addEventListener('change', (e) => {
        state.selectedPeriod = e.target.value;
        renderTransactionsList();
    });
}

function populatePeriodSelect(select) {
    const periods = getRecentPeriods(4);
    select.innerHTML = periods.map(p =>
        `<option value="${p.value}" ${p.value === state.selectedPeriod ? 'selected' : ''}>${p.label}</option>`
    ).join('');
}

function renderTransactionsList() {
    const container = document.getElementById('transactions-list');
    const filtered = state.transactions.filter(t => t.period === state.selectedPeriod);

    if (filtered.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <span class="empty-icon">📭</span>
                <p>${t('emptyTitle')}</p>
                <p class="empty-note">${t('emptyNote')}</p>
            </div>
        `;
    } else {
        container.innerHTML = filtered.map(tx => `
            <div class="transaction-card" data-id="${tx.id}">
                <div class="transaction-thumb">
                    <img src="${tx.image}" alt="Receipt">
                </div>
                <div class="transaction-info">
                    <div class="transaction-supplier">${tx.supplierName}</div>
                    <div class="transaction-date">${formatDate(tx.date)}</div>
                </div>
                <div class="transaction-amount">
                    <div class="transaction-total">${formatCurrency(tx.totalAmount)}</div>
                    <div class="transaction-vat">${t('vatLabel')} ${formatCurrency(tx.vatAmount)}</div>
                </div>
                ${!tx.isRecoverable ? `<span class="transaction-flag" title="${t('nonRecoverable')}">⚠️</span>` : ''}
            </div>
        `).join('');
    }

    updateTransactionsSummary(filtered);
}

function updateTransactionsSummary(transactions) {
    const recoverableTransactions = transactions.filter(t => t.isRecoverable);
    const totalNet = recoverableTransactions.reduce((sum, t) => sum + t.netAmount, 0);
    const totalVat = recoverableTransactions.reduce((sum, t) => sum + t.vatAmount, 0);

    document.getElementById('sum-net').textContent = formatCurrency(totalNet);
    document.getElementById('sum-vat').textContent = formatCurrency(totalVat);
}

// =============================================================================
// Portal Mirror Screen
// =============================================================================

function setupPortalScreen() {
    const proofBtns = document.querySelectorAll('.field-proof-btn');
    proofBtns.forEach(btn => {
        btn.addEventListener('click', () => showAuditTrail(btn.dataset.field));
    });
}

function updatePortalView() {
    const filtered = state.transactions.filter(tx => tx.period === state.selectedPeriod && tx.isRecoverable);

    document.getElementById('portal-period').textContent = formatPeriod(state.selectedPeriod);

    const byField = { 7: [], 9: [], 10: [] };
    filtered.forEach(tx => {
        if (byField[tx.zatcaField]) {
            byField[tx.zatcaField].push(tx);
        }
    });

    [7, 9, 10].forEach(fieldId => {
        const transactions = byField[fieldId] || [];
        const netTotal = transactions.reduce((sum, tx) => sum + tx.netAmount, 0);
        const vatTotal = transactions.reduce((sum, tx) => sum + tx.vatAmount, 0);

        document.getElementById(`field-${fieldId}-net`).textContent = formatNumber(netTotal);
        if (document.getElementById(`field-${fieldId}-vat`)) {
            document.getElementById(`field-${fieldId}-vat`).textContent = formatNumber(vatTotal);
        }
        document.getElementById(`field-${fieldId}-count`).textContent = transactions.length;
    });

    const totalInputVat = filtered.reduce((sum, tx) => sum + tx.vatAmount, 0);
    document.getElementById('total-input-vat').textContent = formatCurrency(totalInputVat);

    updateConfidenceScore(filtered);
}

function updateConfidenceScore(transactions) {
    let score = 0;

    if (transactions.length === 0) {
        score = 0;
    } else {
        let validTin = 0;
        let hasAmount = 0;

        transactions.forEach(tx => {
            if (tx.supplierTin && /^3\d{13}[03]$/.test(tx.supplierTin)) validTin++;
            if (tx.totalAmount > 0) hasAmount++;
        });

        score = ((validTin / transactions.length) * 0.5 + (hasAmount / transactions.length) * 0.5) * 100;
    }

    document.getElementById('confidence-fill').style.width = `${score}%`;
    document.getElementById('confidence-value').textContent = `${Math.round(score)}%`;
}

// =============================================================================
// Audit Trail Modal
// =============================================================================

function setupModal() {
    document.getElementById('modal-close').addEventListener('click', closeModal);
    document.querySelector('.modal-overlay').addEventListener('click', closeModal);
}

function showAuditTrail(fieldId) {
    const filtered = state.transactions.filter(
        tx => tx.period === state.selectedPeriod &&
            tx.isRecoverable &&
            tx.zatcaField === parseInt(fieldId)
    );

    const modalTitleKey = `modalTitleField${fieldId}`;
    document.getElementById('modal-title').textContent = t(modalTitleKey);

    const listContainer = document.getElementById('audit-trail-list');

    if (filtered.length === 0) {
        listContainer.innerHTML = `<p class="empty-state">${t('noReceiptsInCategory')}</p>`;
    } else {
        listContainer.innerHTML = filtered.map(tx => `
            <div class="audit-item">
                <div class="audit-thumb">
                    <img src="${tx.image}" alt="Receipt">
                </div>
                <div class="audit-info">
                    <div class="audit-supplier">${tx.supplierName}</div>
                    <div class="audit-date">${formatDate(tx.date)}</div>
                </div>
                <div class="audit-amount">
                    ${formatCurrency(tx.vatAmount)}
                </div>
            </div>
        `).join('');
    }

    const totalVat = filtered.reduce((sum, tx) => sum + tx.vatAmount, 0);
    document.getElementById('modal-total-value').textContent = formatCurrency(totalVat);

    document.getElementById('audit-modal').classList.remove('hidden');
}

function closeModal() {
    document.getElementById('audit-modal').classList.add('hidden');
}

// =============================================================================
// Utility Functions
// =============================================================================

function generateId() {
    return 'tx_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

function getCurrentQuarter() {
    const now = new Date();
    const quarter = Math.ceil((now.getMonth() + 1) / 3);
    return `${now.getFullYear()}-Q${quarter}`;
}

function getQuarterFromDate(dateString) {
    if (!dateString) return getCurrentQuarter();
    const date = new Date(dateString);
    const quarter = Math.ceil((date.getMonth() + 1) / 3);
    return `${date.getFullYear()}-Q${quarter}`;
}

function getRecentPeriods(count) {
    const periods = [];
    const now = new Date();
    let year = now.getFullYear();
    let quarter = Math.ceil((now.getMonth() + 1) / 3);

    for (let i = 0; i < count; i++) {
        periods.push({
            value: `${year}-Q${quarter}`,
            label: formatPeriodLabel(quarter, year)
        });

        quarter--;
        if (quarter === 0) {
            quarter = 4;
            year--;
        }
    }

    return periods;
}

function formatPeriodLabel(quarter, year) {
    if (state.language === 'ar') {
        const arabicQuarters = ['الأول', 'الثاني', 'الثالث', 'الرابع'];
        return `الربع ${arabicQuarters[quarter - 1]} ${year}`;
    } else {
        return `Q${quarter} ${year}`;
    }
}

function formatPeriod(period) {
    const [year, q] = period.split('-Q');
    return formatPeriodLabel(parseInt(q), year);
}

function formatDate(dateString) {
    if (!dateString) return '';
    const date = new Date(dateString);
    const locale = state.language === 'ar' ? 'ar-SA' : 'en-US';
    return date.toLocaleDateString(locale, { year: 'numeric', month: 'short', day: 'numeric' });
}

function formatCurrency(amount) {
    const locale = state.language === 'ar' ? 'ar-SA' : 'en-US';
    return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: 'SAR',
        minimumFractionDigits: 2
    }).format(amount);
}

function formatNumber(amount) {
    const locale = state.language === 'ar' ? 'ar-SA' : 'en-US';
    return new Intl.NumberFormat(locale, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(amount);
}

function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function updateAllViews() {
    populatePeriodSelect(document.getElementById('period-select'));
    renderTransactionsList();
    updatePortalView();
}
