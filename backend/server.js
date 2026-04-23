const express = require('express')
const cors = require('cors')
const resepRoutes = require('./routes/resepRoutes')
const db = require('./database')

const app = express()

// Middleware global
app.use(cors())
app.use(express.json())

// Routes
app.use('/resepUMKM', resepRoutes)

app.listen(5000, () => {
  console.log('Server jalan di port 5000')
})