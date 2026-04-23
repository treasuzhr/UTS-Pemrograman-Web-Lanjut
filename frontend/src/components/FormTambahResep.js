import { useState } from 'react'

const FormTambahResep = ({ onSubmit }) => {
  const [form, setForm] = useState({
    nama: '',
    kategori: 'Makanan Utama',
    kesulitan: 'Mudah',
    bahan: [''],
    langkah: ['']
  })

  // Update field biasa
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  // Update bahan/langkah
  const handleListChange = (type, index, value) => {
    const updated = [...form[type]]
    updated[index] = value
    setForm({ ...form, [type]: updated })
  }

  // Tambah field bahan/langkah
  const tambahField = (type) => {
    setForm({ ...form, [type]: [...form[type], ''] })
  }

  // Hapus field bahan/langkah
  const hapusField = (type, index) => {
    const updated = form[type].filter((_, i) => i !== index)
    setForm({ ...form, [type]: updated })
  }

  const handleSubmit = () => {
    // Validasi minimal 1 bahan & 1 langkah
    if (form.bahan.filter(b => b !== '').length === 0) {
      alert('Minimal isi 1 bahan!')
      return
    }
    if (form.langkah.filter(l => l !== '').length === 0) {
      alert('Minimal isi 1 langkah!')
      return
    }

    // Konfirmasi sebelum submit
    const konfirmasi = window.confirm('Yakin mau tambah resep ini?')
    if (!konfirmasi) return

    onSubmit(form)
    alert('Resep berhasil ditambahkan!')
  }

  return (
    <div className="form-resep">
      <input
        name="nama"
        placeholder="Nama Resep"
        value={form.nama}
        onChange={handleChange}
      />

      <select name="kategori" value={form.kategori} onChange={handleChange}>
        <option value="Makanan Utama">Makanan Utama</option>
        <option value="Dessert">Dessert</option>
        <option value="Minuman">Minuman</option>
      </select>

      <select name="kesulitan" value={form.kesulitan} onChange={handleChange}>
        <option value="Mudah">Mudah</option>
        <option value="Sedang">Sedang</option>
        <option value="Sulit">Sulit</option>
      </select>

      {/* Dynamic Bahan */}
      <h4>Bahan-bahan:</h4>
      {form.bahan.map((b, i) => (
        <div key={i} style={{ display: 'flex', gap: '8px' }}>
            <input
                placeholder={`Bahan ${i + 1}`}
                value={b}
                onChange={(e) => handleListChange('bahan', i, e.target.value)}
            />
        <button onClick={() => hapusField('bahan', i)}>✕</button>
        </div>
      ))}
      <button onClick={() => tambahField('bahan')}>+ Tambah Bahan</button>

      {/* Dynamic Langkah */}
      <h4>Langkah-langkah:</h4>
      {form.langkah.map((l, i) => (
        <div key={i} style={{ display: 'flex', gap: '8px' }}>
          <input
            placeholder={`Langkah ${i + 1}`}
            value={l}
            onChange={(e) => handleListChange('langkah', i, e.target.value)}
          />
          <button onClick={() => hapusField('langkah', i)}>✕</button>
        </div>
      ))}
      <button onClick={() => tambahField('langkah')}>+ Tambah Langkah</button>

      <button onClick={handleSubmit}>Submit Resep</button>
    </div>
  )
}

export default FormTambahResep