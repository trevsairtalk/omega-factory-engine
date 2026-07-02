import { supabase } from './utils/db.js';

export const handler = async (event) => {
  const id = event.path.split('/').pop();
  const { data, error } = await supabase
    .from('permits')
    .select('*')
    .eq('id', id)
    .single();

  if (error) return { statusCode: 404, body: JSON.stringify({ error }) };
  return { statusCode: 200, body: JSON.stringify(data) };
};
