import React from 'react';
import '../styles/AbilityPreviewWindow.css';

const AbilityPreviewWindow = ({ ability, onClose }) => {
  if (!ability) return null;

  return (
    <div className="modal-backdrop sub-modal" onClick={onClose}>
      <div className="modal-window video-modal" onClick={(e) => e.stopPropagation()}>
        <header className="modal-header">
          <h2 className="modal-title">{ability.displayName} Preview</h2>
          <button className="modal-close" onClick={onClose}>&times;</button>
        </header>
        <div className="modal-body video-body">
          <div className="video-container">
            <div className="video-placeholder-large">
              <span className="play-icon">▶</span>
              <p>Video Preview for {ability.displayName}</p>
              <p className="sub-text">(Video source not available in public API data)</p>
            </div>
          </div>
          <div className="ability-description-small">
            {ability.description}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AbilityPreviewWindow;
