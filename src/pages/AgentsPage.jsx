import React, { useState, useEffect } from 'react';
import AgentCard from '../components/AgentCard';
import AgentWindow from '../components/AgentWindow';
import '../styles/AgentsPage.css';

const AgentsPage = () => {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAgent, setSelectedAgent] = useState(null);

  useEffect(() => {
    fetch('https://valorant-api.com/v1/agents?isPlayableCharacter=true')
      .then(res => res.json())
      .then(data => {
        setAgents(data.data);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="loading">Loading...</div>;

  const roleGroups = agents.reduce((acc, agent) => {
    const role = agent.role?.displayName || 'Other';
    if (!acc[role]) acc[role] = [];
    acc[role].push(agent);
    return acc;
  }, {});

  const roles = Object.keys(roleGroups).sort();

  return (
    <div className="agents-page">
      <h1 className="page-title">Agents</h1>

      {roles.map(role => (
        <div key={role} className="role-section">
          <div className="role-header">
            <h3>{role}</h3>
            <span>({roleGroups[role].length})</span>
          </div>
          <div className="agents-grid">
            {roleGroups[role].map(agent => (
              <AgentCard 
                key={agent.uuid} 
                agent={agent} 
                onClick={() => setSelectedAgent(agent)}
              />
            ))}
          </div>
        </div>
      ))}

      {selectedAgent && (
        <AgentWindow 
          agent={selectedAgent} 
          onClose={() => setSelectedAgent(null)} 
        />
      )}
    </div>
  );
};

export default AgentsPage;
