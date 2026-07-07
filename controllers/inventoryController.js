const db = require("../database/database");

// Add Inventory Item
exports.addInventory = (req, res) => {
    const { item_name, quantity, unit } = req.body;

    const sql = `
        INSERT INTO inventory (item_name, quantity, unit)
        VALUES (?, ?, ?)
    `;

    db.run(sql, [item_name, quantity, unit], function (err) {

        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.status(201).json({
            message: "Inventory item added successfully",
            id: this.lastID
        });

    });
};

// Get All Inventory
exports.getInventory = (req, res) => {

    db.all("SELECT * FROM inventory", [], (err, rows) => {

        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.json(rows);

    });

};

// Update Inventory
exports.updateInventory = (req, res) => {

    const { id } = req.params;
    const { item_name, quantity, unit } = req.body;

    const sql = `
        UPDATE inventory
        SET item_name=?, quantity=?, unit=?
        WHERE id=?
    `;

    db.run(sql, [item_name, quantity, unit, id], function (err) {

        if (err) {
            return res.status(500).json({ error: err.message });
        }

        if (this.changes === 0) {
            return res.status(404).json({
                message: "Inventory item not found"
            });
        }

        res.json({
            message: "Inventory updated successfully"
        });

    });

};

// Delete Inventory
exports.deleteInventory = (req, res) => {

    const { id } = req.params;

    db.run("DELETE FROM inventory WHERE id=?", [id], function (err) {

        if (err) {
            return res.status(500).json({ error: err.message });
        }

        if (this.changes === 0) {
            return res.status(404).json({
                message: "Inventory item not found"
            });
        }

        res.json({
            message: "Inventory deleted successfully"
        });

    });

};