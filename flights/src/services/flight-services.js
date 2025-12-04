const { StatusCodes } = require('http-status-codes');
const { FlightRepository } = require('../repositories');
const AppError = require('../utils/errors/app-error');
const { compareTime } = require('../utils/helpers/dateTime-helper');
const { Op } = require('sequelize');

const flightRepository = new FlightRepository();

async function createFlight(data) {
    try {
        const { arrivalTime, departureTime } = data;
        const isValidTime = compareTime(arrivalTime, departureTime);
        if (!isValidTime) {
            throw { name: "validTimeError", message: ["Cannot create a new flight object, not valid time"] }

        }
        const flight = await flightRepository.create(data);
        return flight;
    } catch (error) {
        if (error.name === "SequelizeValidationError") {
            let explanation = [];
            error.errors.forEach((err) => {
                explanation.push(err.message)
            });
            throw new AppError(explanation, StatusCodes.BAD_REQUEST);
        }
        if (error.name === "validTimeError") {
            throw new AppError(error.message, StatusCodes.BAD_REQUEST);

        }
        throw new AppError("Cannot create a new flight object", StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

// async function getFlights() {
//     try {
//         const flight = await flightRepository.getAll();
//         return flight;
//     } catch (error) {
//         throw new AppError("Cannot Fetch all flights data", StatusCodes.INTERNAL_SERVER_ERROR);
//     }
// }

async function getFlight(id) {
    try {
        const flight = await flightRepository.get(id);
        return flight;
    } catch (error) {
        if (error.statusCode === StatusCodes.NOT_FOUND) {
            throw new AppError("The flight you requested is not present", error.statusCode)
        }
        throw new AppError("Cannot Fetch requested flight data", StatusCodes.INTERNAL_SERVER_ERROR);
    }

}

async function getAllFlights(query) {
    let customFilter = {};
    let sortFilter = [];
    let endTripDate = " 23:59:00";

    //trips = "MUM-DEL"
    if (query.trips) {
        [departureAirportId, arrivalAirportId] = query.trips.split("-");
        customFilter.arrivalAirportId = arrivalAirportId;
        customFilter.departureAirportId = departureAirportId;
    }
    // price = "100-200"
    if (query.price) {
        [minPrice, maxPrice] = query.price.split("-");
        customFilter.price = {
            [Op.between]: [minPrice, ((maxPrice == undefined) ? 200000 : maxPrice)]
        }
    }
    // travellers=2
    if (query.travellers) {
        customFilter.totalSeat = {
            [Op.gte]: query.travellers
        }
    }
    // tripDate=2025-11-22
    if (query.tripDate) {
        customFilter.departureTime = {
            [Op.between]: [query.tripDate, query.tripDate + endTripDate]
        }
    }
    // sort=price_ASC,departureTime_DESC
    if (query.sort) {
        const params = query.sort.split(",");
        const sortFilters = params.map((param) => param.split("_"));
        sortFilter = sortFilters
    }
    try {
        const flights = await flightRepository.getAllFlights(customFilter, sortFilter);
        return flights;
    } catch (error) {
        throw new AppError("Cannot retrive the flight object", StatusCodes.INTERNAL_SERVER_ERROR);

    }
}

async function destroyFlight(id) {
    try {
        const flight = await flightRepository.destroy(id);
        return flight;
    } catch (error) {
        if (error.statusCode === StatusCodes.NOT_FOUND) {
            throw new AppError("The flight you requested is not present", error.statusCode)
        }
        throw new AppError("Cannot delete flights data", StatusCodes.INTERNAL_SERVER_ERROR);
    }

}

async function updateSeats(data) {
    try {
        const response = await flightRepository.updateRemainingSeats(data.flightId, data.seats, data.dec);
        return response
    } catch (error) {
        console.log(error);
        throw new AppError("Cannot update flights data", StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

async function updateFlight(id, data) {
    try {
        const { arrivalTime, departureTime } = data;

        const isValidTime = compareTime(arrivalTime, departureTime);
        if (!isValidTime) {
            throw { name: "validTimeError", message: ["Cannot create a new flight object, not valid time"] }

        }
        const flight = await flightRepository.update(id, data);
        return flight;
    } catch (error) {
        if (error.statusCode === StatusCodes.NOT_FOUND) {
            throw new AppError("The flight you requested is not present", error.statusCode)
        }
        if (error.name === "SequelizeValidationError") {
            let explanation = [];
            error.errors?.forEach((err) => {
                explanation.push(err.message)
            });
            throw new AppError(explanation, StatusCodes.BAD_REQUEST);
        }
        if (error.name === "validTimeError") {
            throw new AppError(error.message, StatusCodes.BAD_REQUEST);

        }

        throw new AppError("Cannot update flights data", StatusCodes.INTERNAL_SERVER_ERROR);

    }
}

module.exports = {
    createFlight,
    getFlight,
    // getFlights,
    destroyFlight,
    updateSeats,
    updateFlight,
    getAllFlights
}