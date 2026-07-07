const express = require("express");

const router = express.Router();

const {
    addReservation,
    getReservations,
    updateReservation,
    deleteReservation
} = require("../controllers/reservationController");

router.post("/", addReservation);

router.get("/", getReservations);

router.put("/:id", updateReservation);

router.delete("/:id", deleteReservation);

module.exports = router;