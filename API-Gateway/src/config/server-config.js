const dotenv = require('dotenv');

dotenv.config();

module.exports = {
    PORT: process.env.PORT,
    SALT_ROUND: process.env.SALT_ROUND,
    JWT_SECRET: process.env.JWT_SECRET,
    JWT_EXPIRY: process.env.JWT_EXPIRY,
    FLIGHT_SERVICE_API_URL: process.env.FLIGHT_SERVICE_API_URL,
    BOOKING_SERVICE_API_URL: process.env.BOOKING_SERVICE_API_URL

}