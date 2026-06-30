const express = require("express")
const router = express.Router()

const streams = require("../data/streams.json")

router.get("/", (req, res) => {

  res.json({
    success: true,
    count: streams.length,
    data: streams
  })

})

module.exports = router