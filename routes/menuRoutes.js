const express = require("express");

const router = express.Router();

const {

    addMenuItem,
    getAllMenu,
    updateMenuItem,
    deleteMenuItem

} = require("../controllers/menuController");

router.post("/", addMenuItem);

router.get("/", getAllMenu);

router.put("/:id", updateMenuItem);

router.delete("/:id", deleteMenuItem);

module.exports = router;