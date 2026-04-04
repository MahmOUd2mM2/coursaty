# دليل التكامل الكامل لـ Coursaty Backend

## 📚 نظرة عامة

تم تطوير نظام باك اند قوي وآمن لمنصة Coursaty مع مجموعة شاملة من أدوات الربط والتحقق.

---

## 🎯 المكونات الرئيسية

### 1. **API Client (`js/api-client.js`)**
عميل متقدم للتواصل مع الخادم يوفر جميع العمليات الضرورية.

#### المميزات:
- ✅ إدارة التوكنات بشكل آمن
- ✅ تحديث تلقائي للتوكن المنتهي
- ✅ معالجة الأخطاء المتقدمة
- ✅ تخزين بيانات المستخدم في localStorage

#### الاستخدام الأساسي:

```javascript
// تسجيل دخول
const { access_token, user } = await coursatyAPI.login(email, password);

// الحصول على جميع الكورسات
const courses = await coursatyAPI.getCourses();

// التسجيل في كورس
await coursatyAPI.enrollCourse(courseId);

// الحصول على الملف الشخصي
const profile = await coursatyAPI.getProfile();

// إضافة تعليق
await coursatyAPI.addComment(courseId, commentText);

// تسجيل الخروج
coursatyAPI.logout();
```

---

### 2. **Helper Functions (`js/helpers.js`)**
مجموعة دوال مساعدة للتحقق والواجهة والتخزين.

#### 🔐 التحقق من البيانات (`Validation`)

```javascript
// التحقق من البريد الإلكتروني
if (Validation.isValidEmail(email)) {
  // بريد إلكتروني صحيح
}

// التحقق من قوة كلمة المرور
if (Validation.isStrongPassword(password)) {
  // كلمة مرور قوية
}

// الحصول على درجة قوة المرور
const strength = Validation.getPasswordStrength(password);
console.log(strength.level); // "ضعيفة" أو "متوسطة" أو "قوية"

// التحقق من رقم الهاتف
if (Validation.isValidPhone(phone)) {
  // رقم هاتف صحيح
}

// التحقق من الرابط
if (Validation.isValidUrl(url)) {
  // رابط صحيح
}
```

#### 🎨 الإشعارات والواجهة (`UI`)

```javascript
// عرض رسالة نجاح
UI.showSuccess('تم بنجاح!');

// عرض رسالة خطأ
UI.showError('حدث خطأ ما');

// عرض معلومات
UI.showInfo('معلومة مهمة');

// عرض تحذير
UI.showWarning('تحذير');

// عرض تحميل
UI.showLoader('جاري التحميل...');
UI.hideLoader();

// عرض ديالوج تأكيد
UI.showConfirm(
  'هل أنت متأكد؟',
  () => {
    // عند التأكيد
  },
  () => {
    // عند الإلغاء
  }
);
```

#### 📋 مساعدات النماذج (`FormHelper`)

```javascript
// الحصول على بيانات النموذج
const formData = FormHelper.getFormData(formElement);

// تعيين بيانات في النموذج
FormHelper.setFormData(formElement, {
  name: 'أحمد',
  email: 'ahmad@example.com'
});

// تفريغ النموذج
FormHelper.clearForm(formElement);

// تعطيل النموذج
FormHelper.disableForm(formElement);

// تفعيل النموذج
FormHelper.enableForm(formElement);

// عرض خطأ في حقل
FormHelper.showFieldError('email', 'البريد الإلكتروني غير صحيح');

// إزالة خطأ الحقل
FormHelper.clearFieldError('email');
```

#### 💾 التخزين (`StorageHelper`)

```javascript
// حفظ البيانات
StorageHelper.set('userPreferences', {
  theme: 'dark',
  language: 'ar'
});

// الحصول على البيانات
const prefs = StorageHelper.get('userPreferences');

// حذف البيانات
StorageHelper.remove('userPreferences');

// تفريغ جميع البيانات
StorageHelper.clear();

// للتخزين المؤقت (sessionStorage)
StorageHelper.setSession('token', accessToken);
const token = StorageHelper.getSession('token');
```

#### ⏰ الوقت والتاريخ (`TimeHelper`)

```javascript
// تحويل الوقت إلى نص نسبي
TimeHelper.formatTimeAgo('2025-02-25T10:30:00');
// يعود: "منذ ساعة" أو "منذ 3 أيام"

// تحويل التاريخ إلى صيغة مقروءة
TimeHelper.formatDate('2025-02-25T10:30:00');
// يعود: "25 فبراير 2025"

// مع الوقت
TimeHelper.formatDate('2025-02-25T10:30:00', true);
// يعود: "25 فبراير 2025 10:30:25"

// تنسيق المدة الزمنية
TimeHelper.formatDuration(3661);
// يعود: "01:01:01"
```

