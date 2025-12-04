const express = require('express');

const { cityController } = require('../../controllers');
const { cityMiddlewares } = require('../../middlewares');

const router = express.Router();

// /api/v1/cities POST
router.post('/',
    cityMiddlewares.validateCreateRequest,
    cityController.createCity
);

// /api/v1/cities PATCH
router.patch('/',
    cityMiddlewares.validateUpdateRequest,
    cityController.updateCity
);

// /api/v1/cities Delete
router.delete('/:id',
    cityController.destroyCity
);



module.exports = router;