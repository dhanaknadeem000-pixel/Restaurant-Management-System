const db = require("./database");

// Menu Table
db.run(`
CREATE TABLE IF NOT EXISTS menu (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    price REAL NOT NULL,
    available INTEGER DEFAULT 1
)
`);

// Inventory Table
db.run(`
CREATE TABLE IF NOT EXISTS inventory (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    item_name TEXT NOT NULL,
    quantity INTEGER NOT NULL,
    unit TEXT NOT NULL
)
`);

// Restaurant Tables
db.run(`
CREATE TABLE IF NOT EXISTS restaurant_tables (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    table_number INTEGER UNIQUE,
    seats INTEGER,
    status TEXT DEFAULT 'Available'
)
`);

// Reservations
db.run(`
CREATE TABLE IF NOT EXISTS reservations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    customer_name TEXT,
    phone TEXT,
    table_id INTEGER,
    reservation_time TEXT,
    FOREIGN KEY(table_id) REFERENCES restaurant_tables(id)
)
`);

// Orders
db.run(`
CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    customer_name TEXT,
    menu_item_id INTEGER,
    quantity INTEGER,
    total REAL,
    status TEXT DEFAULT 'Pending',
    FOREIGN KEY(menu_item_id) REFERENCES menu(id)
)
`);

console.log("✅ All Database Tables Created");