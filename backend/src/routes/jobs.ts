const express = require('express')
const router = express.Router()
const {jobsListings} = require('../controllers/jobsController')

router.get("/jobs", jobsListings)

export default router;