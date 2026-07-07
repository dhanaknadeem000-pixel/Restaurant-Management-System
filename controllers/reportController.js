const db = require("../database/database");

// Dashboard Summary
exports.getDashboard = (req, res) => {

    const dashboard = {};

    db.get(
        "SELECT COUNT(*) AS total_menu FROM menu",
        [],
        (err, menu) => {

            if (err) return res.status(500).json({ error: err.message });

            dashboard.total_menu = menu.total_menu;

            db.get(
                "SELECT COUNT(*) AS total_orders FROM orders",
                [],
                (err, orders) => {

                    dashboard.total_orders = orders.total_orders;

                    db.get(
                        "SELECT COUNT(*) AS total_tables FROM restaurant_tables",
                        [],
                        (err, tables) => {

                            dashboard.total_tables = tables.total_tables;

                            db.get(
                                "SELECT COUNT(*) AS total_reservations FROM reservations",
                                [],
                                (err, reservations) => {

                                    dashboard.total_reservations = reservations.total_reservations;

                                    res.json(dashboard);

                                });

                        });

                });

        });

};


// Daily Sales
exports.getDailySales = (req, res) => {

    db.get(
        "SELECT SUM(total) AS sales FROM orders WHERE status='Completed'",
        [],
        (err, row) => {

            if (err)
                return res.status(500).json({
                    error: err.message
                });

            res.json({
                total_sales: row.sales || 0
            });

        });

};


// Low Stock
exports.getLowStock = (req, res) => {

    db.all(
        "SELECT * FROM inventory WHERE quantity<=5",
        [],
        (err, rows) => {

            if (err)
                return res.status(500).json({
                    error: err.message
                });

            res.json(rows);

        });

};


// Available Tables
exports.getAvailableTables = (req, res) => {

    db.all(
        "SELECT * FROM restaurant_tables WHERE status='Available'",
        [],
        (err, rows) => {

            if (err)
                return res.status(500).json({
                    error: err.message
                });

            res.json(rows);

        });

};