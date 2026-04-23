const express = require('express')
const router = express.Router()
const { getAllResep, addResep } = require('../controllers/resepController')
const validateResep = require('../middlewares/validateResep')

// GET /resepUMKM
router.get('/', getAllResep)

// POST /resepUMKM
router.post('/', validateResep, addResep)

module.exports = router