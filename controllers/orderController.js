const db = require("../database/database");

// Place Order
exports.placeOrder = (req, res) => {

    const {
        customer_name,
        menu_item_id,
        quantity
    } = req.body;

    // Find Menu Item
    db.get(
        "SELECT * FROM menu WHERE id=?",
        [menu_item_id],
        (err, menu) => {

            if (err)
                return res.status(500).json({ error: err.message });

            if (!menu)
                return res.status(404).json({
                    message: "Menu Item Not Found"
                });

            // Find Inventory using menu name
            db.get(
                "SELECT * FROM inventory WHERE item_name=?",
                [menu.name],
                (err, stock) => {

                    if (err)
                        return res.status(500).json({
                            error: err.message
                        });

                    if (!stock) {
                        return res.status(404).json({
                            message: "Inventory Item Not Found"
                        });
                    }

                    // Check Stock
                    if (stock.quantity < quantity) {

                        return res.status(400).json({
                            message: "Not Enough Stock"
                        });

                    }

                    const total = menu.price * quantity;

                    // Insert Order
                    db.run(
                        `
                        INSERT INTO orders
                        (
                            customer_name,
                            menu_item_id,
                            quantity,
                            total,
                            status
                        )
                        VALUES
                        (?,?,?,?,?)
                        `,
                        [
                            customer_name,
                            menu_item_id,
                            quantity,
                            total,
                            "Pending"
                        ],
                        function (err) {

                            if (err)
                                return res.status(500).json({
                                    error: err.message
                                });

                            // Update Inventory
                            db.run(
                                `
                                UPDATE inventory
                                SET quantity = quantity - ?
                                WHERE id = ?
                                `,
                                [
                                    quantity,
                                    stock.id
                                ]
                            );

                            res.status(201).json({

                                message: "Order Placed Successfully",

                                order_id: this.lastID,

                                total_bill: total,

                                remaining_stock:
                                    stock.quantity - quantity

                            });

                        });

                });

        });

};
    

// Get Orders
exports.getOrders = (req, res) => {

    const sql = `
    SELECT
    orders.*,
    menu.name AS menu_item
    FROM orders
    JOIN menu
    ON orders.menu_item_id = menu.id
    `;

    db.all(sql, [], (err, rows) => {

        if (err)
            return res.status(500).json({
                error: err.message
            });

        res.json(rows);

    });

};


// Update Order Status
exports.updateOrder = (req, res) => {

    const { id } = req.params;

    const { status } = req.body;

    db.run(
        `
        UPDATE orders
        SET status=?
        WHERE id=?
        `,
        [status, id],
        function (err) {

            if (err)
                return res.status(500).json({
                    error: err.message
                });

            if (this.changes === 0)
                return res.status(404).json({
                    message: "Order Not Found"
                });

            res.json({
                message: "Order Updated Successfully"
            });

        });

};


// Delete Order
exports.deleteOrder = (req, res) => {

    const { id } = req.params;

    db.run(
        "DELETE FROM orders WHERE id=?",
        [id],
        function (err) {

            if (err)
                return res.status(500).json({
                    error: err.message
                });

            if (this.changes === 0)
                return res.status(404).json({
                    message: "Order Not Found"
                });

            res.json({
                message: "Order Deleted Successfully"
            });

        });

};