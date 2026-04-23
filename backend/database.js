const sqlite3 = require('sqlite3').verbose()

const db = new sqlite3.Database('./database.db', (err) => {
  if (err) console.error(err)
  else console.log('Database terhubung!')
})

db.run(`
  CREATE TABLE IF NOT EXISTS resep (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nama TEXT NOT NULL,
    kategori TEXT NOT NULL,
    kesulitan TEXT NOT NULL,
    bahan TEXT NOT NULL,
    langkah TEXT NOT NULL
  )
`)

module.exports = db