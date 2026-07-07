const db = require("../database/database");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const SECRET = "restaurant_secret_key";

exports.login = (req, res) => {

    const { username, password } = req.body;

    db.get(
        "SELECT * FROM admin WHERE username=?",
        [username],
        async (err, user) => {

            if (err)
                return res.status(500).json({ error: err.message });

            if (!user)
                return res.status(401).json({
                    message: "Invalid Username"
                });

            const match = await bcrypt.compare(password, user.password);

            if (!match)
                return res.status(401).json({
                    message: "Invalid Password"
                });

            const token = jwt.sign(
                {
                    id: user.id,
                    username: user.username
                },
                SECRET,
                {
                    expiresIn: "24h"
                }
            );

            res.json({

                message: "Login Successful",

                token

            });

        });

};