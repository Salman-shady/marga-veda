const express = require("express")
const router = express.Router()

const jobs = require("../data/jobs.json")

router.get("/", (req, res) => {

  res.json({
    success: true,
    count: jobs.length,
    data: jobs
  })

})

module.exports = router