const express = require('express');
const { bookingController } = require('../../controllers');

const router = express.Router();

"GET /api/v1/bookings"
router.post('/', bookingController.creatBookings);

"POST /api/v1/bookings/payments"
router.post(
    '/payments',
    bookingController.makePayment
);

module.exports = router;