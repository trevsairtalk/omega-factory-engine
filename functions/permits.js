import { supabase } from './utils/db.js';

export const handler = async (event) => {
  const { data, error } = await supabase
    .from('permits')
    .select('id, permit_id, status, structured_data')
    .order('created_at', { ascending: false });

  if (error) return { statusCode: 500, body: JSON.stringify({ error }) };
  return { statusCode: 200, body: JSON.stringify(data) };
};
