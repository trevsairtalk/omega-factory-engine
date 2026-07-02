import React, { useState, useEffect } from 'react';
import { fetchPermits } from './lib/api';
import ProjectsList from './components/ProjectsList';
import ProjectDetail from './components/ProjectDetail';
import BuyerEcosystem from './components/BuyerEcosystem';

function App() {
  const [projects, setProjects] = useState([]);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    fetchPermits().then(setProjects);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">🧠 Omega-Factory Intelligence Engine</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 bg-white p-4 rounded shadow">
          <ProjectsList projects={projects} onSelect={setSelectedId} />
        </div>
        <div className="md:col-span-2 bg-white p-4 rounded shadow">
          {selectedId ? (
            <>
              <ProjectDetail id={selectedId} />
              <BuyerEcosystem id={selectedId} />
            </>
          ) : (
            <p>Select a project</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
