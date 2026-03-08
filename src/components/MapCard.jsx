import React from 'react';
import '../styles/MapCard.css';

const MapCard = ({ map, onClick }) => {
  return (
    <div className="agent-card" onClick={onClick}>
      <div className="agent-image-container">
        <img src={map.listViewIcon} alt={map.displayName} className="agent-image" />
      </div>
      <div className="agent-info">
        <h3 className="agent-name">{map.displayName}</h3>
      </div>
    </div>
  );
};

export default MapCard;
