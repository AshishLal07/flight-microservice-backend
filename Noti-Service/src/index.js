const express = require("express");
const apiRoutes = require("./routes")

const { ServerConfig, Loggers, Queue } = require("./config");
const { emailService } = require("./services");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }))

app.use('/api', apiRoutes);


app.listen(ServerConfig.PORT, async () => {
    Loggers.info(`Successfully started the server on ${ServerConfig.PORT} `);

   const queue =  await Queue.connectWithRetry();
    
    if (queue.channel) {
        await queue.channel.consume(ServerConfig.NOTIFICATION_CHANNEL, async (data) => {
        const { recepientEmail, subject, text } = JSON.parse(Buffer.from(data.content));

        await emailService.sendEmail('ashishc899@gmail.com', recepientEmail, subject, text);
        queue.channel.ack(data);
    });
    }

})