const db = require("../database/database");

// Create Reservation
exports.addReservation = (req, res) => {

    const {
        customer_name,
        phone,
        table_id,
        reservation_time
    } = req.body;

    // Check table status
    db.get(
        "SELECT * FROM restaurant_tables WHERE id=?",
        [table_id],
        (err, table) => {

            if (err) {
                return res.status(500).json({ error: err.message });
            }

            if (!table) {
                return res.status(404).json({
                    message: "Table not found"
                });
            }

            if (table.status === "Reserved") {
                return res.status(400).json({
                    message: "Table is already reserved"
                });
            }

            // Insert reservation
            db.run(
                `INSERT INTO reservations
                (customer_name, phone, table_id, reservation_time)
                VALUES (?,?,?,?)`,
                [
                    customer_name,
                    phone,
                    table_id,
                    reservation_time
                ],
                function (err) {

                    if (err) {
                        return res.status(500).json({
                            error: err.message
                        });
                    }

                    // Update table status
                    db.run(
                        "UPDATE restaurant_tables SET status='Reserved' WHERE id=?",
                        [table_id]
                    );

                    res.status(201).json({
                        message: "Reservation created successfully",
                        id: this.lastID
                    });

                }
            );

        }
    );

};


// Get All Reservations
exports.getReservations = (req, res) => {

    const sql = `
    SELECT
        reservations.*,
        restaurant_tables.table_number
    FROM reservations
    JOIN restaurant_tables
    ON reservations.table_id = restaurant_tables.id
    `;

    db.all(sql, [], (err, rows) => {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        res.json(rows);

    });

};


// Update Reservation
exports.updateReservation = (req, res) => {

    const { id } = req.params;

    const {
        customer_name,
        phone,
        reservation_time
    } = req.body;

    db.run(
        `
        UPDATE reservations
        SET
        customer_name=?,
        phone=?,
        reservation_time=?
        WHERE id=?
        `,
        [
            customer_name,
            phone,
            reservation_time,
            id
        ],
        function (err) {

            if (err) {
                return res.status(500).json({
                    error: err.message
                });
            }

            if (this.changes === 0) {
                return res.status(404).json({
                    message: "Reservation not found"
                });
            }

            res.json({
                message: "Reservation updated successfully"
            });

        });

};


// Delete Reservation
exports.deleteReservation = (req, res) => {

    const { id } = req.params;

    // Find reservation first
    db.get(
        "SELECT table_id FROM reservations WHERE id=?",
        [id],
        (err, reservation) => {

            if (err) {
                return res.status(500).json({
                    error: err.message
                });
            }

            if (!reservation) {
                return res.status(404).json({
                    message: "Reservation not found"
                });
            }

            // Delete reservation
            db.run(
                "DELETE FROM reservations WHERE id=?",
                [id],
                function (err) {

                    if (err) {
                        return res.status(500).json({
                            error: err.message
                        });
                    }

                    // Free table
                    db.run(
                        "UPDATE restaurant_tables SET status='Available' WHERE id=?",
                        [reservation.table_id]
                    );

                    res.json({
                        message: "Reservation cancelled successfully"
                    });

                }
            );

        }
    );

};