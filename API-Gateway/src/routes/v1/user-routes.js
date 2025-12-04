const express = require('express');
const { userController } = require('../../controllers');
const { authMiddleware } = require('../../middlewares');

const router = express.Router();

//POST api/v1/user/signup
router.post('/signup', authMiddleware.validateAuthRequest, userController.createUser);

//POST api/v1/user/signin
router.post('/signin', authMiddleware.validateAuthRequest, userController.signin);

//POST api/v1/user/role
router.post('/role',authMiddleware.checkAuth, authMiddleware.isAdmin,  userController.addRole);


module.exports = router;




// curl --header "Content-Type: application/json" --header "x-access-token:"\
// --request GET \
// http://localhost:5000/api/v1/info 

// curl --header "Content-Type: application/json" --header "x-access-token:eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MiwiZW1haWwiOiJhc2hpc2gxQGdtYWlsLmNvbSIsImlhdCI6MTc2NDY1Njg5NSwiZXhwIjoxNzY0NjYwNDk1fQ.nvcjzX5-KZMc_ao2H5_X6ead-tG1CAKA65ugb24F1UY" \
// --request POST \
//    --data '{"id":"2","role":"admin"}'
// http://localhost:5000/flightService/api/v1/user/role | jq .