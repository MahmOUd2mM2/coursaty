/**
 * Coursaty API Client - عميل API قوي وآمن لـ Coursaty
 * يوفر جميع الوسائل للاتصال بـ Backend والتعامل مع البيانات
 */

function resolveBaseURL() {
  // أولوية 1: قيمة مخصصة يدويًا
  const customURL = localStorage.getItem('coursaty_api_base_url');
  if (customURL) return customURL;

  // أولوية 2: الإعداد المركزي إذا كان محملاً
  if (typeof getConfig === 'function') {
    const fromConfig = getConfig('API_BASE_URL');
    if (fromConfig) return fromConfig;
  }

  // أولوية 3: بيئة التطوير المحلية
  if (
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1')
  ) {
    return window.location.origin;
  }

  // أولوية 4: fallback آمن
  return window.location.origin || 'http://127.0.0.1:8000';
}

class CoursatyAPIClient {
  constructor(baseURL = resolveBaseURL()) {
    this.baseURL = baseURL;
    this.accessToken = localStorage.getItem('access_token') || null;
    this.refreshToken = localStorage.getItem('refresh_token') || null;
    try {
      this.user = JSON.parse(localStorage.getItem('user') || 'null');
    } catch (e) {
      console.warn('Failed to parse user from localStorage', e);
      this.user = null;
    }
    this.isRefreshingToken = false;
  }

  /**
   * تعيين التوكن الوصول
   */
  setAccessToken(token) {
    this.accessToken = token;
    localStorage.setItem('access_token', token);
  }

  /**
   * تعيين التوكن التحديث
   */
  setRefreshToken(token) {
    this.refreshToken = token;
    localStorage.setItem('refresh_token', token);
  }

  /**
   * حفظ بيانات المستخدم
   */
  setUser(user) {
    this.user = user;
    localStorage.setItem('user', JSON.stringify(user));
  }

  /**
   * الحصول على المستخدم الحالي
   */
  getCurrentUser() {
    return this.user;
  }

  /**
   * تسجيل الخروج
   */
  logout() {
    this.accessToken = null;
    this.refreshToken = null;
    this.user = null;
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('user');
    window.location.href = 'login-register.html';
  }

  /**
   * الطلب الأساسي (Base Request)
   */
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (this.accessToken) {
      headers['Authorization'] = `Bearer ${this.accessToken}`;
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      if (
        response.status === 401 &&
        this.refreshToken &&
        endpoint !== '/api/refresh' &&
        !this.isRefreshingToken
      ) {
        const refreshed = await this.refreshAccessToken();
        if (refreshed) {
          return this.request(endpoint, options);
        } else {
          this.logout();
        }
      }

      let data;
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        data = await response.json();
      } else {
        data = await response.text();
      }

      if (!response.ok) {
        throw new APIError(
          data?.detail || 'حدث خطأ في الاتصال بالخادم',
          response.status,
          data
        );
      }

