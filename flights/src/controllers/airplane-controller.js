const { StatusCodes } = require('http-status-codes')
const { airplaneService } = require('../services')
const { errorResponse, successResponse } = require("../utils/common");
const AppError = require('../utils/errors/app-error');
/**
 * POST: /airplanes
 * req-body {modelNumber: 'airbus320', capacity:200}
 * 
 */
async function createAirplane(req, res) {
    try {
        const airplane = await airplaneService.createAirplane({ modelNumber: req.body.modelNumber, capacity: req.body.capacity })

        successResponse.data = airplane;
        successResponse.message = "Successfully create an airplane";

        return res
            .status(StatusCodes.CREATED)
            .json(successResponse);

    } catch (error) {
        errorResponse.message = "something went wrong while creating airplane";
        errorResponse.error = error;

        return res
            .status(error.statusCode)
            .json(errorResponse)
    }
}

async function getAirplanes(req, res) {
    try {
        const airplanes = await airplaneService.getAirplanes();
        successResponse.data = airplanes;
        successResponse.message = "Successfully fetch all airplanes";

        return res.status(StatusCodes.OK).json(successResponse);

    } catch (error) {
        errorResponse.error = error;
        return res.status(error.statusCode).json(errorResponse);
    }
}

async function getAirplane(req, res) {
    try {
        const { id } = req.params;
        const airplane = await airplaneService.getAirplane(id);
        successResponse.data = airplane;
        successResponse.message = "Successfully fetch the airplane";

        return res.status(StatusCodes.OK).json(successResponse);

    } catch (error) {
        errorResponse.error = error;
        return res.status(error.statusCode).json(errorResponse);
    }
}
async function destroyAirplane(req, res) {
    try {
        const { id } = req.params;
        const airplane = await airplaneService.destroyAirplane(id);
        successResponse.data = airplane;
        successResponse.message = "Successfully deleted the airplane";

        return res.status(StatusCodes.OK).json(successResponse);

    } catch (error) {
        errorResponse.error = error;
        return res.status(error.statusCode).json(errorResponse);
    }
}

async function updateAirplane(req, res) {
    try {
        const { id, capacity } = req.body;
        const airplane = await airplaneService.updateAirplane(id, { capacity });
        successResponse.data = airplane;
        successResponse.message = "Successfully update the airplane";

        return res.status(StatusCodes.OK).json(successResponse);

    } catch (error) {
        console.log(error);
        errorResponse.error = error;
        return res.status(error.statusCode).json(errorResponse);
    }
}


module.exports = {
    createAirplane,
    getAirplanes,
    getAirplane,
    destroyAirplane,
    updateAirplane
}