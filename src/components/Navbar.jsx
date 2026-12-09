// src/components/Navbar.jsx
import { Menu, Sun, Moon } from 'lucide-react';

export default function Navbar({ modoOscuro, setModoOscuro }) {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <button className="icon-btn"><Menu size={24} /></button>
        <div className="logo">
          <span className="logo-icon">💎</span>
          <div>
            <h1>El Oráculo</h1>
            <p>DE LAS GEMAS</p>
          </div>
        </div>
      </div>
      
      <div className="nav-right">
        <a href="#consulta" className="nav-link">Consulta</a>
        <a href="#coleccion" className="nav-link">La Colección</a>
        
        <button className="theme-toggle" onClick={() => setModoOscuro(!modoOscuro)}>
          {modoOscuro ? <Sun size={16} /> : <Moon size={16} />}
          <span>{modoOscuro ? 'NOCHE' : 'DÍA'}</span>
        </button>
      </div>
    </nav>
  );
}
