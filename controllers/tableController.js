const db = require("../database/database");

// Add Table
exports.addTable = (req, res) => {

    const { table_number, seats, status } = req.body;

    const sql = `
        INSERT INTO restaurant_tables
        (table_number, seats, status)
        VALUES (?, ?, ?)
    `;

    db.run(
        sql,
        [table_number, seats, status || "Available"],
        function(err){

            if(err){
                return res.status(500).json({
                    error: err.message
                });
            }

            res.status(201).json({
                message:"Table Added Successfully",
                id:this.lastID
            });

        });

};


// Get All Tables
exports.getTables = (req,res)=>{

    db.all(
        "SELECT * FROM restaurant_tables",
        [],
        (err,rows)=>{

            if(err){

                return res.status(500).json({
                    error:err.message
                });

            }

            res.json(rows);

        });

};


// Update Table
exports.updateTable=(req,res)=>{

    const{id}=req.params;

    const{
        table_number,
        seats,
        status
    }=req.body;

    const sql=`
        UPDATE restaurant_tables
        SET
        table_number=?,
        seats=?,
        status=?
        WHERE id=?
    `;

    db.run(
        sql,
        [
            table_number,
            seats,
            status,
            id
        ],
        function(err){

            if(err){

                return res.status(500).json({
                    error:err.message
                });

            }

            if(this.changes===0){

                return res.status(404).json({
                    message:"Table Not Found"
                });

            }

            res.json({
                message:"Table Updated Successfully"
            });

        });

};


// Delete Table
exports.deleteTable=(req,res)=>{

    const{id}=req.params;

    db.run(
        "DELETE FROM restaurant_tables WHERE id=?",
        [id],
        function(err){

            if(err){

                return res.status(500).json({
                    error:err.message
                });

            }

            if(this.changes===0){

                return res.status(404).json({
                    message:"Table Not Found"
                });

            }

            res.json({
                message:"Table Deleted Successfully"
            });

        });

};