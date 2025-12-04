const express = require('express');

const { flightController } = require('../../controllers');
const { flightMiddlewares } = require('../../middlewares');

const router = express.Router();

// /api/v1/flights POST
router.post('/',
    flightMiddlewares.validateCreateRequest,
    flightController.createFlight);

// /api/v1/flights?trips="MUM-DEL" GET
router.get('/',
    flightController.getAllFlights);


// /api/v1/flights/:id GET
router.get("/:id",
    flightController.getFlight);

// /api/v1/flights/:id/seats PATCH
router.patch("/:id/seats",
    flightMiddlewares.validateUpdateSeatRequest,
    flightController.updateSeats);


// // /api/v1/airports GET
// router.get("/",
//     airportController.getAirports);

// // /api/v1/airports/:id DELETE
// router.delete("/:id", 
//     airportController.destroyAirport);

// // /api/v1/airports/:id PATCH
// router.patch("/:id",
//      airportMiddlewares.validateUpdateRequest,
//      airportController.updateAirport)

module.exports = router