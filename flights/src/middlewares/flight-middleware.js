const { errorResponse } = require("../utils/common");
const AppError = require("../utils/errors/app-error");

function validateCreateRequest(req, res, next) {
    if (!req.body.flightNumber) {
        errorResponse.message = "Something went wrong while creating flight";
        errorResponse.error = new AppError(["Flight Number was not found in the incoming request"], StatusCodes.BAD_REQUEST);

        return res
            .status(StatusCodes.BAD_REQUEST)
            .json(errorResponse)
    }

    if (!req.body.airplaneId) {
        errorResponse.message = "Something went wrong while creating flight";
        errorResponse.error = new AppError(["Airplane Id was not found in the incoming request"], StatusCodes.BAD_REQUEST);

        return res
            .status(StatusCodes.BAD_REQUEST)
            .json(errorResponse)
    }

    if (!req.body.departureAirportId) {
        errorResponse.message = "Something went wrong while creating flight";
        errorResponse.error = new AppError(["departure Airport Id was not found in the incoming request"], StatusCodes.BAD_REQUEST);

        return res
            .status(StatusCodes.BAD_REQUEST)
            .json(errorResponse)
    }
    if (!req.body.arrivalAirportId) {
        errorResponse.message = "Something went wrong while creating flight";
        errorResponse.error = new AppError(["arrival Airport Id was not found in the incoming request"], StatusCodes.BAD_REQUEST);

        return res
            .status(StatusCodes.BAD_REQUEST)
            .json(errorResponse)
    }
    if (!req.body.arrivalTime) {
        errorResponse.message = "Something went wrong while creating flight";
        errorResponse.error = new AppError(["arrivalTime was not found in the incoming request"], StatusCodes.BAD_REQUEST);

        return res
            .status(StatusCodes.BAD_REQUEST)
            .json(errorResponse)
    }
    if (!req.body.departureTime) {
        errorResponse.message = "Something went wrong while creating flight";
        errorResponse.error = new AppError(["departure Time was not found in the incoming request"], StatusCodes.BAD_REQUEST);

        return res
            .status(StatusCodes.BAD_REQUEST)
            .json(errorResponse)
    }
    if (!req.body.price) {
        errorResponse.message = "Something went wrong while creating flight";
        errorResponse.error = new AppError(["Price was not found in the incoming request"], StatusCodes.BAD_REQUEST);

        return res
            .status(StatusCodes.BAD_REQUEST)
            .json(errorResponse)
    } if (!req.body.totalSeat) {
        errorResponse.message = "Something went wrong while creating flight";
        errorResponse.error = new AppError(["Total Seat was not found in the incoming request"], StatusCodes.BAD_REQUEST);

        return res
            .status(StatusCodes.BAD_REQUEST)
            .json(errorResponse)
    }

    next();
}

function validateUpdateSeatRequest(req, res, next) {
    
    if (!req.body.seats) {
        errorResponse.message = "Something went wrong while updating seats";
        errorResponse.error = new AppError(["seats was not found in the incoming request"], StatusCodes.BAD_REQUEST);

        return res
            .status(StatusCodes.BAD_REQUEST)
            .json(errorResponse)
    }

    next();

}

module.exports = {
    validateCreateRequest,
    validateUpdateSeatRequest
}