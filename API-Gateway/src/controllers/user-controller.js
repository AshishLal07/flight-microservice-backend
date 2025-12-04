const { StatusCodes } = require("http-status-codes");
const { userService } = require("../services");
const { errorResponse, successResponse } = require('../utils/common')

async function createUser(req, res) {
    try {
        const User = await userService.createUser({ email: req.body.email, password: req.body.password })
        successResponse.data = User;
        successResponse.message = "Successfully create an User";

        return res
            .status(StatusCodes.CREATED)
            .json(successResponse);

    } catch (error) {
        errorResponse.message = "something went wrong while creating User";
        errorResponse.error = error;

        return res
            .status(error.statusCode)
            .json(errorResponse)
    }
}


async function signin(req, res) {
    try {
        const User = await userService.signin({ email: req.body.email, password: req.body.password })
        successResponse.data = User;
        successResponse.message = "Successfully login User";

        return res
            .status(StatusCodes.CREATED)
            .json(successResponse);

    } catch (error) {
        errorResponse.message = "something went wrong while creating User";
        errorResponse.error = error;

        return res
            .status(error.statusCode)
            .json(errorResponse)
    }
}

async function addRole(req, res) {
    try {
        const User = await userService.addRoleToUser({ id: req.body.id, role: req.body.role })
        successResponse.data = User;
        successResponse.message = "Successfully added the role";

        return res
            .status(StatusCodes.CREATED)
            .json(successResponse);

    } catch (error) {
        errorResponse.message = "something went wrong while adding role to User";
        errorResponse.error = error;

        return res
            .status(error.statusCode)
            .json(errorResponse)
    }
}

module.exports = {
    createUser,
    signin,
    addRole
}