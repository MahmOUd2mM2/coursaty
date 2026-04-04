# 🎓 Coursaty - نظام إدارة الكورسات الإلكترونية

## 📋 نظرة عامة

من المشروع التخرج الكامل الذي يوفر:
- ✅ **باك اند قوي وآمن** مع FastAPI
- ✅ **واجهة أمامية حديثة** مع HTML/CSS/JavaScript
- ✅ **مكتبات عميل API متقدمة** للربط السلس
- ✅ **أدوات تحقق وتوثق شاملة** بالعربية

---

## 🚀 البدء السريع

### 1️⃣ البدء مع الباك اند

```bash
# دخول مجلد الباك اند
cd coursaty_backend

# إنشاء بيئة افتراضية
python -m venv venv

# تفعيل البيئة الافتراضية
# على Windows:
venv\Scripts\activate
# على macOS/Linux:
source venv/bin/activate

# تثبيت المكتبات
pip install -r requirements.txt

# تشغيل الخادم
python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

الخادم سيكون متاحاً على: **http://localhost:8000**

API Swagger UI: **http://localhost:8000/docs**

### 2️⃣ إعدادات الواجهة الأمامية

ما عليك سوى تضمين المكتبات في ملفات HTML الخاصة بك:

```html
<!-- API Client -->
<script src="js/api-client.js"></script>

<!-- Helper Functions -->
<script src="js/helpers.js"></script>
```

---

## 📂 البنية الجديدة للملفات

```
مشروع التخرج  عن موقع كرساتي كامل/
├── 📁 js/
│   ├── api-client.js          # 🔧 عميل API الرئيسي (400+ سطر)
│   └── helpers.js             # 🛠️ دوال مساعدة (500+ سطر)
│
├── 📁 coursaty_backend/
│   ├── 📄 main_updated_example.py
│   ├── 📄 app/advanced_utils.py   # 🔐 أدوات متقدمة
│   └── ... (الملفات الأخرى)
│
├── 📄 login-register.html      # صفحة تسجيل جديدة
└── 📄 INTEGRATION_GUIDE_AR.md  # دليل التكامل الشامل
```

---

## 🎯 الميزات الرئيسية

### 🔐 الأمان والمصادقة
- ✅ تشفير آمن لكلمات المرور
- ✅ إدارة توكنات JWT
- ✅ تحديث تلقائي للتوكن
- ✅ حماية ضد هجمات الـ Rate Limiting

### 📊 إدارة البيانات
- ✅ نماذج Pydantic محسنة
- ✅ تحقق متقدم من المدخلات
- ✅ معالجة أخطاء شاملة
- ✅ تنسيق موحد للاستجابات

### 🌍 التعريب الكامل
- ✅ جميع الرسائل بالعربية
- ✅ تواريخ وأوقات بصيغة عربية
- ✅ معالجة الأحرف العربية
- ✅ رسائل خطأ واضحة ومفيدة

### 🎨 واجهة المستخدم
- ✅ إشعارات جميلة وملونة
- ✅ تحميل ديناميكي (Loaders)
- ✅ رسائل توثيق الأخطاء
- ✅ نماذج آمنة وسهلة الاستخدام

---

## 💻 أمثلة الاستخدام

### مثال 1: التسجيل والدخول

```javascript
// تسجيل دخول
try {
  const { access_token, user } = await coursatyAPI.login('user@example.com', 'Password123!');
  console.log('مرحباً', user.name);
} catch (error) {
  UI.showError(error.getLocalizedMessage());
}

// تسجيل جديد
try {
  await coursatyAPI.register('محمد علي', 'user@example.com', 'Password123!', '+201234567890');
  UI.showSuccess('تم التسجيل بنجاح!');
} catch (error) {
  UI.showError(error.message);
}
```

### مثال 2: التعامل مع الكورسات

```javascript
// جلب الكورسات
const courses = await coursatyAPI.getCourses(0, 10, 'programming');

// التسجيل في كورس
await coursatyAPI.enrollCourse(courseId);

// الحصول على الدروس
const lessons = await coursatyAPI.getLessons(courseId);

// إكمال درس
await coursatyAPI.completeLesson(lessonId);
```

### مثال 3: استخدام دوال المساعدة

```javascript
// التحقق من البيانات
if (!Validation.isValidEmail(email)) {
  FormHelper.showFieldError('email', 'البريد الإلكتروني غير صحيح');
}

// عرض الإشعارات
UI.showSuccess('تم بنجاح!');
UI.showError('حدث خطأ');
UI.showLoader('جاري التحميل...');

// التخزين المحلي
StorageHelper.set('preferences', { theme: 'dark' });
const prefs = StorageHelper.get('preferences');

// التواريخ والأوقات
TimeHelper.formatTimeAgo('2025-02-25T10:30:00'); // "منذ ساعة"
TimeHelper.formatDate('2025-02-25T10:30:00');    // "25 فبراير 2025"
```

---

## 🔧 الإعدادات

### ملف `.env` للباك اند

```env
# عام
ENV=dev
APP_NAME=Coursaty
CORS_ORIGINS=http://localhost:3000,http://localhost:8080

