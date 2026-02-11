# داشبورد مدیریت فروشگاه - Persian E-Commerce Admin Dashboard

یک داشبورد مدیریتی حرفه‌ای و کاملاً فارسی (RTL) برای مدیریت فروشگاه آنلاین با React 18 + TypeScript + Tailwind CSS.

## ✨ ویژگی‌ها

- ✅ **RTL کامل** - پشتیبانی کامل از راست‌چین و فونت فارسی (Vazirmatn)
- ✅ **Dark/Light Mode** - تغییر تم با یک کلیک
- ✅ **Mobile-First** - طراحی کاملاً واکنش‌گرا برای موبایل
- ✅ **TypeScript Strict** - تایپ‌های دقیق و بدون خطا
- ✅ **Lazy Loading** - بارگذاری بهینه صفحات
- ✅ **Error Boundaries** - مدیریت خطاها
- ✅ **Rich Text Editor** - ادیتور حرفه‌ای TipTap برای بلاگ
- ✅ **آماده اتصال به MySQL** - ساختار کامل API برای بک‌اند

## 🚀 نصب و راه‌اندازی

```bash
# نصب وابستگی‌ها
npm install

# اجرای پروژه در حالت توسعه
npm run dev

# ساخت برای production
npm run build
```

## 📁 ساختار پروژه

```
src/
├── app/              # Routing و App اصلی
├── components/       # کامپوننت‌های UI و Shared
│   ├── ui/          # کامپوننت‌های پایه (Button, Card, Input, ...)
│   ├── shared/      # Navbar, Sidebar, ErrorBoundary
│   └── dashboard/   # کامپوننت‌های داشبورد
├── layouts/          # Layoutهای Admin و Auth
├── modules/          # ماژول‌های اصلی (products, orders, blog, ...)
├── pages/            # صفحات اصلی
├── hooks/            # Custom hooks
├── store/            # Zustand state management
├── services/         # API services و Mock data
│   ├── api/         # لایه API برای اتصال به MySQL
│   └── mock/        # داده‌های تستی (اختیاری)
├── types/            # TypeScript interfaces
└── utils/            # توابع کمکی
```

## 🔌 اتصال به بک‌اند MySQL

پروژه کاملاً آماده اتصال به بک‌اند است. برای راه‌اندازی:

1. فایل `.env` را از `.env.example` کپی کنید:
   ```bash
   cp .env.example .env
   ```

2. آدرس API بک‌اند را تنظیم کنید:
   ```
   VITE_API_BASE_URL=http://localhost:3000/api
   ```

3. APIهای REST را مطابق با `API_INTEGRATION.md` پیاده‌سازی کنید.

4. در صفحات، داده‌ها به صورت خودکار از API دریافت می‌شوند.

## 📱 صفحات و ماژول‌ها

### داشبورد
- نمای کلی فروش (کارت‌های آماری، نمودار فروش)
- لیست سفارش‌های اخیر

### مدیریت محصولات
- CRUD کامل محصولات
- آپلود تصویر محصول
- مدیریت موجودی و وضعیت

### مدیریت سفارش‌ها
- مشاهده و مدیریت سفارش‌ها
- خروجی CSV
- مشاهده فاکتور

### مدیریت کاربران
- لیست ادمین‌ها و مشتریان
- تغییر نقش ادمین‌ها
- مشاهده سفارش‌های هر مشتری

### بلاگ و مقالات
- ادیتور حرفه‌ای TipTap
- درج تصویر در متن
- مدیریت تگ‌ها
- خروجی HTML برای سایت اصلی

### مدیریت دسته‌بندی‌ها
- CRUD دسته‌بندی محصولات

### کتابخانه رسانه
- آپلود و مدیریت تصاویر

## 🎨 تکنولوژی‌ها

- **React 18** - با Hooks و Lazy Loading
- **TypeScript** - Strict mode
- **Vite** - Build tool سریع
- **Tailwind CSS** - با RTL plugin
- **Zustand** - State management سبک
- **React Router** - Routing
- **TipTap** - Rich Text Editor
- **Recharts** - نمودارها
- **Lucide React** - آیکون‌ها

## 📝 Scripts

```bash
npm run dev      # اجرای توسعه
npm run build    # ساخت production
npm run preview  # پیش‌نمایش build
npm run lint     # بررسی کد
npm run format   # فرمت کردن کد
```

## 🔐 سیستم دسترسی

- **SUPER_ADMIN**: دسترسی کامل به همه بخش‌ها
- **ADMIN**: دسترسی به محصولات، سفارش‌ها (بدون مدیریت کاربران)
- **EDITOR**: فقط دسترسی به بلاگ و رسانه

## 📄 License

این پروژه برای استفاده شخصی و تجاری آزاد است.

---

**نکته**: این پروژه فقط فرانت‌اند است. برای استفاده کامل، باید بک‌اند MySQL خود را راه‌اندازی کنید (راهنمای کامل در `API_INTEGRATION.md`).
