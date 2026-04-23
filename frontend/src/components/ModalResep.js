import FormTambahResep from './FormTambahResep'

const ModalResep = ({ onClose, onSubmit }) => {
  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <button className="modal-close" onClick={onClose}>✕</button>
        <h2>Tambah Resep Baru</h2>
        <FormTambahResep onSubmit={onSubmit} />
      </div>
    </div>
  )
}

export default ModalResep