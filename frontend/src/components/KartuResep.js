import { useState } from 'react'

const KartuResep = ({ data }) => {
  const [buka, setBuka] = useState(false)

  return (
    <div className="kartu-resep">
      <h2>{data.nama}</h2>
      <p>Kategori: {data.kategori}</p>
      <p>Kesulitan: {data.kesulitan}</p>

      <button onClick={() => setBuka(!buka)}>
        {buka ? '▲ Sembunyikan Langkah' : '▼ Lihat Langkah'}
      </button>

      <div className={`langkah-wrapper ${buka ? 'buka' : ''}`}>
        
        <h4>Bahan:</h4>
        <ul>
          {data.bahan.map((bahan, index) => (
            <li key={index}>• {bahan}</li>
          ))}
        </ul>

        <h4>Langkah:</h4>
        <ol>
          {data.langkah.map((langkah, index) => (
            <li key={index}>{langkah}</li>
          ))}
        </ol>

      </div>
    </div>
  )
}

export default KartuResep