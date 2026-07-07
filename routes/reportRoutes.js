const express = require("express");

const router = express.Router();

const {

    getDashboard,
    getDailySales,
    getLowStock,
    getAvailableTables

} = require("../controllers/reportController");

router.get("/dashboard", getDashboard);

router.get("/sales", getDailySales);

router.get("/stock", getLowStock);

router.get("/tables", getAvailableTables);

module.exports = router;