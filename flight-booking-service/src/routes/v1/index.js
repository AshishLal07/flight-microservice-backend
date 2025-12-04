const express = require('express');
const { infoController } = require("../../controllers")
const bookingRoutes = require('../v1/booking-routes');
const router = express.Router();

router.get('/info', infoController.info);
router.use('/bookings', bookingRoutes);
module.exports = router;