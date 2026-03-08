import React from 'react';
import '../styles/AgentCard.css';

const AgentCard = ({ agent, onClick }) => {
  return (
    <div className="agent-card" onClick={onClick}>
      <div className="agent-image-container">
        {agent.background && (
          <img src={agent.background} alt="" className="agent-card-bg" />
        )}
        <img src={agent.displayIcon} alt={agent.displayName} className="agent-image" />
      </div>
      <div className="agent-info">
        <h3 className="agent-name">{agent.displayName}</h3>
      </div>
    </div>
  );
};

export default AgentCard;
