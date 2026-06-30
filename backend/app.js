const express = require("express")
const cors = require("cors")

const streamsRoute = require("./routes/streams")
const coursesRoute = require("./routes/courses")
const jobsRoute = require("./routes/jobs")

const app = express()

app.use(cors())
app.use(express.json())

// Routes
app.use("/api/streams", streamsRoute)
app.use("/api/courses", coursesRoute)
app.use("/api/jobs", jobsRoute)

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "MargaVeda Backend Running 🚀"
  })
})

const PORT = 5000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})