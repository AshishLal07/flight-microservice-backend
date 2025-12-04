const { StatusCodes } = require('http-status-codes')
const { cityService } = require('../services')
const { errorResponse, successResponse } = require("../utils/common");
const AppError = require('../utils/errors/app-error');

/**
 * POST: /city
 * req-body {name: 'Delhi'}
 * 
 */
async function createCity(req, res) {
    try {
        const City = await cityService.createCity({ name: req.body.name })
        successResponse.data = City;
        successResponse.message = "Successfully create an City";

        return res
            .status(StatusCodes.CREATED)
            .json(successResponse);

    } catch (error) {
        errorResponse.message = "something went wrong while creating City";
        errorResponse.error = error;

        return res
            .status(error.statusCode)
            .json(errorResponse)
    }
}


async function updateCity(req, res) {
    try {
        const { id, name } = req.body;
        const City = await cityService.updateCity(id, { name });
        successResponse.data = City;
        successResponse.message = "Successfully update the City";

        return res.status(StatusCodes.OK).json(successResponse);

    } catch (error) {
        console.log(error);
        errorResponse.error = error;
        return res.status(error.statusCode).json(errorResponse);
    }
}

async function destroyCity(req, res) {
    try {
        const { id } = req.params;
        const City = await cityService.destroyCity(id);
        successResponse.data = City;
        successResponse.message = "Successfully deleted the City";

        return res.status(StatusCodes.OK).json(successResponse);

    } catch (error) {
        errorResponse.error = error;
        return res.status(error.statusCode).json(errorResponse);
    }
}


module.exports = {
    createCity,
    updateCity,
    destroyCity
}