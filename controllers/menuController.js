const db = require("../database/database");

// Add Menu Item
exports.addMenuItem = (req, res) => {
    const { name, category, price, available } = req.body;

    const sql = `
        INSERT INTO menu (name, category, price, available)
        VALUES (?, ?, ?, ?)
    `;

    db.run(
        sql,
        [name, category, price, available ?? 1],
        function (err) {
            if (err) {
                return res.status(500).json({ error: err.message });
            }

            res.status(201).json({
                message: "Menu item added successfully",
                id: this.lastID
            });
        }
    );
};

// Get All Menu Items
exports.getAllMenu = (req, res) => {
    db.all("SELECT * FROM menu", [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.json(rows);
    });
};
// Update Menu Item
exports.updateMenuItem = (req, res) => {
    const { id } = req.params;
    const { name, category, price, available } = req.body;

    const sql = `
        UPDATE menu
        SET name = ?, category = ?, price = ?, available = ?
        WHERE id = ?
    `;

    db.run(sql, [name, category, price, available, id], function (err) {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        if (this.changes === 0) {
            return res.status(404).json({
                message: "Menu item not found"
            });
        }

        res.json({
            message: "Menu item updated successfully"
        });

    });

};


// Delete Menu Item
exports.deleteMenuItem = (req, res) => {

    const { id } = req.params;

    db.run("DELETE FROM menu WHERE id = ?", [id], function (err) {

        if (err) {

            return res.status(500).json({
                error: err.message
            });

        }

        if (this.changes === 0) {

            return res.status(404).json({
                message: "Menu item not found"
            });

        }

        res.json({
            message: "Menu item deleted successfully"
        });

    });

};