---

### 3. **Advanced Utils (Backend - `app/advanced_utils.py`)**

مجموعة أدوات متقدمة للباك اند توفر:

#### المدققات المحسنة
- ✅ التحقق من البريد الإلكتروني
- ✅ التحقق من قوة كلمة المرور
- ✅ التحقق من أسماء المستخدمين
- ✅ التحقق من الروابط

```python
from app.advanced_utils import InputValidator

# التحقق من البريد الإلكتروني
try:
    validated_email = InputValidator.validate_email(email)
except ValidationException as e:
    print(e.message)

# التحقق من كلمة المرور
try:
    validated_password = InputValidator.validate_password(password)
except ValidationException as e:
    print(e.message)
```

#### الاستثناءات المخصصة
```python
from app.advanced_utils import (
    AuthenticationException,
    AuthorizationException,
    ResourceNotFoundException,
    ConflictException,
    RateLimitException
)

# رفع استثناءات مناسبة
if not verify_password(password, user.password):
    raise AuthenticationException()

if not user.is_admin:
    raise AuthorizationException()

if not course:
    raise ResourceNotFoundException("الكورس")

# إلخ...
```

#### التعريب (`LocalizationHelper`)
```python
from app.advanced_utils import LocalizationHelper

# الحصول على رسائل مترجمة
message = LocalizationHelper.get_message("email_already_registered")
# يعود: "البريد الإلكتروني مسجل بالفعل"

# الحصول على جميع الرسائل
all_messages = LocalizationHelper.get_all_messages()
```

#### تحديد المعدل (`RateLimiter`)
```python
from app.advanced_utils import RateLimiter

@router.post("/login/json")
def login(data: LoginRequest, request: Request):
    try:
        RateLimiter.check_limit(f"login:{request.client.host}", max_attempts=5, window_seconds=60)
    except RateLimitException as e:
        raise HTTPException(status_code=429, detail=e.message)
    
    # ... باقي كود تسجيل الدخول
```

#### تنسيق البيانات (`DataFormatter`)
```python
from app.advanced_utils import DataFormatter

@router.get("/profile")
def get_profile(current_user = Depends(get_current_user)):
    return DataFormatter.format_user(current_user)
```

---

## 🚀 أمثلة الاستخدام

### مثال 1: نموذج تسجيل دخول كامل

```html
<form id="loginForm">
  <input type="email" id="email" placeholder="البريد الإلكتروني" />
  <input type="password" id="password" placeholder="كلمة المرور" />
  <button type="submit">تسجيل الدخول</button>
</form>

<script src="js/api-client.js"></script>
<script src="js/helpers.js"></script>

<script>
  document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // التحقق
    if (!Validation.isValidEmail(email)) {
      UI.showError('البريد الإلكتروني غير صحيح');
      return;
    }
    
    try {
      UI.showLoader('جاري تسجيل الدخول...');
      const { access_token, user } = await coursatyAPI.login(email, password);
      UI.hideLoader();
      UI.showSuccess(`مرحباً ${user.name}`);
      
      setTimeout(() => {
        window.location.href = '/dashboard.html';
      }, 1500);
    } catch (error) {
      UI.hideLoader();
      UI.showError(error.message);
    }
  });
</script>
```

### مثال 2: عرض قائمة الكورسات

```javascript
async function loadCourses() {
  try {
    UI.showLoader('جاري تحميل الكورسات...');
    const courses = await coursatyAPI.getCourses();
    UI.hideLoader();
    
    const container = document.getElementById('courses-container');
    container.innerHTML = courses.map(course => `
      <div class="course-card">
        <img src="${course.image_url}" alt="${course.title}" />
        <h3>${course.title}</h3>
        <p>${course.description}</p>
        <p>المدرب: ${course.instructor}</p>
        <p>السعر: ${course.is_free ? 'مجاني' : course.price + ' ر.س'}</p>
        <button onclick="enrollCourse(${course.id})">التسجيل</button>
      </div>
    `).join('');
  } catch (error) {
    UI.showError('فشل تحميل الكورسات');
  }
}

async function enrollCourse(courseId) {
  if (!coursatyAPI.getCurrentUser()) {
    UI.showWarning('يجب تسجيل الدخول أولاً');
    window.location.href = '/login.html';
    return;
  }
  
  try {
    UI.showLoader('جاري التسجيل...');
    const result = await coursatyAPI.enrollCourse(courseId);
    UI.hideLoader();
    UI.showSuccess('تم التسجيل بنجاح!');
  } catch (error) {
    UI.hideLoader();
    UI.showError(error.message);
  }
}

// تحميل الكورسات عند فتح الصفحة
window.addEventListener('load', loadCourses);
```

