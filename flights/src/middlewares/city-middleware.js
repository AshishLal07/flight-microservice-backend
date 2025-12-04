const { StatusCodes } = require("http-status-codes");
const { errorResponse } = require("../utils/common");
const AppError = require("../utils/errors/app-error");

function validateCreateRequest(req, res, next) {
    errorResponse.message = "Something went wrong while creating city";
    errorResponse.error = new AppError(["City name was not found in the incoming request"], StatusCodes.BAD_REQUEST);

    if (!req.body.name) {
        return res
            .status(StatusCodes.BAD_REQUEST)
            .json(errorResponse)
    }
    next();
}

function validateUpdateRequest(req, res, next) {
    errorResponse.message = "Something went wrong while creating city";
    errorResponse.error = new AppError(["City name was not found in the incoming request"], StatusCodes.BAD_REQUEST);

    if (!req.body.name || !req.body.id) {
        return res
            .status(StatusCodes.BAD_REQUEST)
            .json(errorResponse)
    }
    next();
}


module.exports = { validateCreateRequest,validateUpdateRequest }