const { StatusCodes } = require("http-status-codes");
const { errorResponse } = require("../utils/common");
const AppError = require("../utils/errors/app-error");
const { userService } = require("../services");

function validateAuthRequest(req, res, next) {
    if (!req.body.email) {
        errorResponse.message = "Something went wrong while Loging user";
        errorResponse.error = new AppError(["email was not found in the incoming request"], StatusCodes.BAD_REQUEST);

        return res
            .status(StatusCodes.BAD_REQUEST)
            .json(errorResponse)
    }

    if (!req.body.password) {
        errorResponse.message = "Something went wrong while Loging user";
        errorResponse.error = new AppError(["password was not found in the incoming request"], StatusCodes.BAD_REQUEST);

        return res
            .status(StatusCodes.BAD_REQUEST)
            .json(errorResponse)
    }
    next();
}

async function isAdmin(req, res, next) {
    try {
        const adminUser = await userService.isAdmin(req.user);
        if (!adminUser) {
            errorResponse.message = "Unauthorized action"
            errorResponse.error = new AppError("user is not authorized for this action", StatusCodes.UNAUTHORIZED);
            return res.status(StatusCodes.UNAUTHORIZED).json(errorResponse);
        }
        next();
    } catch (error) {
        throw new Error(error);
    }
}


async function isFlightCompany(req, res, next) {
    try {
        const flightUser = await userService.isFlightCompany(req.user);

        if (!flightUser) {
            errorResponse.message = "Unauthorized action"
            errorResponse.error = new AppError("user is not authorized for this action", StatusCodes.UNAUTHORIZED);
            return res.status(StatusCodes.UNAUTHORIZED).json(errorResponse);
        }
        
        next();
    } catch (error) {
        throw new Error(error);
    }
}

async function isCustomer(req, res, next) {
    try {
        const customerUser = await userService.isCustomer(req.user);

        if (!customerUser) {
            errorResponse.message = "Unauthorized action"
            errorResponse.error = new AppError("user is not authorized for this action", StatusCodes.UNAUTHORIZED);
            return res.status(StatusCodes.UNAUTHORIZED).json(errorResponse);
        }
        next();
    } catch (error) {
        throw new Error(error);
    }
}

async function checkAuth(req, res, next) {
    try {
        // Bearer token split req.headers['x-access-token'] "Bearer <token>"
        const response = await userService.isAuthenticated(req.headers['x-access-token']);
        if (response) {
            req.user = response;
            next();
        }

    } catch (error) {
        if (error instanceof AppError) {
            return res.status(error.statusCode).json(error);
        }

        throw new Error(error);
    }

}


module.exports = {
    validateAuthRequest,
    checkAuth,
    isAdmin,
    isFlightCompany,
    isCustomer
}