const { StatusCodes } = require('http-status-codes');
const { emailService } = require('../services');
const AppError = require('../utils/errors/app-error');
const { successResponse, errorResponse } = require('../utils/common');

async function createTicket(req, res) {
    try {        
        const response = await emailService.createTicket({
            subject: req.body.subject,
            content: req.body.content,
            recepientEmail: req.body.recepientEmail
        })
        successResponse.message = "Successfully sent the ticket";
        successResponse.data = response;
        return res.status(StatusCodes.CREATED).json(successResponse);
    } catch (error) {
        if (error instanceof AppError) {
            errorResponse = error;
            return res.status(error.statusCode).json(errorResponse)
        }

        errorResponse.message = "Cannot create ticket, try again later";
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json(errorResponse)
    }
};

module.exports = {
    createTicket,
}