### مثال 3: نموذج إضافة تعليق

```javascript
document.getElementById('commentForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const content = document.getElementById('commentText').value;
  const courseId = new URLSearchParams(window.location.search).get('courseId');
  
  // التحقق
  if (content.trim().length < 3) {
    UI.showError('التعليق يجب أن يكون على الأقل 3 أحرف');
    FormHelper.showFieldError('commentText', 'التعليق قصير جداً');
    return;
  }
  
  try {
    UI.showLoader('جاري إضافة التعليق...');
    const comment = await coursatyAPI.addComment(courseId, content);
    UI.hideLoader();
    
    UI.showSuccess('تم إضافة التعليق بنجاح');
    FormHelper.clearForm(document.getElementById('commentForm'));
    
    // إعادة تحميل التعليقات
    await loadComments(courseId);
  } catch (error) {
    UI.hideLoader();
    UI.showError(error.message);
  }
});
```

---

## 🔐 الأمان

### أفضل الممارسات:

1. **لا تحفظ كلمات المرور**
   ```javascript
   // ❌ خطأ
   localStorage.setItem('password', password);
   
   // ✅ صحيح
   localStorage.setItem('access_token', token);
   ```

2. **استخدم HTTPS في الإنتاג**
   ```javascript
   // في الإنتاج
   const coursatyAPI = new CoursatyAPIClient('https://api.coursaty.com');
   ```

3. **تحقق من المدخلات دائماً**
   ```javascript
   if (!Validation.isValidEmail(email)) {
     return; // لا ترسل الطلب
   }
   ```

4. **استخدم معالجة الأخطاء**
   ```javascript
   try {
     // عملية
   } catch (error) {
     if (error instanceof APIError) {
       // معالجة خطأ API
       UI.showError(error.getLocalizedMessage());
     }
   }
   ```

---

## 📦 ملفات المشروع

### الملفات التي تمت إضافتها:

```
مشروع التخرج  عن موقع كرساتي كامل/
├── js/
│   ├── api-client.js          # عميل API الرئيسي
│   └── helpers.js             # دوال مساعدة للواجهة
├── coursaty_backend/
│   ├── app/
│   │   └── advanced_utils.py  # أدوات متقدمة للباك اند
│   └── main.py                # (تحديث مطلوب)
└── login-register.html        # صفحة تسجيل دخول/إنشاء حساب
```

---

## ⚙️ الإعدادات

### تحديث ملف `.env` في الباك اند:

```env
# عام
ENV=production
APP_NAME=Coursaty
CORS_ORIGINS=http://localhost:3000,https://coursaty.com

# قاعدة البيانات
DATABASE_URL=postgresql://user:password@localhost/coursaty

# JWT
JWT_SECRET=your-secret-key-change-in-production
JWT_ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
REFRESH_TOKEN_EXPIRE_DAYS=30

# AWS S3
S3_BUCKET=coursaty-uploads
AWS_ACCESS_KEY_ID=your-key
AWS_SECRET_ACCESS_KEY=your-secret

# Stripe
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_SUCCESS_URL=https://coursaty.com/success
STRIPE_CANCEL_URL=https://coursaty.com/cancel

# SMTP (البريد الإلكتروني)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
MAIL_FROM=noreply@coursaty.com
```

---

## 🧪 الاختبار

### اختبار تسجيل دخول:

```bash
# 1. شغّل الخادم
cd coursaty_backend
python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000

# 2. افتح الصفحة
# http://localhost:8000/docs (Swagger UI)

# 3. جرّب API من Swagger UI
```

### اختبار من JavaScript:

```javascript
// في console المتصفح
const api = new CoursatyAPIClient('http://localhost:8000');

// تسجيل دخول اختباري
api.login('test@example.com', 'TestPassword123!')
  .then(result => console.log(result))
  .catch(error => console.error(error));

// الحصول على الكورسات
api.getCourses()
  .then(courses => console.log(courses))
  .catch(error => console.error(error));
```

---

## 📞 الدعم والمساعدة

للمزيد من المعلومات:
- 📖 اقرأ التعليقات في الملفات
- 🔍 استخدم Swagger UI على `/docs`
- 💬 تواصل مع فريق التطوير

---

## 📝 ملاحظات مهمة

1. **التوافقية**: جميع الأدوات متوافقة مع المتصفحات الحديثة
2. **الأداء**: استخدم `async/await` للعمليات الطويلة
3. **الخصوصية**: لا تحفظ بيانات حساسة في localStorage
4. **العربية**: جميع الرسائل والتعليقات بالعربية

---

**تم إنشاؤها بواسطة: فريق Coursaty**
**آخر تحديث: 2025-03-01**
