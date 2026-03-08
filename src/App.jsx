import React, { useState } from 'react';
import Layout from './components/Layout';
import AgentsPage from './pages/AgentsPage';
import MapsPage from './pages/MapsPage';
import './styles/App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('agents');

  return (
    <Layout onNavigate={setCurrentPage} currentPage={currentPage}>
      {currentPage === 'agents' ? <AgentsPage /> : <MapsPage />}
    </Layout>
  );
}

export default App;
