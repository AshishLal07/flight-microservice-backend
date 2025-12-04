const { StatusCodes } = require("http-status-codes")
const { bookingServices } = require("../services")
const { successResponse, errorResponse } = require('../utils/common');

const inMemDb = {};

async function creatBookings(req, res) {
    try {
        const response = await bookingServices.createBooking({
            flightId: req.body.flightId,
            userId: req.body.userId,
            noOfSeats: req.body.noOfSeats,
        })
        successResponse.data = response
        return res
            .status(StatusCodes.OK)
            .json(successResponse)

    } catch (error) {
        errorResponse.error = error;
        return res
            .status(error?.statusCode || StatusCodes.BAD_REQUEST)
            .json(errorResponse)
    }
}

async function makePayment(req, res) {
    try {
        const idempotencyKey = req.headers['x-idempotency-key'];
        if (!idempotencyKey) {
            return res
                .status(StatusCodes.BAD_REQUEST)
                .json({ message: 'idempotency key missing' });
        }
        if (inMemDb[idempotencyKey]) {
            return res
                .status(StatusCodes.BAD_REQUEST)
                .json({ message: 'Cannot retry on a successful payment' });
        }
        const response = await bookingServices.makePayment({
            totalCost: req.body.totalCost,
            userId: req.body.userId,
            bookingId: req.body.bookingId
        });
        inMemDb[idempotencyKey] = idempotencyKey;
        successResponse.data = response;
        return res
            .status(StatusCodes.OK)
            .json(successResponse);
    } catch (error) {
        console.log(error);
        errorResponse.error = error;
        return res
            .status(StatusCodes.INTERNAL_SERVER_ERROR)
            .json(errorResponse);
    }
}


module.exports = {
    creatBookings,
    makePayment
}