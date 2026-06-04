const express = require("express");

const courseRoutes = require(
    "./routes/courseRoutes"
);

const userRoutes =
    require("./routes/userRoutes");

const app = express();

app.use(express.json());

app.get("/status", (req, res) => {
    res.send("App is live");
});

app.use(
    "/api/courses",
    courseRoutes
);

app.use(
    "/api/users",
    userRoutes
);


module.exports = app;