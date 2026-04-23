const db = require('../database')

// GET semua resep
const getAllResep = (req, res) => {
  db.all('SELECT * FROM resep', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message })
    
    // Parse bahan & langkah dari string ke array
    const resep = rows.map(r => ({
      ...r,
      bahan: JSON.parse(r.bahan),
      langkah: JSON.parse(r.langkah)
    }))
    
    res.json(resep)
  })
}

// POST tambah resep
const addResep = (req, res) => {
  const { nama, kategori, kesulitan, bahan, langkah } = req.body

  db.run(
    `INSERT INTO resep (nama, kategori, kesulitan, bahan, langkah) 
     VALUES (?, ?, ?, ?, ?)`,
    [nama, kategori, kesulitan, JSON.stringify(bahan), JSON.stringify(langkah)],
    function(err) {
      if (err) return res.status(500).json({ error: err.message })
      res.json({ id: this.lastID, message: 'Resep berhasil ditambahkan!' })
    }
  )
}

module.exports = { getAllResep, addResep }