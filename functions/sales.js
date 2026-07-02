import { supabase } from './utils/db.js';

export const handler = async (event) => {
  const { projectId, buyerId, productType } = JSON.parse(event.body);

  const { error } = await supabase
    .from('sales_pipeline')
    .insert({
      permit_id: projectId,
      buyer_id: buyerId,
      product_type: productType,
      email_sent_at: new Date().toISOString(),
      status: 'sent',
    });

  if (error) return { statusCode: 500, body: JSON.stringify({ error }) };

  return { statusCode: 200, body: JSON.stringify({ success: true }) };
};
