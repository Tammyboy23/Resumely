require("dotenv").config()
const express = require("express");
const cors = require("cors");
const resumeRouter = require("./routes/resume").default;

const app = express();
app.use(express.json());
app.use(cors())
app.use("/", resumeRouter);
app.listen(8000, () => {
    console.log("Resumely Server Running")
});