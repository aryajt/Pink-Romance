# ✅ راهنمای دیپلوی Cloudflare Pages - تصحیح شده

## ⚠️ مهم: wrangler.jsonc حذف شد!

فایل `wrangler.jsonc` برای Cloudflare Workers است، نه Pages!  
حالا از `wrangler.toml` برای Pages استفاده می‌شود.

---

## 🚀 دیپلوی صحیح

### مرحله ۱: ساخت دیتابیس

```bash
wrangler login
wrangler d1 create pink-romance-db
```

خروجی:
```
database_id: "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
```

**این ID را یادداشت کنید!**

### مرحله ۲: اعمال مایگریشن‌ها

```bash
wrangler d1 migrations apply pink-romance-db --remote
```

تایید کنید:
```bash
wrangler d1 execute pink-romance-db --remote \
  --command "SELECT name FROM sqlite_master WHERE type='table'"
```

باید ببینید:
- visits
- click_events  
- answers
- date_submissions
- users

### مرحله ۳: بیلد

```bash
npm run build
```

### مرحله ۴: دیپلوی به Pages

#### گزینه A: از طریق Git (پیشنهادی)

1. کد را به GitHub/GitLab push کنید
2. به Cloudflare Dashboard بروید
3. Workers & Pages > Create application > Pages > Connect to Git
4. مخزن را انتخاب کنید
5. تنظیمات:
   - Framework preset: `None`
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Root directory: `/`
6. Add environment variables (Optional):
   - Name: `NODE_VERSION`
   - Value: `18`
7. Save and Deploy

#### گزینه B: Direct Upload

```bash
wrangler pages deploy dist --project-name=pink-romance
```

### مرحله ۵: تنظیم D1 Binding (بسیار مهم!)

1. به Cloudflare Dashboard بروید
2. Workers & Pages > pink-romance
3. Settings > Functions
4. Scroll to "D1 database bindings"
5. Add binding:
   - Variable name: `DB`
   - D1 database: `pink-romance-db`
6. **Save**
7. **Redeploy**: Deployments > Retry deployment

### مرحله ۶: تست

1. **تست Setup**:
   ```
   https://pink-romance.pages.dev/setup
   ```

2. **تست لینک**:
   ```
   https://pink-romance.pages.dev/?id=1
   ```

3. **تست Admin**:
   ```
   https://pink-romance.pages.dev/report
   ```

---

## 📝 تغییرات مهم

### ❌ حذف شد:
- `wrangler.jsonc` (برای Workers بود)
- Reference به `YOUR_DATABASE_ID_HERE`

### ✅ اضافه شد:
- `wrangler.toml` (برای Pages)
- ES Module format برای همه Functions
- Type definitions صحیح

### 🔧 فرمت Functions تغییر کرد:

**قبل (اشتباه):**
```typescript
export async function onRequest(context: any) {
  // ...
}
```

**حالا (صحیح):**
```typescript
import type { PagesFunction, Env } from './types';

export const onRequest: PagesFunction<Env> = async (context) => {
  // ...
};
```

---

## 🐛 خطاهای رایج

### خطا: "requires ES module format"
✅ **حل شد!** همه Functions به ES Module تبدیل شدند.

### خطا: "Database not found"
```bash
# اعمال مایگریشن
wrangler d1 migrations apply pink-romance-db --remote

# چک کردن
wrangler d1 execute pink-romance-db --remote \
  --command "SELECT COUNT(*) FROM visits"
```

### خطا: "Binding 'DB' not found"
1. Settings > Functions > D1 database bindings
2. Add: Variable = `DB`, Database = `pink-romance-db`
3. Redeploy

---

## 🧪 تست محلی

برای تست محلی با D1:

```bash
# مایگریشن محلی
wrangler d1 migrations apply pink-romance-db --local

# Dev server با D1
npm run build
wrangler pages dev dist --d1 DB=pink-romance-db
```

---

## ✅ چک‌لیست دیپلوی

قبل:
- [x] wrangler.jsonc حذف شد
- [x] wrangler.toml ساخته شد
- [x] همه Functions به ES Module تبدیل شدند
- [x] Build موفق: `npm run build`

حین دیپلوی:
- [ ] دیتابیس ساخته شد
- [ ] مایگریشن‌ها اعمال شدند (--remote)
- [ ] Build موفق شد
- [ ] دیپلوی انجام شد

بعد:
- [ ] D1 binding اضافه شد
- [ ] Redeploy انجام شد
- [ ] /setup تست شد
- [ ] /?id=1 تست شد
- [ ] /report تست شد

---

## 📊 Build Status

```
✅ TypeScript: موفق
✅ Vite Build: موفق  
✅ ES Modules: تبدیل شد
✅ Exit Code: 0
```

---

## 🎉 آماده!

پروژه حالا با فرمت صحیح Cloudflare Pages آماده است:

```bash
# دیپلوی
wrangler pages deploy dist --project-name=pink-romance

# یا از Git
git push
# و بگذارید Cloudflare build کند
```

**یادت نباشد D1 binding را اضافه کنی!** 💡
