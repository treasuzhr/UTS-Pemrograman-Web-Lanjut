const FilterResep = ({ filter, setFilter, setHalaman }) => {
  const handleChange = (e) => {
    setFilter({ ...filter, [e.target.name]: e.target.value })
    setHalaman(1)
  }

  return (
    <div className="filter-resep">
      <select name="kategori" value={filter.kategori} onChange={handleChange}>
        <option value="">Semua Kategori</option>
        <option value="Makanan Utama">Makanan Utama</option>
        <option value="Dessert">Dessert</option>
        <option value="Minuman">Minuman</option>
      </select>

      <select name="kesulitan" value={filter.kesulitan} onChange={handleChange}>
        <option value="">Semua Kesulitan</option>
        <option value="Mudah">Mudah</option>
        <option value="Sedang">Sedang</option>
        <option value="Sulit">Sulit</option>
      </select>
    </div>
  )
}

export default FilterResep