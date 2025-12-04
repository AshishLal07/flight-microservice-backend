const { StatusCodes } = require('http-status-codes')
const { airportService } = require('../services')
const { errorResponse, successResponse } = require("../utils/common");
const AppError = require('../utils/errors/app-error');
/**
 * POST: /airports
 * req-body {
            name: "",
            code: "",
            address: "",
            cityId: 0
        }
 * 
 */
async function createAirport(req, res) {
    try {
        const airport = await airportService.createAirport({
            name: req.body.name,
            code: req.body.code,
            address: req.body.address,
            cityId: req.body.cityId
        })

        successResponse.data = airport;
        successResponse.message = "Successfully create an airport";

        return res
            .status(StatusCodes.CREATED)
            .json(successResponse);

    } catch (error) {
        errorResponse.message = "something went wrong while creating airport";
        errorResponse.error = error;

        return res
            .status(error.statusCode)
            .json(errorResponse)
    }
}

async function getAirports(req, res) {
    try {
        const airport = await airportService.getAirports();
        successResponse.data = airport;
        successResponse.message = "Successfully fetch all airports";

        return res.status(StatusCodes.OK).json(successResponse);

    } catch (error) {
        errorResponse.error = error;
        return res.status(error.statusCode).json(errorResponse);
    }
}

async function getAirport(req, res) {
    try {
        const { id } = req.params;
        const airport = await airportService.getAirport(id);
        successResponse.data = airport;
        successResponse.message = "Successfully fetch the airport";

        return res.status(StatusCodes.OK).json(successResponse);

    } catch (error) {
        errorResponse.error = error;
        return res.status(error.statusCode).json(errorResponse);
    }
}
async function destroyAirport(req, res) {
    try {
        const { id } = req.params;
        const airport = await airportService.destroyAirport(id);
        successResponse.data = airport;
        successResponse.message = "Successfully deleted the airport";

        return res.status(StatusCodes.OK).json(successResponse);

    } catch (error) {
        errorResponse.error = error;
        return res.status(error.statusCode).json(errorResponse);
    }
}

async function updateAirport(req, res) {
    try {
        const {id} = req.params;
        const airport = await airportService.updateAirport(id,req.body);
        successResponse.data = airport;
        successResponse.message = "Successfully update the airport";

        return res.status(StatusCodes.OK).json(successResponse);

    } catch (error) {
        console.log(error);
        errorResponse.error = error;
        return res.status(error.statusCode).json(errorResponse);
    }
}


module.exports = {
    createAirport,
    getAirports,
    getAirport,
    destroyAirport,
    updateAirport
}