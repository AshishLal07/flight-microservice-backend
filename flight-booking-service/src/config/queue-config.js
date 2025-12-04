const amqplib = require('amqplib');
const serverConfig = require('./server-config');


let channel, connection;
console.log(`amqp://${serverConfig.RABBITMQ_USER}:${serverConfig.RABBITMQ_PASS}@${serverConfig.RABBITMQ_HOST}`);


async function connectWithRetry(maxRetries = 10, delay = 5000) {
    for (let i = 0; i < maxRetries; i++) {
        try {
            connection = await amqplib.connect(`amqp://${serverConfig.RABBITMQ_USER}:${serverConfig.RABBITMQ_PASS}@${serverConfig.RABBITMQ_HOST}`);

            channel = await connection.createChannel();
            await channel.assertQueue(serverConfig.NOTIFICATION_CHANNEL);

            console.log('Connected to RabbitMQ🐰');
            return connection;
        } catch (error) {
            console.log(`Failed to connect to RabbitMQ (attempt ${i + 1}/${maxRetries}). Retrying in ${delay}ms...`);
            if (i === maxRetries - 1) throw error;
            // if not connected then wait for the delay to try again
            await new Promise(resolve => setTimeout(resolve, delay));
        }
    }
}

async function sendData(data) {
    try {
        console.log(JSON.stringify(data));
        
        const response = await channel.sendToQueue(serverConfig.NOTIFICATION_CHANNEL, Buffer.from(JSON.stringify(data)));
        console.log((response));
        
    } catch (error) {
        console.log(error);
    }
}

module.exports = {
    connectWithRetry,
    sendData
}