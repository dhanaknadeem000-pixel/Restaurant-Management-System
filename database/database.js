const sqlite3 = require("sqlite3").verbose();
const path = require("path");

// Database file path
const dbPath = path.join(__dirname, "restaurant.db");

// Create/Open Database
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error("❌ Database Connection Failed:", err.message);
    } else {
        console.log("✅ SQLite Database Connected");
    }
});
db.run(`
CREATE TABLE IF NOT EXISTS admin (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    password TEXT
)
`);
module.exports = db;
const bcrypt = require("bcryptjs");

const password = bcrypt.hashSync("admin123", 10);

db.get("SELECT * FROM admin WHERE username = ?", ["admin"], (err, row) => {

    if (!row) {

        db.run(
            "INSERT INTO admin(username,password) VALUES(?,?)",
            ["admin", password]
        );

        console.log("Default Admin Created");
    }

});