# راهنمای اتصال به بک‌اند MySQL

این پروژه کاملاً آماده اتصال به بک‌اند MySQL است. فقط کافی است APIهای REST مطابق با این مستندات پیاده‌سازی کنید.

## 📋 ساختار API مورد نیاز

### 1. Products (محصولات)

#### `GET /api/products`
دریافت لیست محصولات

**Query Parameters:**
- `page` (optional): شماره صفحه
- `limit` (optional): تعداد در هر صفحه
- `categoryId` (optional): فیلتر بر اساس دسته‌بندی
- `search` (optional): جستجو در نام/توضیحات

**Response:**
```json
[
  {
    "id": "string",
    "name": "string",
    "price": 0,
    "description": "string",
    "imageUrl": "string | null",
    "categoryId": "string",
    "category": { "id": "string", "name": "string" },
    "stock": 0,
    "isActive": true,
    "createdAt": "2025-02-11T...",
    "updatedAt": "2025-02-11T..."
  }
]
```

#### `GET /api/products/:id`
دریافت یک محصول

#### `POST /api/products`
ایجاد محصول جدید

**Body:**
```json
{
  "name": "string",
  "price": 0,
  "description": "string",
  "imageUrl": "string | null",
  "categoryId": "string",
  "stock": 0,
  "isActive": true
}
```

#### `PUT /api/products/:id`
ویرایش محصول

#### `DELETE /api/products/:id`
حذف محصول

---

### 2. Categories (دسته‌بندی‌ها)

#### `GET /api/categories`
دریافت لیست دسته‌بندی‌ها

**Response:**
```json
[
  {
    "id": "string",
    "name": "string",
    "slug": "string",
    "description": "string | null",
    "parentId": "string | null",
    "createdAt": "2025-02-11T...",
    "updatedAt": "2025-02-11T..."
  }
]
```

#### `POST /api/categories`
ایجاد دسته‌بندی

**Body:**
```json
{
  "name": "string",
  "slug": "string",
  "description": "string | null",
  "parentId": "string | null"
}
```

#### `PUT /api/categories/:id`
ویرایش دسته‌بندی

#### `DELETE /api/categories/:id`
حذف دسته‌بندی

---

### 3. Orders (سفارش‌ها)

#### `GET /api/orders`
دریافت لیست سفارش‌ها

**Query Parameters:**
- `page`, `limit`, `customerId`, `status`

**Response:**
```json
[
  {
    "id": "string",
    "customerId": "string",
    "customer": { "id": "string", "fullName": "string", "email": "string" },
    "items": [
      {
        "productId": "string",
        "quantity": 0,
        "price": 0,
        "product": { "id": "string", "name": "string" }
      }
    ],
    "totalAmount": 0,
    "status": "PENDING" | "PAID" | "SHIPPED" | "CANCELLED",
    "invoiceNumber": "string",
    "orderedAt": "2025-02-11T...",
    "createdAt": "2025-02-11T..."
  }
]
```

---

### 4. Users (کاربران)

#### `GET /api/users/admins`
دریافت لیست ادمین‌ها

#### `GET /api/users/customers`
دریافت لیست مشتریان

#### `PUT /api/users/:id/role`
تغییر نقش کاربر

**Body:**
```json
{
  "role": "SUPER_ADMIN" | "ADMIN" | "EDITOR"
}
```

---

### 5. Blog (مقالات)

#### `GET /api/blog`
دریافت لیست مقالات

**Query Parameters:**
- `page`, `limit`, `tag`

**Response:**
```json
[
  {
    "id": "string",
    "title": "string",
    "slug": "string",
    "coverImageUrl": "string | null",
    "tags": [{ "id": "string", "title": "string" }],
    "contentHtml": "string",
    "author": "string",
    "createdAt": "2025-02-11T..."
  }
]
```

#### `GET /api/blog/:slug`
دریافت مقاله بر اساس slug

#### `POST /api/blog`
ایجاد مقاله

**Body:**
```json
{
  "title": "string",
  "slug": "string",
  "coverImageUrl": "string | null",
  "tags": [{ "id": "string", "title": "string" }],
  "contentHtml": "string",
  "author": "string"
}
```

---

### 6. Media (رسانه)

#### `POST /api/media/upload`
آپلود فایل تصویر

**Content-Type:** `multipart/form-data`

**Form Data:**
- `file`: File
- `folder` (optional): string
- `alt` (optional): string

**Response:**
```json
{
  "id": "string",
  "url": "string"
}
```

#### `GET /api/media`
لیست رسانه‌ها

---

## 🔧 تنظیمات

1. فایل `.env` را از `.env.example` کپی کنید:
   ```bash
   cp .env.example .env
   ```

2. آدرس API بک‌اند را در `.env` تنظیم کنید:
   ```
   VITE_API_BASE_URL=http://localhost:3000/api
   ```

3. در بک‌اند خود، CORS را برای دامنه فرانت فعال کنید.

---

## 📝 نکات مهم

- تمام درخواست‌ها باید `Content-Type: application/json` داشته باشند (به جز آپلود فایل).
- برای احراز هویت، بعداً می‌توانید از Header `Authorization: Bearer <token>` استفاده کنید.
- در صورت خطا، پاسخ باید به این فرمت باشد:
  ```json
  {
    "message": "متن خطا",
    "errors": { "field": ["خطای فیلد"] }
  }
  ```

---

## ✅ تست

بعد از راه‌اندازی بک‌اند، می‌توانید با باز کردن داشبورد و رفتن به صفحه "محصولات"، تست کنید که آیا داده‌ها از API دریافت می‌شوند یا خیر.
