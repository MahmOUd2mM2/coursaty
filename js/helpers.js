/**
 * Frontend Helper Functions - دوال مساعدة للواجهة الأمامية
 * تحتوي على دوال التحقق والتعامل مع النماذج والرسائل
 */

// ─────────────────────────────────────────────────────────────
// Validation Functions - دوال التحقق من البيانات
// ─────────────────────────────────────────────────────────────

const Validation = {
  /**
   * التحقق من صيغة البريد الإلكتروني
   */
  isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  },

  /**
   * التحقق من قوة كلمة المرور
   */
  isStrongPassword(password) {
    return (
      password.length >= 8 &&
      /[A-Z]/.test(password) &&
      /[a-z]/.test(password) &&
      /[0-9]/.test(password) &&
      /[!@#$%^&*]/.test(password)
    );
  },

  /**
   * التحقق من نقاط قوة كلمة المرور
   */
  getPasswordStrength(password) {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[!@#$%^&*]/.test(password)) strength++;

    if (strength <= 2) return { level: 'ضعيفة', color: 'red' };
    if (strength <= 4) return { level: 'متوسطة', color: 'orange' };
    return { level: 'قوية', color: 'green' };
  },

  /**
   * التحقق من رقم الهاتف
   */
  isValidPhone(phone) {
    const regex = /^[0-9+\-\s()]{7,}$/;
    return regex.test(phone);
  },

  /**
   * التحقق من رابط الفيديو (YouTube)
   */
  isValidYoutubeUrl(url) {
    const regex =
      /^(https?:\/\/)?(www\.)?(youtube|youtu|youtube-nocookie)\.(com|be)\/\S+$/;
    return regex.test(url);
  },

  /**
   * التحقق من اسم المستخدم
   */
  isValidUsername(username) {
    return username.length >= 3 && username.length <= 30 && /^[a-zA-Z0-9_-]*$/.test(username);
  },

  /**
   * التحقق من الرابط (URL)
   */
  isValidUrl(url) {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  },
};

// ─────────────────────────────────────────────────────────────
// UI Notification Functions - دوال الإشعارات
// ─────────────────────────────────────────────────────────────

const UI = {
  /**
   * إظهار رسالة نجاح
   */
  showSuccess(message, duration = 4000) {
    this.showNotification(message, 'success', duration);
  },

  /**
   * إظهار رسالة خطأ
   */
  showError(message, duration = 5000) {
    this.showNotification(message, 'error', duration);
  },

  /**
   * إظهار رسالة معلومات
   */
  showInfo(message, duration = 4000) {
    this.showNotification(message, 'info', duration);
  },

  /**
   * إظهار رسالة تحذير
   */
  showWarning(message, duration = 4000) {
    this.showNotification(message, 'warning', duration);
  },

  /**
   * إظهار إشعار عام
   */
  showNotification(message, type = 'info', duration = 4000) {
    // البحث عن حاوية الإشعارات أو إنشاء واحدة جديدة
    let notificationsContainer = document.getElementById('notifications-container');
    if (!notificationsContainer) {
      notificationsContainer = document.createElement('div');
      notificationsContainer.id = 'notifications-container';
      notificationsContainer.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 9999;
        max-width: 400px;
      `;
      document.body.appendChild(notificationsContainer);
    }

    // إنشاء عنصر الرسالة
    const notification = document.createElement('div');
    const bgColor = {
      success: '#10b981',
      error: '#ef4444',
      warning: '#f59e0b',
      info: '#3b82f6',
    }[type] || '#3b82f6';

    const icon = {
      success: '✓',
      error: '✕',
      warning: '⚠',
      info: 'ℹ',
    }[type] || 'ℹ';

    notification.style.cssText = `
      background: ${bgColor};
      color: white;
      padding: 16px 20px;
      margin-bottom: 10px;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      animation: slideIn 0.3s ease;
      display: flex;
      align-items: center;
      gap: 12px;
      font-family: 'Poppins', sans-serif;
      direction: rtl;
    `;

    notification.innerHTML = `
      <span style="font-weight: bold; font-size: 20px;">${icon}</span>
      <span>${message}</span>
    `;

    notificationsContainer.appendChild(notification);

    // تحريك الرسالة للخارج وحذفها
    setTimeout(() => {
      notification.style.animation = 'slideOut 0.3s ease forwards';
      setTimeout(() => notification.remove(), 300);
    }, duration);
  },

  /**
   * إظهار تحميل (loader)
   */
  showLoader(message = 'جاري التحميل...') {
    let loader = document.getElementById('global-loader');
    if (!loader) {
      loader = document.createElement('div');
      loader.id = 'global-loader';
      loader.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.6);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        flex-direction: column;
        gap: 20px;
      `;
      document.body.appendChild(loader);
    }

    loader.innerHTML = `
      <div style="
        width: 50px;
        height: 50px;
        border: 5px solid #ffffff;
        border-top-color: #3b82f6;
        border-radius: 50%;
        animation: spin 0.8s linear infinite;
      "></div>
      <p style="color: white; font-family: 'Poppins', sans-serif; margin: 0;">${message}</p>
    `;
    loader.style.display = 'flex';
  },

  /**
   * إخفاء التحميل
   */
  hideLoader() {
    const loader = document.getElementById('global-loader');
    if (loader) {
      loader.style.display = 'none';
    }
  },

  /**
   * إظهار ديالوج تأكيد
   */
  showConfirm(message, onConfirm, onCancel) {
    const dialog = document.createElement('div');
    dialog.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 10001;
      direction: rtl;
    `;

    dialog.innerHTML = `
      <div style="
        background: white;
        padding: 30px;
        border-radius: 10px;
        max-width: 400px;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
        font-family: 'Poppins', sans-serif;
      ">
        <p style="font-size: 18px; margin-bottom: 20px; color: #333;">${message}</p>
        <div style="display: flex; gap: 10px; justify-content: flex-end;">
          <button id="confirm-cancel" style="
            padding: 10px 20px;
            border: none;
            border-radius: 5px;
            background: #e5e7eb;
            color: #333;
            cursor: pointer;
            font-weight: 600;
          ">إلغاء</button>
          <button id="confirm-ok" style="
            padding: 10px 20px;
            border: none;
            border-radius: 5px;
            background: #ef4444;
            color: white;
            cursor: pointer;
            font-weight: 600;
          ">تأكيد</button>
        </div>
      </div>
    `;

    document.body.appendChild(dialog);

    document.getElementById('confirm-ok').addEventListener('click', () => {
      dialog.remove();
      onConfirm?.();
    });

    document.getElementById('confirm-cancel').addEventListener('click', () => {
      dialog.remove();
      onCancel?.();
    });
  },
};

// ─────────────────────────────────────────────────────────────
// Form Helper Functions - دوال مساعدة للنماذج
// ─────────────────────────────────────────────────────────────

const FormHelper = {
  /**
   * الحصول على بيانات النموذج
   */
  getFormData(formElement) {
    const formData = new FormData(formElement);
    const data = {};
    for (const [key, value] of formData.entries()) {
      data[key] = value;
    }
    return data;
  },

  /**
   * تعيين بيانات في النموذج
   */
  setFormData(formElement, data) {
    Object.keys(data).forEach((key) => {
      const input = formElement.querySelector(`[name="${key}"]`);
      if (input) {
        if (input.type === 'checkbox') {
          input.checked = data[key];
        } else if (input.type === 'radio') {
          const radio = formElement.querySelector(
            `[name="${key}"][value="${data[key]}"]`
          );
          if (radio) {
            radio.checked = true;
          }
        } else {
          input.value = data[key];
        }
      }
    });
  },

  /**
   * تفريغ النموذج
   */
  clearForm(formElement) {
    formElement.reset();
  },

  /**
   * تعطيل جميع مدخلات النموذج
   */
  disableForm(formElement) {
    formElement.querySelectorAll('input, textarea, select, button').forEach((el) => {
      el.disabled = true;
    });
  },

  /**
   * تفعيل جميع مدخلات النموذج
   */
  enableForm(formElement) {
    formElement.querySelectorAll('input, textarea, select, button').forEach((el) => {
      el.disabled = false;
    });
  },

  /**
   * إظهار خطأ تحقق
   */
  showFieldError(fieldName, errorMessage) {
    const field = document.querySelector(`[name="${fieldName}"]`);
    if (field) {
      field.style.borderColor = '#ef4444';
      field.style.backgroundColor = '#fee2e2';

      let errorDiv = field.parentElement.querySelector('.field-error');
      if (!errorDiv) {
        errorDiv = document.createElement('small');
        errorDiv.className = 'field-error';
        errorDiv.style.color = '#ef4444';
        errorDiv.style.display = 'block';
        errorDiv.style.marginTop = '4px';
        field.parentElement.appendChild(errorDiv);
      }
      errorDiv.textContent = errorMessage;
    }
  },

  /**
   * إزالة خطأ الحقل
   */
  clearFieldError(fieldName) {
    const field = document.querySelector(`[name="${fieldName}"]`);
    if (field) {
      field.style.borderColor = '';
      field.style.backgroundColor = '';

      const errorDiv = field.parentElement.querySelector('.field-error');
      if (errorDiv) {
        errorDiv.remove();
      }
    }
  },
};

// ─────────────────────────────────────────────────────────────
// Storage Helper Functions - دوال مساعدة للتخزين
// ─────────────────────────────────────────────────────────────

const StorageHelper = {
  /**
   * حفظ بيانات في localStorage
   */
  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },

  /**
   * الحصول على بيانات من localStorage
   */
  get(key, defaultValue = null) {
    const value = localStorage.getItem(key);
    try {
      return value ? JSON.parse(value) : defaultValue;
    } catch {
      return defaultValue;
    }
  },

  /**
   * حذف بيانات من localStorage
   */
  remove(key) {
    localStorage.removeItem(key);
  },

  /**
   * تفريغ جميع بيانات localStorage
   */
  clear() {
    localStorage.clear();
  },

  /**
   * حفظ بيانات مؤقتة في sessionStorage
   */
  setSession(key, value) {
    sessionStorage.setItem(key, JSON.stringify(value));
  },

  /**
   * الحصول على بيانات من sessionStorage
   */
  getSession(key, defaultValue = null) {
    const value = sessionStorage.getItem(key);
    try {
      return value ? JSON.parse(value) : defaultValue;
    } catch {
      return defaultValue;
    }
  },
};

// ─────────────────────────────────────────────────────────────
// Time & Date Helper Functions - دوال مساعدة للوقت والتاريخ
// ─────────────────────────────────────────────────────────────

const TimeHelper = {
  /**
   * تحويل الوقت إلى صيغة نصية بالعربية
   */
  formatTimeAgo(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const seconds = Math.floor((now - date) / 1000);

    const intervals = {
      سنة: 31536000,
      شهر: 2592000,
      أسبوع: 604800,
      يوم: 86400,
      ساعة: 3600,
      دقيقة: 60,
    };

    for (const [name, secondsInInterval] of Object.entries(intervals)) {
      const interval = Math.floor(seconds / secondsInInterval);
      if (interval >= 1) {
        return `منذ ${interval} ${name}${interval > 1 ? '' : ''}`;
      }
    }

    return 'الآن';
  },

  /**
   * تحويل التاريخ إلى صيغة مقروءة بالعربية
   */
  formatDate(dateString, includeTime = false) {
    const date = new Date(dateString);
    const options = {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      ...(includeTime && {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      }),
    };

    return date.toLocaleDateString('ar-EG', options);
  },

  /**
   * حساب المدة الزمنية بصيغة "ساعة : دقيقة : ثانية"
   */
  formatDuration(seconds) {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(
      2,
      '0'
    )}:${String(secs).padStart(2, '0')}`;
  },
};

// ─────────────────────────────────────────────────────────────
// Add CSS animations to document
// ─────────────────────────────────────────────────────────────

const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }

  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }

  @keyframes spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
