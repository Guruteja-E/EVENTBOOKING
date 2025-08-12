require("dotenv").config();

const express = require("express");
const connectDb = require("./db.js");
const usersRouter = require("./routes/users");
const eventsRouter = require("./routes/events");

const cors = require("cors");
const cookieParser = require("cookie-parser");

const app = express();

// console.log("MONGO_URI:", process.env.MONGO_URI);

connectDb("mongodb+srv://guruteja1028:guruteja@cluster0.b0hnn5y.mongodb.net/mydatabase?retryWrites=true&w=majority&appName=Cluster0").then(()=>console.log("connected")).catch((err)=>console.log("Getting error "+err));

app.use(cookieParser());
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// users routes
app.use("/api/v1/users", usersRouter);

// events routes
app.use("/api/v1/events", eventsRouter);

const PORT = process.env.PORT ?? 3001;

// liste on the port
app.listen(PORT, () => console.log(`Running app on PORT ${PORT}`));