const dotenv = require('dotenv');

dotenv.config();

module.exports = {
    PORT: process.env.PORT,
    GMAIL_PASSWORD: process.env.GMAIL_PASSWORD,
    GMAIL_EMAIL: process.env.GMAIL_EMAIL,
    RABBITMQ_HOST: process.env.RABBITMQ_HOST,
    RABBITMQ_PORT: process.env.RABBITMQ_PORT,
    RABBITMQ_USER: process.env.RABBITMQ_USER,
    RABBITMQ_PASS: process.env.RABBITMQ_PASS,
    NOTIFICATION_CHANNEL:process.env.NOTIFICATION_CHANNEL
}