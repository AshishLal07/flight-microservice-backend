const express = require('express');
const {emailController} = require("../../controllers") 

const router = express.Router();

"POST api/v1/email/ticket"
router.post('/ticket', emailController.createTicket);


module.exports = router;