// src/App.jsx
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Card from './components/card';
import './index.css';

// ⚠️ Reemplaza esta URL con la que te dio Cloudflare al desplegar
const MICROSERVICIO_URL = 'https://mi-microservicio-gemas.rex-gemas.workers.dev';

function App() {
  const [modoOscuro, setModoOscuro] = useState(false);
  const [busqueda, setBusqueda] = useState('');
  const [gemas, setGemas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (modoOscuro) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [modoOscuro]);

  // 🔽 NUEVO: traer las gemas del microservicio
  useEffect(() => {
    async function cargarGemas() {
      try {
        setCargando(true);
        const respuesta = await fetch(MICROSERVICIO_URL);
        if (!respuesta.ok) throw new Error(`Error ${respuesta.status}`);
        const data = await respuesta.json();
        setGemas(data);
      } catch (err) {
        console.error('Error al cargar gemas:', err);
        setError('No se pudieron cargar las gemas. Intenta de nuevo más tarde.');
      } finally {
        setCargando(false);
      }
    }
    cargarGemas();
  }, []);

  const gemasFiltradas = gemas.filter((gema) =>
    gema.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="app-container">
      <Navbar modoOscuro={modoOscuro} setModoOscuro={setModoOscuro} />

      <header id="consulta" className="hero-section">
        <p className="hero-subtitle">GEMOLOGÍA Y ENERGÍA • PIEDRAS EN BRUTO</p>
        <h1 className="hero-title">
          Descubre el poder <br />
          oculto en las <span className="highlight">piedras</span>
        </h1>
        <p className="hero-text">
          Explora la dureza, las propiedades y los misterios de las gemas en su estado más puro.
        </p>
        <button className="cta-button">Empezar la consulta →</button>
      </header>

      <section id="coleccion" className="collection-section">
        <div className="section-header">
          <h2>Nuestra Colección</h2>
          <input
            type="text"
            placeholder="Buscar gema..."
            className="search-input"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>

        <div className="cards-grid">
          {cargando ? (
            <p className="no-results">Cargando gemas desde la nube... 💎</p>
          ) : error ? (
            <p className="no-results">{error}</p>
          ) : gemasFiltradas.length > 0 ? (
            gemasFiltradas.map((gema) => (
              <Card key={gema.id} gema={gema} />
            ))
          ) : (
            <p className="no-results">No se encontraron gemas con ese nombre.</p>
          )}
        </div>
      </section>
    </div>
  );
}

export default App;