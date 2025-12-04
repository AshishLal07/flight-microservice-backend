const { StatusCodes } = require('http-status-codes')
const { flightService } = require('../services')
const { errorResponse, successResponse } = require("../utils/common");
/**
 * POST: /flight
 * req-body {
            flightNumber: "UK 808",
            airplaneId: "a380",
            departureAirportId: 12,
            arrivalAirportId: 11,
            arrivalTime: "12:00:00"
            departureTime: "11:10:00",
            price: 23212,
            totalSeat: 120,
            boardingGate: "12A"
        }
 * 
 */
async function createFlight(req, res) {
    try {
        const flight = await flightService.createFlight({
            flightNumber: req.body.flightNumber,
            airplaneId: req.body.airplaneId,
            departureAirportId: req.body.departureAirportId,
            arrivalAirportId: req.body.arrivalAirportId,
            arrivalTime: req.body.arrivalTime,
            departureTime: req.body.departureTime,
            price: req.body.price,
            totalSeat: req.body.totalSeat,
            boardingGate: req.body.boardingGate
        })

        successResponse.data = flight;
        successResponse.message = "Successfully create an Flight";

        return res
            .status(StatusCodes.CREATED)
            .json(successResponse);

    } catch (error) {
        errorResponse.message = "something went wrong while creating Flight";
        errorResponse.error = error;

        return res
            .status(error.statusCode)
            .json(errorResponse)
    }
}

async function getAllFlights(req, res) {
    try {
        const flight = await flightService.getAllFlights(req.query);

        successResponse.data = flight;
        successResponse.message = "Successfully retrives an Flight";

        return res
            .status(StatusCodes.CREATED)
            .json(successResponse);
    } catch (error) {
        errorResponse.message = "something went wrong while fetching Flight";
        errorResponse.error = error;

        return res
            .status(error.statusCode)
            .json(errorResponse)

    }
}

async function updateSeats(req, res) {
    try {
        const resp = await flightService.updateSeats({
            flightId: req.params.id,
            seats: req.body.noOfSeats,
            dec: req.body.dec
        });
        successResponse.data = resp;
        successResponse.message = "Successfully updated an Flight";

        return res
            .status(StatusCodes.CREATED)
            .json(successResponse);
    } catch (error) {

    }
}

// async function getAirports(req, res) {
//     try {
//         const airport = await airportService.getAirports();
//         successResponse.data = airport;
//         successResponse.message = "Successfully fetch all airports";

//         return res.status(StatusCodes.OK).json(successResponse);

//     } catch (error) {
//         errorResponse.error = error;
//         return res.status(error.statusCode).json(errorResponse);
//     }
// }

async function getFlight(req, res) {
    try {
        const { id } = req.params;
        const flight = await flightService.getFlight(id);
        successResponse.data = flight;
        successResponse.message = "Successfully fetch the flight";

        return res.status(StatusCodes.OK).json(successResponse);

    } catch (error) {
        errorResponse.error = error;
        return res.status(error.statusCode).json(errorResponse);
    }
}
// async function destroyAirport(req, res) {
//     try {
//         const { id } = req.params;
//         const airport = await airportService.destroyAirport(id);
//         successResponse.data = airport;
//         successResponse.message = "Successfully deleted the airport";

//         return res.status(StatusCodes.OK).json(successResponse);

//     } catch (error) {
//         errorResponse.error = error;
//         return res.status(error.statusCode).json(errorResponse);
//     }
// }

// async function updateAirport(req, res) {
//     try {
//         const {id} = req.params;
//         const airport = await airportService.updateAirport(id,req.body);
//         successResponse.data = airport;
//         successResponse.message = "Successfully update the airport";

//         return res.status(StatusCodes.OK).json(successResponse);

//     } catch (error) {
//         console.log(error);
//         errorResponse.error = error;
//         return res.status(error.statusCode).json(errorResponse);
//     }
// }


module.exports = {
    createFlight,
    getAllFlights,
    getFlight,
    updateSeats
    // getAirports,
    // getAirport,
    // destroyAirport,
    // updateAirport
}