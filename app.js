var express = require("express");
var path = require("path");
var cookieParser = require("cookie-parser");
var logger = require("morgan");
var reservationsRouter = require("./routes/reservation");
require("./config/db");

var indexRouter = require("./routes/index");
var usersRouter = require("./routes/users");
var catwaysRouter = require("./routes/catways");
var reservationRouter = require("./routes/reservation");
const checkAuth = require("./middlewares/auth");

var app = express();

app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

app.use("/", indexRouter);
app.use("/users", checkAuth, usersRouter);
app.use("/catways", checkAuth, catwaysRouter);
app.use("/catways/:id/reservations", checkAuth, reservationsRouter);
module.exports = app;
