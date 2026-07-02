import { supabase } from './utils/db.js';

export const handler = async (event) => {
  const id = event.path.split('/').pop();
  const mockBuyers = [
    {
      id: 'b1',
      vertical: 'Contractors',
      name: 'ABC General Contractors',
      pain_points: 'Need work pipeline',
      urgency_signal: 'Project start within 60 days',
      product_fit: 'brief',
    },
    {
      id: 'b2',
      vertical: 'Material Suppliers',
      name: 'XYZ Concrete Supply',
      pain_points: 'Immediate material demand',
      urgency_signal: 'Large square footage',
      product_fit: 'dossier',
    },
    {
      id: 'b3',
      vertical: 'RASes',
      name: 'Accessibility Consultants Inc.',
      pain_points: 'Need clients',
      urgency_signal: 'Missing RAS on permit',
      product_fit: 'contact_matrix',
    },
  ];

  return { statusCode: 200, body: JSON.stringify(mockBuyers) };
};
