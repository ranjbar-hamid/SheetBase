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