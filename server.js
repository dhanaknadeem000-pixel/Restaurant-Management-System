const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const menuRoutes = require("./routes/menuRoutes");
const inventoryRoutes = require("./routes/inventoryRoutes");
const tableRoutes=require("./routes/tableRoutes");
const reservationRoutes = require("./routes/reservationRoutes");
const orderRoutes = require("./routes/orderRoutes");
const reportRoutes = require("./routes/reportRoutes");
const authRoutes = require("./routes/authRoutes");
// Load .env
dotenv.config();

// SQLite Database
require("./database/database");
require("./database/initDB");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/menu", menuRoutes);
app.use("/api/inventory", inventoryRoutes);
app.use("/api/tables",tableRoutes);
app.use("/api/reservations", reservationRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/auth", authRoutes);

app.get("/health", (req, res) => {
    res.json({
        success: true,
        status: "Server Running",
        database: "SQLite Connected"
    });
});
// Test Route
app.get("/", (req, res) => {
    res.send("🍽️ Restaurant Management API Running...");
});

const PORT = process.env.PORT || 5000;
// 404 Route
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "API Route Not Found"
    });
});

// Global Error Handler
app.use((err, req, res, next) => {
    console.error(err);

    res.status(500).json({
        success: false,
        message: "Internal Server Error"
    });
});
app.listen(PORT, () => {
    console.log(`🚀 Server Running on Port ${PORT}`);
});