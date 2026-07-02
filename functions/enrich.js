import { supabase } from './utils/db.js';
import { groqChat } from './utils/groqClient.js';
import { enrichOwner, enrichRAS, enrichContractor } from './utils/entityEnrichment.js';

export const handler = async (event) => {
  const id = event.path.split('/').pop();

  const { data: permit } = await supabase
    .from('permits')
    .select('raw_data')
    .eq('id', id)
    .single();

  if (!permit) return { statusCode: 404, body: 'Not found' };

  const prompt = `Extract the following fields from this permit text: address, valuation, description, contractor, owner, architect, engineer, ras, status, filing_date, issue_date, start_date, completion_date. Return JSON. If missing, output "VERIFICATION_REQUIRED".\n\n${JSON.stringify(permit.raw_data)}`;
  const structured = await groqChat(prompt);

  const enriched = {
    owner: await enrichOwner(structured.owner, structured.address),
    ras: await enrichRAS(structured.ras),
    contractor: await enrichContractor(structured.contractor),
  };

  await supabase
    .from('permits')
    .update({
      structured_data: structured,
      enriched_entities: enriched,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id);

  return { statusCode: 200, body: JSON.stringify({ success: true }) };
};
