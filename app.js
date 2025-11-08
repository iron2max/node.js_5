// // const sqlite3 = require("sqlite3").verbose();

// const { Activity } = require("react");

// // // Connect to database (or create one)

// // let db = new sqlite3.Database("./database.db", (err) => {

// //     if (err) {

// //         console.error(err.message);

// //     }

// //     console.log("✅ Connected to SQLite database.");

// // });

// // // Create table if not exists

// // db.run(`CREATE TABLE IF NOT EXISTS students (

// // id INTEGER PRIMARY KEY AUTOINCREMENT,

// // name TEXT,

// // age INTEGER

// // )`);

// // // Insert a sample record (optional)

// // db.run(

// //     `INSERT INTO students(name, age) VALUES (?, ?)`,

// //     ["Arshia", 21],

// //     function (err) {

// //         if (err) {

// //             console.error("❌ Error inserting:", err.message);

// //         } else {

// //             console.log(`✅ Row inserted with ID: ${this.lastID}`);

// //         }

// //     }

// // );

// // // Select all records

// // db.all(`SELECT * FROM students`, [], (err, rows) => {

// //     if (err) {

// //         console.error("❌ Error selecting:", err.message);

// //     } else {

// //         console.log("📋 Students:", rows);

// //     }

// // });

// // // Close DB connection

// // db.close((err) => {

// //     if (err) {

// //         console.error(err.message);

// //     }

// //     console.log("🔒 Database connection closed.");

// // });

// // Activity 2

// const sqlite3 = require("sqlite3").verbose();

// // Connect to database

// let db = new sqlite3.Database("./database.db", (err) => {

// if (err) {

// console.error(err.message);

// }

// console.log("✅ Connected to SQLite database.");

// });

// // Drop table if exists

// db.run(`DROP TABLE IF EXISTS students`, (err) => {

// if (err) {

// console.error("❌ Error dropping table:", err.message);

// } else {

// console.log("🗑️ Table 'students' dropped successfully.");

// }

// });

// // Close DB connection

// db.close((err) => {

// if (err) {

// console.error(err.message);

// }

// console.log("🔒 Database connection closed.");

// });

// Activity Node.js lesson 5

const sqlite3 = require("sqlite3").verbose();

// Connect to database (or create one)
let db = new sqlite3.Database("./database.db", (err) => {
  if (err) {
    console.error(err.message);
  } else {
    console.log("✅ Connected to SQLite database.");
  }
});

// Create table if not exists
db.run(
  `CREATE TABLE IF NOT EXISTS students (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    age INTEGER
  )`,
  (err) => {
    if (err) {
      console.error("❌ Error creating table:", err.message);
    } else {
      console.log("✅ Table ready.");

      // Insert 5 sample records after table is ready
      const students = [
        ["Arshia", 21],
        ["Faaz", 19],
        ["Zara", 22],
        ["Rahil", 20],
        ["Aisha", 23],
      ];

      students.forEach((student) => {
        db.run(
          `INSERT INTO students(name, age) VALUES (?, ?)`,
          student,
          function (err) {
            if (err) {
              console.error("❌ Error inserting:", err.message);
            } else {
              console.log(`✅ Row inserted with ID: ${this.lastID}`);
            }
          }
        );
      });

      // Select all records after a small delay to ensure inserts are done
      setTimeout(() => {
        db.all(`SELECT * FROM students`, [], (err, rows) => {
          if (err) {
            console.error("❌ Error selecting:", err.message);
          } else {
            console.log("📋 Students:", rows);
          }

          // Close DB connection
          db.close((err) => {
            if (err) {
              console.error(err.message);
            } else {
              console.log("🔒 Database connection closed.");
            }
          });
        });
      }, 500);
    }
  }
);
