import React, { useState, useEffect } from 'react';
import MapCard from '../components/MapCard';
import MapWindow from '../components/MapWindow';
import '../styles/MapsPage.css';

const MapsPage = () => {
  const [maps, setMaps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMap, setSelectedMap] = useState(null);

  useEffect(() => {
    fetch('https://valorant-api.com/v1/maps')
      .then(res => res.json())
      .then(data => {
        const validMaps = data.data.filter(m => m.displayIcon);
        setMaps(validMaps);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="maps-page">
      <h1 className="page-title">Maps</h1>

      <div className="agents-grid">
        {maps.map((map) => (
          <MapCard 
            key={map.uuid} 
            map={map} 
            onClick={() => setSelectedMap(map)}
          />
        ))}
      </div>

      {selectedMap && (
        <MapWindow 
          map={selectedMap} 
          onClose={() => setSelectedMap(null)} 
        />
      )}
    </div>
  );
};

export default MapsPage;
