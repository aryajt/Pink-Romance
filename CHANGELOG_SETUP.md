# 📝 تغییرات - قابلیت Setup

## ✨ آپدیت جدید: سیستم Setup

تاریخ: دسامبر ۲، ۲۰۲۴

---

## 🆕 فایل‌های جدید

### 1. Backend API
- **functions/api/users.ts**
  - `POST /api/users` - ساخت یا آپدیت کاربر
  - `GET /api/users/:id` - دریافت اطلاعات کاربر

### 2. Database Migration
- **migrations/0002_add_users_table.sql**
  - جدول `users` برای ذخیره ID و نام کاربران
  - Index‌های مناسب برای جستجوی سریع

### 3. Frontend Component
- **src/components/SetupScreen.tsx**
  - رابط کاربری برای ساخت لینک‌های اختصاصی
  - فرم ورود ID و نام
  - نمایش لینک تولید شده
  - دکمه کپی لینک

### 4. مستندات
- **SETUP_FEATURE.md** - راهنمای کامل قابلیت Setup (انگلیسی)
- **راهنمای-فارسی.md** - راهنمای کامل به فارسی
- **CHANGELOG_SETUP.md** - این فایل

---

## 🔧 فایل‌های تغییر یافته

### 1. src/App.tsx
**تغییرات:**
- اضافه شدن state برای `isSetup`
- اضافه شدن state برای `loading`
- اضافه شدن route برای `/setup`
- تغییر منطق برای fetch کردن نام از دیتابیس
- پشتیبانی از هر دو روش (با name و بدون name)
- اضافه شدن loading screen

**قبل از تغییر:**
```typescript
// فقط از URL پارامتر استفاده می‌کرد
const params = getUrlParams();
if (!params.id || !params.name) {
  setScreen('error');
}
```

**بعد از تغییر:**
```typescript
// اگر name در URL نبود، از DB می‌خواند
if (!params.name) {
  const user = await getUserById(params.id);
  setVisitorName(user.userName);
}
```

### 2. src/services/api.ts
**تغییرات:**
- اضافه شدن `saveUser()` - ذخیره کاربر
- اضافه شدن `getUserById()` - دریافت اطلاعات کاربر

**کد جدید:**
```typescript
export async function saveUser(userId: string, userName: string)
export async function getUserById(userId: string)
```

### 3. src/components/ErrorScreen.tsx
**تغییرات:**
- اضافه شدن لینک به صفحه `/setup`
- بهبود پیام خطا

**قبل:**
```
لینک باید شامل شناسه و اسم تو باشه
```

**بعد:**
```
لینک باید شامل شناسه (ID) تو باشه
برای ساخت لینک اختصاصی به /setup برو
```

### 4. README.md
**تغییرات:**
- آپدیت بخش Features
- اضافه شدن توضیحات Setup
- آپدیت بخش Usage

---

## 🗄️ تغییرات دیتابیس

### جدول جدید: users

```sql
CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id TEXT NOT NULL UNIQUE,
    user_name TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
```

**Index‌ها:**
- `idx_users_user_id` - بر روی user_id
- `idx_users_created_at` - بر روی created_at

---

## 🎯 نحوه کار سیستم جدید

### فلو قبلی:
```
کاربر → لینک با name → App → نمایش
```

### فلو جدید:
```
Admin → Setup → ذخیره در DB
                   ↓
         لینک بدون name
                   ↓
کاربر → باز کردن → App → fetch از DB → نمایش
```

---

## 📊 مقایسه قبل و بعد

### قبل:
```
URL: /?id=1&name=الینا
- نام در URL
- لینک بلند
- نام ثابت
```

### بعد:
```
URL: /?id=1
- نام در DB
- لینک کوتاه
- نام قابل تغییر
```

---

## ✅ ویژگی‌های جدید

1. **صفحه Setup** (`/setup`)
   - فرم ساده برای ورود ID و نام
   - ساخت خودکار لینک
   - دکمه کپی یک‌کلیکه
   - انیمیشن‌های زیبا

2. **API جدید**
   - POST /api/users - ذخیره کاربر
   - GET /api/users/:id - دریافت کاربر
   - پشتیبانی از update (اگر user_id تکراری باشد)

3. **Loading State**
   - نمایش انیمیشن هنگام fetch کردن نام
   - تجربه کاربری بهتر

4. **Backward Compatibility**
   - لینک‌های قدیمی همچنان کار می‌کنند
   - هیچ breaking change نیست

---

## 🚀 مراحل دیپلوی

### 1. اعمال مایگریشن جدید:
```bash
wrangler d1 migrations apply pink-romance-db
```

### 2. بیلد:
```bash
npm run build
```

### 3. دیپلوی:
```bash
wrangler pages deploy dist --project-name=pink-romance
```

### 4. تست:
```bash
# تست Setup
https://your-domain.com/setup

# تست لینک جدید
https://your-domain.com/?id=1

# تست لینک قدیمی
https://your-domain.com/?id=1&name=test
```

---

## 🔍 نکات مهم

### ⚠️ قبل از دیپلوی:
1. حتماً مایگریشن را اجرا کنید
2. D1 binding را چک کنید
3. تست محلی انجام دهید

### ✅ بعد از دیپلوی:
1. تست صفحه Setup
2. ساخت یک لینک تستی
3. بررسی Admin Dashboard

### 🐛 اگر مشکلی پیش آمد:
```bash
# چک کردن جدول users
wrangler d1 execute pink-romance-db --command "SELECT * FROM users"

# چک کردن schema
wrangler d1 execute pink-romance-db --command "SELECT name FROM sqlite_master WHERE type='table'"
```

---

## 📈 آمار Build

**قبل از تغییرات:**
- Modules: 1660
- Bundle: 278.88 KB (89.31 KB gzipped)

**بعد از تغییرات:**
- Modules: 1661 (+1)
- Bundle: 285.04 KB (90.41 KB gzipped)

**افزایش:** ~6 KB (1.1 KB gzipped) ✅ قابل قبول!

---

## 🎉 جمع‌بندی

### چه چیزی اضافه شد؟
✅ صفحه Setup برای ساخت لینک  
✅ API برای مدیریت کاربران  
✅ جدول users در دیتابیس  
✅ Loading state برای fetch نام  
✅ مستندات کامل فارسی و انگلیسی  

### چه چیزی تغییر کرد؟
✅ App.tsx برای پشتیبانی از Setup  
✅ API service برای کاربران  
✅ Error screen با لینک به Setup  
✅ README با توضیحات جدید  

### چه چیزی حذف نشد؟
✅ تمام قابلیت‌های قبلی سالم هستند  
✅ لینک‌های قدیمی کار می‌کنند  
✅ هیچ breaking change وجود ندارد  

---

## 📞 سوالات متداول

**Q: آیا باید تمام لینک‌های قدیمی را تغییر دهم؟**  
A: خیر! لینک‌های قدیمی همچنان کار می‌کنند.

**Q: می‌توانم نام را بعداً تغییر دهم؟**  
A: بله! به Setup بروید و همان ID را با نام جدید وارد کنید.

**Q: آیا ID‌ها باید unique باشند؟**  
A: بله، هر ID فقط یک بار در جدول users ذخیره می‌شود.

**Q: اگر ID تکراری وارد کنم چه می‌شود؟**  
A: نام آپدیت می‌شود (UPDATE به جای INSERT).

---

ساخته شده با 💗 | دسامبر ۲، ۲۰۲۴