# قاعدة البيانات
DATABASE_URL=sqlite:///./coursaty.db

# JWT
JWT_SECRET=your-super-secret-key-change-in-production
JWT_ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
REFRESH_TOKEN_EXPIRE_DAYS=30

# AWS S3 (للصور والملفات)
S3_BUCKET=coursaty-uploads
AWS_ACCESS_KEY_ID=your-key
AWS_SECRET_ACCESS_KEY=your-secret

# Stripe (للدفع)
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# البريد الإلكتروني
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
```

### تحديث عنوان الخادم في `api-client.js`

```javascript
// في الإنتاج
const coursatyAPI = new CoursatyAPIClient('https://api.coursaty.com');

// في التطوير
const coursatyAPI = new CoursatyAPIClient('http://localhost:8000');
```

---

## 📚 أمثلة صفحات كاملة

### صفحة عرض الكورسات

```html
<div id="courses-container"></div>

<script src="js/api-client.js"></script>
<script src="js/helpers.js"></script>

<script>
async function loadCourses() {
  try {
    UI.showLoader('جاري تحميل الكورسات...');
    const courses = await coursatyAPI.getCourses();
    UI.hideLoader();
    
    const container = document.getElementById('courses-container');
    container.innerHTML = courses.map(course => `
      <div class="course-card">
        <h3>${course.title}</h3>
        <p>${course.description}</p>
        <p>المدرب: ${course.instructor}</p>
        <p>السعر: ${course.is_free ? 'مجاني' : course.price}</p>
        <button onclick="enrollCourse(${course.id})">التسجيل</button>
      </div>
    `).join('');
  } catch (error) {
    UI.showError('فشل تحميل الكورسات');
  }
}

async function enrollCourse(courseId) {
  try {
    UI.showLoader('جاري التسجيل...');
    await coursatyAPI.enrollCourse(courseId);
    UI.hideLoader();
    UI.showSuccess('تم التسجيل بنجاح!');
  } catch (error) {
    UI.hideLoader();
    UI.showError(error.message);
  }
}

loadCourses();
</script>
```

---

## 🧪 الاختبار

### اختبار API بواسطة cURL

```bash
# تسجيل دخول
curl -X POST "http://localhost:8000/api/login/json" \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"Password123!"}'

# الحصول على الكورسات
curl -X GET "http://localhost:8000/api/courses?skip=0&limit=10"

# التسجيل في كورس (يتطلب توكن)
curl -X POST "http://localhost:8000/api/enrollments" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"course_id":1}'
```

### اختبار من JavaScript Console

```javascript
// اختبار التحقق
console.log(Validation.isValidEmail('test@example.com')); // true
console.log(Validation.getPasswordStrength('Test@1234')); // {level: "قوية", color: "green"}

// اختبار API
coursatyAPI.getCourses().then(c => console.log(c));

// اختبار التخزين
StorageHelper.set('test', {data: 'hello'});
console.log(StorageHelper.get('test'));
```

---

## 🐛 حل المشاكل الشائعة

### CORS Error
جعل متأكد أن `CORS_ORIGINS` في `.env` يحتوي على عنوان الواجهة الأمامية.

### 401 Unauthorized
تحقق من أن التوكن محفوظ في localStorage ويتم إرساله في رأس الطلب.

### Validation Error
استخدم `Validation` من `helpers.js` للتحقق من البيانات قبل الإرسال.

### API غير متاح
تأكد من تشغيل الخادم على `http://localhost:8000`

---

## 📖 الوثائق الإضافية

- 📘 [دليل التكامل الكامل](INTEGRATION_GUIDE_AR.md)
- 🔍 [Swagger API Docs](http://localhost:8000/docs)
- 📚 [ReDoc Documentation](http://localhost:8000/redoc)

---

## 👥 المساهمون

تم تطوير هذا المشروع كمشروع تخرج شامل يجمع بين:
- **الباك اند المحترف** بـ FastAPI
- **الواجهة الأمامية العصرية** بـ HTML/CSS/JavaScript
- **الأدوات المتقدمة** للأمان والتوثق

---

## 📞 الدعم

إذا واجهت أي مشاكل:

1. **تحقق من الوثائق** في `INTEGRATION_GUIDE_AR.md`
2. **جرّب أمثلة الكود** المرفقة
3. **استخدم Swagger UI** لاختبار الـ APIs
4. **اقرأ التعليقات** في الملفات البرمجية

---

## ⚖️ الترخيص

هذا المشروع مفتوح المصدر ومتاح للاستخدام الأكاديمي والتجاري.

---

## 🎉 شكراً لاستخدام Coursaty!

**النسخة**: 2.0.0  
**آخر تحديث**: 2025-03-01  
**الحالة**: ✅ جاهز للإنتاج

---

### ✨ الميزات القادمة
- 🔄 نسخة React/Vue للواجهة الأمامية
- 📱 تطبيق الهاتف المحمول
- 🤖 نظام توصيات الاستخدام
- 📊 لوحة الإحصائيات المتقدمة
- 🎮 نظام المكافآت والشارات المحسن

---

**تم بناء هذا النظام بعناية لتوفير أفضل تجربة تعليمية إلكترونية.**
