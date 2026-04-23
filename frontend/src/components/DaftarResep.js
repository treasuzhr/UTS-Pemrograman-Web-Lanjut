import KartuResep from './KartuResep'

const DaftarResep = ({ resep }) => {
  return (
    <div className="daftar-resep">
      {resep.map(item => (
        <KartuResep
          key={item.id}
          data={item}
        />
      ))}
    </div>
  )
}

export default DaftarResep