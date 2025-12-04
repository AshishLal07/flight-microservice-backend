const express = require('express');
const { infoController } = require("../../controllers")
const emailRoutes = require('./email-routes')

const router = express.Router();

router.get('/info', infoController.info);
router.use('/email', emailRoutes)

module.exports = router;