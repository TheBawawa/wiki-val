import React, { useEffect } from 'react';
import '../styles/MapWindow.css';

const MapWindow = ({ map, onClose }) => {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  if (!map) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-window" onClick={(e) => e.stopPropagation()}>
        <header className="modal-header">
          <h2>{map.displayName}</h2>
          <button onClick={onClose} style={{fontSize: '2rem'}}>&times;</button>
        </header>
        
        <div className="modal-body" style={{justifyContent: 'center'}}>
          <img 
            src={map.displayIcon} 
            alt={map.displayName} 
            style={{maxWidth: '100%', height: 'auto'}} 
          />
        </div>
      </div>
    </div>
  );
};

export default MapWindow;
