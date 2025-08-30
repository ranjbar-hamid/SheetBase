# Google Sheets Database (Apps Script)

This project provides a **`DataManager`** class that allows you to use **Google Sheets** as a simple database.  
It is written in **Google Apps Script** and supports basic **CRUD** operations (Create, Read, Update, Delete).

---

### 📌 Features
- Use Google Sheets as a database  
- Fetch data as an array of objects  
- Find records by index  
- Insert new records  
- Update existing records  
- Delete rows  

---

### 🚀 Usage
```javascript
function testDB() {
  const db = new DataManager("Users");

  // Insert
  db.Insert({ name: "John", email: "john@test.com", age: 30 });

  // Get all data
  const users = db.GetData();
  Logger.log(users);

  // Update
  db.Update(2, { age: 31 });

  // Delete
  db.Delete(3);
}
```

---

### 📖 Notes
- The **`i`** column is automatically generated to hold the row index.  
- Indexes start from **2** (because row 1 is the header).  
- Deleting will completely remove the row from the sheet.  

---

## 📜 License
Released under the **MIT License**.  
