import React, { useState, useEffect } from 'react';
import { fetchProject, enrichProject, generateProduct } from '../lib/api';

export default function ProjectDetail({ id }) {
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProject(id).then(data => { setProject(data); setLoading(false); });
  }, [id]);

  const handleEnrich = async () => {
    await enrichProject(id);
    const updated = await fetchProject(id);
    setProject(updated);
  };

  const downloadProduct = async (type) => {
    const blob = await generateProduct(id, type);
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${type}-${id}.pdf`;
    a.click();
  };

  if (loading) return <div>Loading...</div>;
  if (!project) return <div>Project not found</div>;

  const data = project.structured_data || {};
  return (
    <div>
      <h2 className="text-xl font-semibold">{project.permit_id}</h2>
      <p><strong>Address:</strong> {data.address || 'N/A'}</p>
      <p><strong>Valuation:</strong> ${data.valuation || 'N/A'}</p>
      <p><strong>Status:</strong> {project.status}</p>
      <p><strong>Contractor:</strong> {data.contractor || 'N/A'}</p>
      <p><strong>Owner:</strong> {data.owner || 'N/A'}</p>
      <p><strong>RAS:</strong> {data.ras || 'VERIFICATION REQUIRED'}</p>
      <button onClick={handleEnrich} className="bg-blue-500 text-white px-4 py-2 rounded mt-2">
        Enrich Entities
      </button>
      <div className="mt-4 space-x-2">
        <button onClick={() => downloadProduct('brief')} className="bg-green-500 text-white px-4 py-2 rounded">Brief</button>
        <button onClick={() => downloadProduct('dossier')} className="bg-purple-500 text-white px-4 py-2 rounded">Dossier</button>
        <button onClick={() => downloadProduct('contact')} className="bg-yellow-500 text-white px-4 py-2 rounded">Contact Matrix</button>
      </div>
    </div>
  );
}
