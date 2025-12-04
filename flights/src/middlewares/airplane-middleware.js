const { StatusCodes } = require("http-status-codes");
const { errorResponse } = require("../utils/common");
const AppError = require("../utils/errors/app-error");

function validateCreateRequest(req, res, next) {
    errorResponse.message = "Something went wrong while creating airplane";
    errorResponse.error = new AppError(["Model number was not found in the incoming request"], StatusCodes.BAD_REQUEST);

    if (!req.body.modelNumber) {
        return res
            .status(StatusCodes.BAD_REQUEST)
            .json(errorResponse)
    }
    next();
}

function validateUpdateRequest(req, res, next) {
    errorResponse.message = "Something went wrong while update airplane";
    errorResponse.error = new AppError(["capacity or Id was not found in the onComing request"], StatusCodes.BAD_REQUEST);

    if (!req.body.capacity || !req.body.id) {
        return res
            .status(StatusCodes.BAD_REQUEST)
            .json(errorResponse)
    }
    next();
}

module.exports = {
    validateCreateRequest,
    validateUpdateRequest
}