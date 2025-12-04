const express = require("express");
const apiRoutes = require("./routes")

const { ServerConfig, Loggers } = require("./config")
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }))

app.use('/api', apiRoutes);


app.listen(ServerConfig.PORT, async() => {
    Loggers.info(`Successfully started the server on ${ServerConfig.PORT} `);
})


// curl -X POST "http://localhost:3000/api/test" \
//   -H "Content-Type: application/json" \
//   -d '{"cityId":"1","name":"test","code:"test"}'

//   -H "x-access-token:eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MiwiZW1haWwiOiJhc2hpc2gxQGdtYWlsLmNvbSIsImlhdCI6MTc2NDY1NzE0OSwiZXhwIjoxNzY0NjYwNzQ5fQ.Hks2GJHaHjTYq9wAaXtngi5cr8qVj_p1EyX332mxtnQ" \
