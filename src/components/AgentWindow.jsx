import React, { useEffect, useState } from 'react';
import AbilityPreviewWindow from './AbilityPreviewWindow';
import '../styles/AgentWindow.css';

const AgentWindow = ({ agent, onClose }) => {
  // const [selectedAbility, setSelectedAbility] = useState(null);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  if (!agent) return null;

  const abilityMap = {
    'Grenade': 'C',
    'Ability1': 'Q',
    'Ability2': 'E',
    'Ultimate': 'X',
  };

  const abilities = agent.abilities.filter(a => abilityMap[a.slot]);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-window" onClick={(e) => e.stopPropagation()}>
        <header className="modal-header">
          <h2>{agent.displayName}</h2>
          <button onClick={onClose} style={{fontSize: '2rem'}}>&times;</button>
        </header>
        
        <div className="modal-body">
          <div className="modal-portrait-container">
            {agent.background && (
              <img src={agent.background} alt="" className="agent-bg-image" />
            )}
            <img 
              src={agent.fullPortraitV2 || agent.fullPortrait} 
              alt={agent.displayName} 
              className="modal-portrait" 
            />
          </div>
          
          <div className="modal-info">
            <div className="modal-section">
              <h3>Story</h3>
              <p className="agent-description">{agent.description}</p>
            </div>

            <div className="modal-section">
              <h3>Abilities</h3>
              <div className="abilities-row">
                {abilities.map((ability) => (
                  <div key={ability.slot} className="ability-detail-box">
                    <img src={ability.displayIcon} alt="" className="ability-icon-small" />
                    <span className="ability-detail-name">{ability.displayName}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 
      {selectedAbility && (
        <AbilityPreviewWindow 
          ability={selectedAbility} 
          onClose={() => setSelectedAbility(null)} 
        />
      )} 
      */}
    </div>
  );
};

export default AgentWindow;
