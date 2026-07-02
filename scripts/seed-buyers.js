const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_KEY);

const buyers = [
  { vertical: 'Contractors', name: 'ABC General Contractors', specialty: 'General', phone: '555-1111' },
  { vertical: 'Material Suppliers', name: 'XYZ Concrete Supply', specialty: 'Concrete', phone: '555-2222' },
  { vertical: 'RASes', name: 'Accessibility Consultants', specialty: 'RAS', phone: '555-3333' },
];

async function seed() {
  for (const b of buyers) {
    await supabase.from('buyer_ecosystem').insert(b);
  }
  console.log('Buyers seeded');
}

seed().catch(console.error);
