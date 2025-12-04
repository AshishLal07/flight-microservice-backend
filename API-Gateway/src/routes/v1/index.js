const express = require('express');
const {infoController} = require("../../controllers") 

const userRouter = require('./user-routes');
const { authMiddleware } = require('../../middlewares');

const router = express.Router();

router.get('/info',authMiddleware.checkAuth, infoController.info)
router.use('/user', userRouter);

module.exports = router;