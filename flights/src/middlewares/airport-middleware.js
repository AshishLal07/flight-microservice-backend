const { StatusCodes } = require("http-status-codes");
const { errorResponse } = require("../utils/common");
const AppError = require("../utils/errors/app-error");

function validateCreateRequest(req, res, next) {    
    if (!req.body.name) {
        errorResponse.message = "Something went wrong while creating airport";
        errorResponse.error = new AppError(["Name was not found in the incoming request"], StatusCodes.BAD_REQUEST);

        return res
            .status(StatusCodes.BAD_REQUEST)
            .json(errorResponse)
    }

    if (!req.body.code) {
        errorResponse.message = "Something went wrong while creating airport";
        errorResponse.error = new AppError(["Code was not found in the incoming request"], StatusCodes.BAD_REQUEST);

        return res
            .status(StatusCodes.BAD_REQUEST)
            .json(errorResponse)
    }

    if (!req.body.cityId) {
        errorResponse.message = "Something went wrong while creating airport";
        errorResponse.error = new AppError(["City Id was not found in the incoming request"], StatusCodes.BAD_REQUEST);

        return res
            .status(StatusCodes.BAD_REQUEST)
            .json(errorResponse)
    }

    next();
}


function validateUpdateRequest(req, res, next) {
    const data = req.body;

    const validFields = ["name","code","cityId","address"];
    const isValid = Object.keys(data).every((key) => {
        return validFields.includes(key)
    })
   
    if (!isValid) {
        errorResponse.message = "Something went wrong while creating airport";
        errorResponse.error = new AppError(["unauthorized fields was found in the incoming request"], StatusCodes.BAD_REQUEST);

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