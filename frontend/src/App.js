import { useState, useEffect } from "react";
import DaftarResep from './components/DaftarResep';
import FilterResep from './components/FilterResep';
import ModalResep from './components/ModalResep';
import './App.css'

function App() {
    const [resep, setResep] = useState([]);
    const [filter, setFilter] = useState({ kategori: '', kesulitan: '' });
    const [showModal, setShowModal] = useState(false);
    const [halaman, setHalaman] = useState(1);
    const resepPerHalaman = 6;

    useEffect(() => {
        fetch('http://localhost:5000/resepUMKM')
            .then(res => res.json())
            .then(data => setResep(data))
    }, [])
    
    const resepFiltered = resep.filter(r => {
        return (
            (filter.kategori === '' || r.kategori === filter.kategori) &&
            (filter.kesulitan === '' || r.kesulitan === filter.kesulitan)
        );
    });

    const totalHalaman = Math.ceil(resepFiltered.length / resepPerHalaman);
    const resepDitampilkan = resepFiltered.slice(
        (halaman - 1) * resepPerHalaman,
        halaman * resepPerHalaman
    );

    const tambahResep = async (resepBaru) => {
        try {
            const response = await fetch('http://localhost:5000/resepUMKM', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(resepBaru)
            })

            if (response.ok) {
                const semuaResep = await fetch('http://localhost:5000/resepUMKM')
                const data = await semuaResep.json()
                setResep(data)
                setShowModal(false)
            }
        } catch (err) {
            alert('Gagal tambah resep!')
        }
    }

    return (
        <div className="app">
            <h1>Resep Makanan Nusantara</h1>

            <button onClick={() => setShowModal(true)}>+ Tambah Resep</button>

            <FilterResep filter={filter} setFilter={setFilter} setHalaman={setHalaman} />

            <DaftarResep resep={resepDitampilkan} />

            <div className="pagination">
                {Array.from({ length: totalHalaman }, (_, i) => (
                    <button
                        key={i + 1}
                        onClick={() => setHalaman(i + 1)}
                        className={halaman === i + 1 ? 'aktif' : ''}
                    >
                        {i + 1}
                    </button>
                ))}
            </div>

            {showModal && (
                <ModalResep
                    onClose={() => setShowModal(false)}
                    onSubmit={tambahResep}
                />
            )}
        </div>
    );
}

export default App;