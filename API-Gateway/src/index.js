const express = require("express");
const apiRoutes = require("./routes");
const { ServerConfig, Loggers } = require("./config")

const { rateLimit } = require('express-rate-limit');
const { createProxyMiddleware } = require('http-proxy-middleware');
const { authMiddleware } = require("./middlewares");

const app = express();


const limiter = rateLimit({
	windowMs: 2 * 60 * 1000, // 2 minutes
	limit: 4, // Limit each IP to 100 requests per `window` (here, per 15 minutes).

})


app.use(limiter);

app.use('/flightService', [authMiddleware.checkAuth, authMiddleware.isFlightCompany], createProxyMiddleware({
	target: ServerConfig.FLIGHT_SERVICE_API_URL,
	changeOrigin: true,
	pathRewrite: { '/flightService': '/' }
}))

app.use('/bookingService', [authMiddleware.checkAuth, authMiddleware.isCustomer], createProxyMiddleware({
	target: ServerConfig.BOOKING_SERVICE_API_URL,
	changeOrigin: true,
	pathRewrite: { '/bookingService': '/' }
}))


app.use(express.json());
app.use(express.urlencoded({ extended: true }))



app.use('/api', apiRoutes);



app.listen(ServerConfig.PORT, async () => {
	Loggers.info(`Successfully started the server on ${ServerConfig.PORT} `);
})