require("dotenv").config()
const express = require("express");
const cors = require("cors");
const resumeRouter = require("./routes/resume").default;
const jobsRouter = require("./routes/jobs").default;

const app = express();
app.use(express.json());
app.use(cors())
app.use("/", resumeRouter,jobsRouter);
app.listen(8000, () => {
    console.log("Resumely Server Running")
});