      return data;
    } catch (error) {
      if (error instanceof APIError) {
        throw error;
      }
      throw new APIError('حدث خطأ في الاتصال بالشبكة', 0, error);
    }
  }

  async refreshAccessToken() {
    this.isRefreshingToken = true;
    try {
      const data = await this.request('/api/refresh', {
        method: 'POST',
        body: JSON.stringify({ refresh_token: this.refreshToken }),
        headers: { Authorization: undefined },
      });

      this.setAccessToken(data.access_token);
      return true;
    } catch (error) {
      console.error('Failed to refresh token:', error);
      return false;
    } finally {
      this.isRefreshingToken = false;
    }
  }

  // --- AUTH APIs ---
  async register(name, email, password, phone = '') {
    return this.request('/api/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password, phone }),
    });
  }

  async login(email, password) {
    const data = await this.request('/api/login/json', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });

    this.setAccessToken(data.access_token);
    this.setRefreshToken(data.refresh_token);
    const userInfo = await this.getProfile();
    this.setUser(userInfo);

    return { access_token: data.access_token, user: userInfo };
  }

  async verifyEmail(token) {
    return this.request(`/api/verify?token=${token}`, { method: 'GET' });
  }

  // --- PROFILE APIs ---
  async getProfile() {
    return this.request('/api/profile', { method: 'GET' });
  }

  async updateProfile(name, avatarUrl) {
    return this.request('/api/profile', {
      method: 'PUT',
      body: JSON.stringify({ name, avatar_url: avatarUrl }),
    });
  }

  async changePassword(oldPassword, newPassword) {
    return this.request('/api/profile/change-password', {
      method: 'POST',
      body: JSON.stringify({ old_password: oldPassword, new_password: newPassword })
    });
  }

  // --- COURSES APIs ---
  async getCourses(skip = 0, limit = 20, category = null) {
    let url = `/api/courses?skip=${skip}&limit=${limit}`;
    if (category) url += `&category=${category}`;
    return this.request(url, { method: 'GET' });
  }

  async getCourse(courseId) {
    return this.request(`/api/courses/${courseId}`, { method: 'GET' });
  }

  // --- LESSONS APIs ---
  async getLessons(courseId) {
    return this.request(`/api/courses/${courseId}/lessons`, { method: 'GET' });
  }

  async completeLesson(lessonId) {
    return this.request(`/api/lessons/${lessonId}/complete`, { method: 'POST' });
  }

  // --- ENROLLMENT APIs ---
  async getEnrollment(courseId) {
    return this.request(`/api/enrollment/status/${courseId}`, { method: 'GET' });
  }

  async getMyEnrollments() {
    return this.request('/api/my-courses', { method: 'GET' });
  }

  async enroll(courseId) {
    return this.request(`/api/enroll/${courseId}`, {
      method: 'POST',
    });
  }

  // --- PAYMENTS & OTP ---
  async createCheckoutSession(courseId, couponCode = null) {
    let url = `/api/checkout/${courseId}`;
    if (couponCode) url += `?coupon_code=${couponCode}`;
    return this.request(url, { method: 'POST' });
  }

  async applyCoupon(code) {
    return this.request('/api/apply-coupon', {
      method: 'POST',
      body: JSON.stringify({ code })
    });
  }

  async sendPaymentOTP(data) {
    return this.request('/api/payment/send-otp', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }

  async verifyPaymentOTP(data) {
    return this.request('/api/payment/verify-otp', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }

  // --- ADMIN APIs ---
  async getAdminStats() {
    return this.request('/api/admin/stats', { method: 'GET' });
  }
  async getAdminActivity(limit=10) {
    return this.request(`/api/admin/activity?limit=${limit}`, { method: 'GET' });
  }
  async getSystemHealth() {
    return this.request('/api/admin/health-status', { method: 'GET' });
  }
  async getAdminSettings() {
    return this.request('/api/admin/settings', { method: 'GET' });
  }
  async updateAdminSetting(data) {
    return this.request('/api/admin/settings', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }
  async getAdminGrowthData() {
    return this.request('/api/admin/growth-data', { method: 'GET' });
  }
  async getAdminUsers() {
    return this.request('/api/admin/users', { method: 'GET' });
  }
  async deleteAdminUser(id) {
    return this.request(`/api/admin/users/${id}`, { method: 'DELETE' });
  }
  async getAdminCoupons() {
    return this.request('/api/admin/coupons', { method: 'GET' });
  }
  async createAdminCoupon(data) {
    return this.request('/api/admin/coupons', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }
  async deleteAdminCoupon(id) {
    return this.request(`/api/admin/coupons/${id}`, { method: 'DELETE' });
  }
  async createCourse(data) {
    return this.request('/api/courses', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }
  async updateCourse(courseId, data) {
    return this.request(`/api/courses/${courseId}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  }
  async deleteCourse(courseId) {
    return this.request(`/api/courses/${courseId}`, { method: 'DELETE' });
  }

  // --- ADMIN USER MANAGEMENT ---
  async updateAdminUser(userId, data) {
    return this.request(`/api/admin/users/${userId}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  }

  // --- ADMIN LESSON MANAGEMENT ---
  async getAdminLessons(courseId) {
    return this.request(`/api/courses/${courseId}/lessons`, { method: 'GET' });
  }

  async createAdminLesson(courseId, data) {
    return this.request(`/api/courses/${courseId}/lessons`, {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }

  async updateAdminLesson(lessonId, data) {
    return this.request(`/api/lessons/${lessonId}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  }

  async deleteAdminLesson(lessonId) {
    return this.request(`/api/lessons/${lessonId}`, { method: 'DELETE' });
  }

  // --- COMMENTS ---
  async getComments(courseId) {
    return this.request(`/api/courses/${courseId}/comments`, { method: 'GET' });
  }

  async addComment(courseId, content) {
    return this.request(`/api/courses/${courseId}/comments`, {
      method: 'POST',
      body: JSON.stringify({ content })
    });
  }

  // --- UPLOAD ---
  async uploadFile(file, folder = 'general') {
    // 1. Get Presigned URL
    const presign = await this.request('/api/upload/presign', {
      method: 'POST',
      body: JSON.stringify({ filename: file.name, folder })
    });

    // 2. Upload to S3
    const response = await fetch(presign.upload_url, {
      method: 'PUT',
      body: file,
      headers: { 'Content-Type': file.type }
    });

    if (!response.ok) throw new Error('Failed to upload to storage');

    // 3. Return the key/url
    return { key: presign.key, url: presign.upload_url.split('?')[0] };
  }
}

class APIError extends Error {
  constructor(message, statusCode, response) {
    super(message);
    this.name = 'APIError';
    this.statusCode = statusCode;
    this.response = response;
  }

  getLocalizedMessage() {
    const errorMap = {
      'Email already registered': 'البريد الإلكتروني مسجل بالفعل',
      'Invalid email or password': 'بريد إلكتروني أو كلمة مرور غير صحيحة',
      'User not found': 'المستخدم غير موجود',
      'Course not found': 'الكورس غير موجود',
    };
    return errorMap[this.message] || this.message;
  }
}

const coursatyAPI = new CoursatyAPIClient();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { CoursatyAPIClient, APIError, coursatyAPI };
}
