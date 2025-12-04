
const { StatusCodes } = require('http-status-codes');
const { UserRepository, RoleRepository } = require("../repositories");
const AppError = require('../utils/errors/app-error');
const { Auth, Enums } = require('../utils/common');

const userRepository = new UserRepository();
const roleRepository = new RoleRepository();

async function createUser(data) {
    try {
        const role = await roleRepository.getRoleByName(Enums.USER_ROLE_ENUMS.CUSTOMER)
        const user = await userRepository.create(data);
        user.addRole(role);
        return user;
    } catch (error) {
        if (error.name === "SequelizeValidationError" || error.name === "SequelizeUniqueConstraintError") {
            let explanation = [];
            error.errors.forEach((err) => {
                explanation.push(err.message)
            });
            throw new AppError(explanation, StatusCodes.BAD_REQUEST);
        }
        console.log(error);
        throw new AppError("Cannot create a new User object", StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

async function signin(data) {
    try {
        const user = await userRepository.getUserByEmail(data.email);
        if (!user) {
            throw new AppError('no user found for the given email', StatusCodes.NOT_FOUND)
        }
        const passwordMatch = Auth.checkPassword(data.password, user.password);
        if (!passwordMatch) {
            throw new AppError('Invalid user password', StatusCodes.NOT_FOUND)
        }
        const jwt = Auth.createToken({ id: user.id, email: user.email });
        return jwt;

    } catch (error) {
        console.log(error);
        if (error instanceof AppError) throw error;
        throw new AppError("Cannot login user", StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

async function isAuthenticated(token) {
    try {
        if (!token) {
            throw new AppError("Missing JWT token", StatusCodes.BAD_REQUEST);
        }
        const response = Auth.verifyToken(token);
        const user = await userRepository.get(response.id);
        if (!user) {
            throw new AppError("No user is found", StatusCodes.BAD_REQUEST);

        }
        return user.id;
    } catch (error) {
        if (error instanceof AppError) throw error;
        if (error.name == "JsonWebTokenError") {
            throw new AppError('Invalid JWT token', StatusCodes.BAD_REQUEST);
        }
        if (error.name == "TokenExpiredError") {
            throw new AppError('Try signin again, session has expired', StatusCodes.BAD_REQUEST);
        }
        throw error;
    }
}

async function addRoleToUser(data) {
    try {
        const user = await userRepository.get(data.id);
        if (!user) {
            throw new AppError("No user is found", StatusCodes.BAD_REQUEST);
        }

        const role = await roleRepository.getRoleByName(data.role);
        if (!role) {
            throw new AppError("No role is found", StatusCodes.BAD_REQUEST);
        }
        user.addRole(role);
        return user;
    } catch (error) {
        if (error.name === "SequelizeValidationError" || error.name === "SequelizeUniqueConstraintError") {
            let explanation = [];
            error.errors.forEach((err) => {
                explanation.push(err.message)
            });
            throw new AppError(explanation, StatusCodes.BAD_REQUEST);
        }
        console.log(error);
        throw new AppError("Cannot add role to user object", StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

async function isAdmin(id) {
    try {
        const user = await userRepository.get(id);
        if (!user) {
            throw new AppError("No user is found", StatusCodes.BAD_REQUEST);
        }
        const adminRole = await roleRepository.getRoleByName(Enums.USER_ROLE_ENUMS.ADMIN);
        if (!adminRole) {
            throw new AppError("No role is found", StatusCodes.BAD_REQUEST);
        }
        return user.hasRole(adminRole);
    } catch (error) {
        if (error instanceof AppError) throw error;
        throw new AppError("Cannot update the role, try again later", StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

async function isFlightCompany(id) {
    try {
        const user = await userRepository.get(id);
        if (!user) {
            throw new AppError("No user is found", StatusCodes.BAD_REQUEST);
        }
        const flightRole = await roleRepository.getRoleByName(Enums.USER_ROLE_ENUMS.FLIGHT_COMPANY);
        if (!flightRole) {
            throw new AppError("No role is found", StatusCodes.BAD_REQUEST);
        }

        return user.hasRole(flightRole);
    } catch (error) {
        if (error instanceof AppError) throw error;
        throw new AppError("Cannot update the role, try again later", StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

async function isCustomer(id) {
    try {
        const user = await userRepository.get(id);
        if (!user) {
            throw new AppError("No user is found", StatusCodes.BAD_REQUEST);
        }
        const customerRole = await roleRepository.getRoleByName(Enums.USER_ROLE_ENUMS.CUSTOMER);
        if (!customerRole) {
            throw new AppError("No role is found", StatusCodes.BAD_REQUEST);
        }

        return user.hasRole(customerRole);
    } catch (error) {
        if (error instanceof AppError) throw error;
        throw new AppError("Cannot update the role, try again later", StatusCodes.INTERNAL_SERVER_ERROR);
    }
}


module.exports = {
    createUser,
    signin,
    isAuthenticated,
    addRoleToUser,
    isAdmin,
    isFlightCompany,
    isCustomer
}