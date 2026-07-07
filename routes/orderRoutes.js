const express = require("express");

const router = express.Router();

const {

    placeOrder,
    getOrders,
    updateOrder,
    deleteOrder

} = require("../controllers/orderController");

router.post("/", placeOrder);

router.get("/", getOrders);

router.put("/:id", updateOrder);

router.delete("/:id", deleteOrder);

module.exports = router;