/**
 * Coursaty Configuration - إعدادات التطبيق
 * غيّر هذه القيم حسب بيئة التطوير والإنتاج
 */

/**
 * Coursaty Configuration - إعدادات التطبيق
 * غيّر هذه القيم حسب بيئة التطوير والإنتاج
 */

const CoursatyConfig = {
  // ────────────────────────────────────────────────────
  // API Configuration
  // ────────────────────────────────────────────────────
  
  // عنوان الخادم الرئيسي
  API_BASE_URL: (() => {
    // التطوير المحلي
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
      return 'http://127.0.0.1:8000';
    }
    // الإنتاج (Hugging Face أو غيره)
    return 'https://2mahmoud2m-mahmoud.hf.space';
  })(),
  // الحد الأدنى لطول كلمة المرور
  MIN_PASSWORD_LENGTH: 8,
  
  // المتطلبات الدنيا لكلمة المرور
  PASSWORD_REQUIREMENTS: {
    minLength: 8,
    uppercase: true,
    lowercase: true,
    numbers: true,
    specialChars: false, // اجعلها true إذا أردت الأحرف الخاصة
  },
  
  // ────────────────────────────────────────────────────
  // UI Configuration
  // ────────────────────────────────────────────────────
  
  // مدة عرض الإشعارات (بالميلي ثانية)
  NOTIFICATION_DURATION: {
    success: 4000,
    error: 5000,
    warning: 4000,
    info: 4000,
  },
  
  // ────────────────────────────────────────────────────
  // Rate Limiting
  // ────────────────────────────────────────────────────
  
  // حد المحاولات لتسجيل الدخول
  LOGIN_MAX_ATTEMPTS: 5,
  
  // النافذة الزمنية للمحاولات (بالثواني)
  RATE_LIMIT_WINDOW: 60,
  
  // ────────────────────────────────────────────────────
  // Storage Keys
  // ────────────────────────────────────────────────────
  
  STORAGE_KEYS: {
    ACCESS_TOKEN: 'access_token',
    REFRESH_TOKEN: 'refresh_token',
    USER: 'user',
    PREFERENCES: 'coursaty_preferences',
    THEME: 'coursaty_theme',
    LANGUAGE: 'coursaty_language',
    CART: 'coursaty_cart',
  },
  
  // ────────────────────────────────────────────────────
  // Pagination
  // ────────────────────────────────────────────────────
  
  // عدد العناصر في الصفحة الواحدة
  DEFAULT_PAGE_SIZE: 10,
  
  // الحد الأقصى لعدد العناصر
  MAX_PAGE_SIZE: 100,
  
  // ────────────────────────────────────────────────────
  // File Upload Configuration
  // ────────────────────────────────────────────────────
  
  // أنواع الملفات المسموحة
  ALLOWED_FILE_TYPES: {
    image: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
    video: ['video/mp4', 'video/mpeg', 'video/webm', 'video/quicktime'],
    document: ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
  },
  
  // الحد الأقصى لحجم الملف (بالميجابايت)
  MAX_FILE_SIZE_MB: {
    image: 10,
    video: 500,
    document: 50,
  },
  
  // ────────────────────────────────────────────────────
  // Categories
  // ────────────────────────────────────────────────────
  
  // فئات الكورسات
  COURSE_CATEGORIES: [
    { key: 'programming', label: 'البرمجة' },
    { key: 'design', label: 'التصميم' },
    { key: 'business', label: 'الأعمال' },
    { key: 'languages', label: 'اللغات' },
    { key: 'marketing', label: 'التسويق' },
    { key: 'personal_dev', label: 'التطوير الشخصي' },
  ],
  
  // ────────────────────────────────────────────────────
  // Payment Configuration
  // ────────────────────────────────────────────────────
  
  // مفتاح Stripe العام (للعملاء)
  STRIPE_PUBLIC_KEY: 'pk_test_...',
  
  // العملات المدعومة
  SUPPORTED_CURRENCIES: ['SAR', 'USD', 'EUR'],
  
  // العملة الافتراضية
  DEFAULT_CURRENCY: 'SAR',
  
  // ────────────────────────────────────────────────────
  // Social Media
  // ────────────────────────────────────────────────────
  
  // روابط الوسائط الاجتماعية
  SOCIAL_MEDIA: {
    facebook: 'https://facebook.com/coursaty',
    instagram: 'https://instagram.com/coursaty',
    twitter: 'https://twitter.com/coursaty',
    whatsapp: 'https://wa.me/966XXXXXXXXX',
    youtube: 'https://youtube.com/coursaty',
  },
  
  // ────────────────────────────────────────────────────
  // Email Configuration
  // ────────────────────────────────────────────────────
  
  // البريد الإلكتروني الرئيسي
  SUPPORT_EMAIL: 'support@coursaty.com',
  
  // ────────────────────────────────────────────────────
  // Features Flags
  // ────────────────────────────────────────────────────
  
  // الميزات المفعلة
  FEATURES: {
    payments: true,
    forum: true,
    live_classes: false,
    certificates: false,
    social_sharing: true,
    two_factor_auth: false,
  },
  
  // ────────────────────────────────────────────────────
  // Debug Configuration
  // ────────────────────────────────────────────────────
  
  // تفعيل وضع التصحيح
  DEBUG: window.location.hostname === 'localhost',
  
  // تسجيل الطلبات والاستجابات
  LOG_REQUESTS: true,
  
  // ────────────────────────────────────────────────────
  // Theme Configuration
  // ────────────────────────────────────────────────────
  
  // الألوان الرئيسية
  COLORS: {
    primary: '#3b82f6',
    secondary: '#10b981',
    danger: '#ef4444',
    warning: '#f59e0b',
    success: '#10b981',
    info: '#3b82f6',
    light: '#f3f4f6',
    dark: '#1f2937',
  },
  
  // ────────────────────────────────────────────────────
  // Validation Rules
  // ────────────────────────────────────────────────────
  
  VALIDATION: {
    // أنماط التحقق
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    phone: /^[0-9+\-\s()]{7,}$/,
    url: /^(https?:\/\/)?(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)$/,
    username: /^[a-zA-Z0-9_-]{3,30}$/,
  },
};

/**
 * دالة مساعدة للحصول على الإعدادات
 */
function getConfig(key, defaultValue = null) {
  const keys = key.split('.');
  let value = CoursatyConfig;
  
  for (const k of keys) {
    if (value && typeof value === 'object') {
      value = value[k];
    } else {
      return defaultValue;
    }
  }
  
  return value !== undefined ? value : defaultValue;
}

/**
 * دالة مساعدة لتعيين الإعدادات
 */
function setConfig(key, value) {
  const keys = key.split('.');
  let obj = CoursatyConfig;
  
  for (let i = 0; i < keys.length - 1; i++) {
    const k = keys[i];
    if (!(k in obj)) {
      obj[k] = {};
    }
    obj = obj[k];
  }
  
  obj[keys[keys.length - 1]] = value;
}

/**
 * دالة مساعدة لإعادة تعيين الإعدادات إلى القيم الافتراضية
 */
function resetConfig() {
  // إعادة تحميل الصفحة لإعادة تعيين الإعدادات
  window.location.reload();
}

// تحديث API Client بالإعدادات
if (typeof coursatyAPI !== 'undefined' && getConfig('API_BASE_URL')) {
  coursatyAPI.baseURL = getConfig('API_BASE_URL');
}

// تصديري للاستخدام
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { CoursatyConfig, getConfig, setConfig, resetConfig };
}
