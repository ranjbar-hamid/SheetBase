# Google Sheets Database (Apps Script)

این پروژه یک کلاس به نام **`DataManager`** ارائه می‌دهد که امکان استفاده از **Google Sheets** به عنوان پایگاه داده را فراهم می‌کند.  
این کد با **Google Apps Script** نوشته شده و می‌تواند عملیات **CRUD** (ایجاد، خواندن، بروزرسانی، حذف) را روی شیت‌ها انجام دهد.

---

### 📌 ویژگی‌ها
- دریافت داده‌ها به صورت آرایه‌ای از آبجکت‌ها  
- پیدا کردن رکورد با استفاده از ایندکس  
- درج (Insert) داده جدید در شیت  
- بروزرسانی (Update) رکورد  
- حذف (Delete) رکورد  

---

### 🚀 نحوه استفاده
```javascript
function testDB() {
  const db = new DataManager("Users");

  // Insert
  db.Insert({ name: "Ali", email: "ali@test.com", age: 25 });

  // Get all data
  const users = db.GetData();
  Logger.log(users);

  // Update
  db.Update(2, { age: 26 });

  // Delete
  db.Delete(3);
}
```

---

### 📖 نکات
- ستون **`i`** همیشه شماره ردیف را نگه می‌دارد.  
- اندیس‌ها از 2 شروع می‌شوند (به خاطر هدر).  
- عملیات حذف به صورت کامل ردیف را پاک می‌کند.  

---

## 📜 لایسنس
انتشار تحت **MIT License**.  
