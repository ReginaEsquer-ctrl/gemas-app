// src/components/Card.jsx
import { useState } from 'react';
import { X } from 'lucide-react'; 

export default function Card({ gema }) {
  const [mostrarModal, setMostrarModal] = useState(false);

  return (
    <>
      <div className="card">
        <div className="card-header">
          <span className="card-number">#{gema.id}</span>
        </div>
        
        <div className="card-image-container">
          <img src={gema.imagen} alt={gema.nombre} className="card-image" />
        </div>
        
        <div className="card-content">
          <h2>{gema.nombre}</h2>
          
          <div className="hardness-bar-container">
            <div className="hardness-label">
              <span>Dureza Mohs</span>
              <span className="hardness-value">{gema.durezaTexto}</span>
            </div>
            <div className="hardness-bar-bg">
              <div 
                className="hardness-bar-fill" 
                style={{ width: `${(gema.durezaValor / 10) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="tech-specs">
            <div className="spec-row">
              <span className="spec-label">Tenacidad:</span>
              <span className="spec-value">{gema.tenacidad}</span>
            </div>
            <div className="spec-row">
              <span className="spec-label">Fractura:</span>
              <span className="spec-value">{gema.fractura}</span>
            </div>
            <div className="spec-row">
              <span className="spec-label">Raya:</span>
              <span className="spec-value">{gema.raya}</span>
            </div>
          </div>

          <p className="card-description">{gema.descripcion}</p>
        </div>
        
        <button className="card-btn" onClick={() => setMostrarModal(true)}>
          Ver ficha técnica completa
        </button>
      </div>

      {/* --- VENTANA MODAL --- */}
      {mostrarModal && (
        <div className="modal-overlay" onClick={() => setMostrarModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setMostrarModal(false)}>
              <X size={24} />
            </button>
            
            <div className="modal-header">
              <img src={gema.imagen} alt={gema.nombre} className="modal-image" />
              <div>
                <h2>{gema.nombre}</h2>
                <p className="modal-desc">{gema.descripcion}</p>
              </div>
            </div>

            <h3 className="modal-subtitle">Propiedades Físicas Completas</h3>
            
            <div className="modal-grid">
              <div className="modal-spec">
                <span className="spec-label">Dureza:</span>
                <span className="spec-value">{gema.durezaTexto}</span>
              </div>
              <div className="modal-spec">
                <span className="spec-label">Tenacidad:</span>
                <span className="spec-value">{gema.tenacidad}</span>
              </div>
              <div className="modal-spec">
                <span className="spec-label">Exfoliación:</span>
                <span className="spec-value">{gema.exfoliacion}</span>
              </div>
              <div className="modal-spec">
                <span className="spec-label">Fractura:</span>
                <span className="spec-value">{gema.fractura}</span>
              </div>
              <div className="modal-spec">
                <span className="spec-label">Raya:</span>
                <span className="spec-value">{gema.raya}</span>
              </div>
              <div className="modal-spec">
                <span className="spec-label">Peso Específico:</span>
                <span className="spec-value">{gema.pesoEspecifico}</span>
              </div>
              <div className="modal-spec">
                <span className="spec-label">Estabilidad Química:</span>
                <span className="spec-value">{gema.estabilidad}</span>
              </div>
              <div className="modal-spec">
                <span className="spec-label">Estructura Cristalina:</span>
                <span className="spec-value">{gema.estructura}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}