`;
if (document.head) {
  document.head.appendChild(style);
} else {
  document.addEventListener('DOMContentLoaded', () => {
    document.head.appendChild(style);
  });
}

// ─────────────────────────────────────────────────────────────
// Theme Manager - مدير المظهر (الليلي/النهاري)
// ─────────────────────────────────────────────────────────────

const ThemeManager = {
  /**
   * تطبيق المظهر المحفوظ
   */
  init() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    this.applyTheme(savedTheme);
  },

  /**
   * تغيير المظهر وتخزينه
   */
  toggle() {
    const currentTheme = localStorage.getItem('theme') === 'light' ? 'dark' : 'light';
    this.applyTheme(currentTheme);
    localStorage.setItem('theme', currentTheme);
    return currentTheme;
  },

  /**
   * تطبيق مظهر محدد على الصفحة
   */
  applyTheme(theme) {
    const body = document.body;
    if (theme === 'light') {
      body.classList.add('light-mode');
      body.setAttribute('data-theme', 'light');
    } else {
      body.classList.remove('light-mode');
      body.removeAttribute('data-theme');
    }

    // تحديث الأيقونات في الأزرار إن وجدت
    const themeIcons = document.querySelectorAll('.theme-toggle i, .theme-switch i, #themeBtn i, .theme-switch i');
    themeIcons.forEach(icon => {
      if (theme === 'light') {
        icon.className = 'fas fa-sun';
      } else {
        icon.className = 'fas fa-moon';
      }
    });
  }
};

// تشغيل المظهر عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    ThemeManager.init();
});

// إتاحة المدير على النطاق العام للمتصفح
if (typeof window !== 'undefined') {
  window.ThemeManager = ThemeManager;
}

// تصديري للاستخدام مع الوحدات
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    Validation,
    UI,
    FormHelper,
    StorageHelper,
    TimeHelper,
    ThemeManager
  };
}
