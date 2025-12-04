const { StatusCodes } = require('http-status-codes');
const { TicketRepository } = require('../repositories');
const AppError = require('../utils/errors/app-error');

const ticketRepository = new TicketRepository();
const { Mailer } = require('../config');

async function sendEmail(mailFrom, mailTo, subject, text) {
    try {
        const response = await Mailer.sendMail({
            from: mailFrom,
            to: mailTo,
            subject: subject,
            text: text
        })
        return response;
    } catch (error) {
        console.log(error);
        throw new AppError("Cannot sent email", StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

async function createTicket(data) {
    try {
        const response = await ticketRepository.create(data);
        return response;
    } catch (error) {
        console.log(error);
        throw new AppError("Cannot create the ticket object", StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

async function getPendingEmails() {
    try {
        const response = await ticketRepository.getPendingTickets();
        return response;
    } catch (error) {
        console.log(error);
        throw new AppError("Cannot fetch the pending emails", StatusCodes.INTERNAL_SERVER_ERROR);
    }
}



module.exports = {
    sendEmail,
    createTicket,
    getPendingEmails
}