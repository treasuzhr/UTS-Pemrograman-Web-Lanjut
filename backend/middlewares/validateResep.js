const validateResep = (req, res, next) => {
  const { nama, bahan, langkah } = req.body

  if (!nama) {
    return res.status(400).json({ error: 'Nama resep wajib diisi!' })
  }
  if (!bahan || bahan.length === 0) {
    return res.status(400).json({ error: 'Minimal isi 1 bahan!' })
  }
  if (!langkah || langkah.length === 0) {
    return res.status(400).json({ error: 'Minimal isi 1 langkah!' })
  }

  next()
}

module.exports = validateResep