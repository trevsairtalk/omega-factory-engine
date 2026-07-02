const axios = require('axios');
const cheerio = require('cheerio');
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_KEY);

const JURISDICTION = process.env.JURISDICTION || 'El Paso';
const MIN_VALUE = 50000;
const STATUSES = ['Project Registered', 'Review Complete'];
const TABS_SEARCH_URL = 'https://www.tdlr.texas.gov/TABS/Search';

async function searchTABS(params) {
  const formData = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== '') {
      formData.append(key, value);
    }
  }
  const response = await axios.post(TABS_SEARCH_URL, formData.toString(), {
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    },
    maxRedirects: 5,
  });
  return response.data;
}

function parseSearchResults(html) {
  const $ = cheerio.load(html);
  const permits = [];
  $('table tbody tr').each((i, row) => {
    const cols = $(row).find('td');
    if (cols.length < 3) return;
    const link = $(cols[0]).find('a');
    const permitId = link.text().trim();
    const detailUrl = link.attr('href');
    if (!permitId || !detailUrl) return;
    let status = '';
    for (let j = 0; j < cols.length; j++) {
      const text = $(cols[j]).text().trim();
      if (STATUSES.includes(text)) {
        status = text;
        break;
      }
    }
    if (!status) return;
    permits.push({
      permitId,
      status,
      detailUrl: detailUrl.startsWith('http') ? detailUrl : `https://www.tdlr.texas.gov${detailUrl}`,
    });
  });
  return permits;
}

async function fetchPermitDetail(url) {
  const response = await axios.get(url, {
    headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
  });
  return response.data;
}

async function permitExists(permitId) {
  const { data } = await supabase
    .from('permits')
    .select('permit_id')
    .eq('permit_id', permitId)
    .single();
  return !!data;
}

async function insertPermit(permitId, status, detailUrl, rawHtml) {
  const { error } = await supabase
    .from('permits')
    .insert({
      permit_id: permitId,
      status: status,
      permit_url: detailUrl,
      raw_data: { html: rawHtml },
      created_at: new Date().toISOString(),
    });
  if (error) {
    console.error(`Failed to insert ${permitId}:`, error.message);
  } else {
    console.log(`✅ Inserted permit ${permitId}`);
  }
}

async function scrapeTABS() {
  console.log(`🔄 Starting TABS scrape for ${JURISDICTION}...`);
  for (const status of STATUSES) {
    let page = 1;
    let hasMore = true;
    while (hasMore) {
      console.log(`  🔍 Searching status: ${status}, page ${page}...`);
      const params = {
        County: JURISDICTION,
        Status: status,
        MinValue: MIN_VALUE.toString(),
        Page: page.toString(),
      };
      try {
        const html = await searchTABS(params);
        const permits = parseSearchResults(html);
        if (permits.length === 0) {
          console.log(`    No more results for ${status}.`);
          hasMore = false;
          break;
        }
        for (const permit of permits) {
          if (await permitExists(permit.permitId)) {
            console.log(`    ⏭️  ${permit.permitId} already exists, skipping.`);
            continue;
          }
          console.log(`    📄 Fetching detail for ${permit.permitId}...`);
          const detailHtml = await fetchPermitDetail(permit.detailUrl);
          await insertPermit(permit.permitId, permit.status, permit.detailUrl, detailHtml);
        }
        if (permits.length < 10) {
          hasMore = false;
        } else {
          page++;
          await new Promise(resolve => setTimeout(resolve, 1000));
        }
      } catch (err) {
        console.error(`    ❌ Error on page ${page}:`, err.message);
        hasMore = false;
      }
    }
  }
  console.log('✅ Scraping completed.');
}

scrapeTABS().catch(console.error);
