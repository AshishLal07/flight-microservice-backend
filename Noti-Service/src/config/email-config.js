const nodemailer = require('nodemailer');
const serverConfig = require('./server-config');

const { GMAIL_EMAIL, GMAIL_PASSWORD } = serverConfig;


const mailSender = nodemailer.createTransport({
    service: 'Gmail',
    auth: {
        user: GMAIL_EMAIL,
        pass: GMAIL_PASSWORD,
    },
});

module.exports = mailSender;