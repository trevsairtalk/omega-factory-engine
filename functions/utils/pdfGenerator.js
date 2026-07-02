import PDFDocument from 'pdfkit';
import { Parser } from 'json2csv';

export async function generateBrief(project) {
  const doc = new PDFDocument();
  const buffers = [];
  doc.on('data', buffers.push.bind(buffers));
  doc.on('end', () => {});
  doc.fontSize(18).text('Project Brief', { align: 'center' });
  doc.moveDown();
  const data = project.structured_data || {};
  doc.fontSize(12).text(`Permit ID: ${project.permit_id}`);
  doc.text(`Address: ${data.address || 'N/A'}`);
  doc.text(`Valuation: $${data.valuation || 'N/A'}`);
  doc.text(`Description: ${data.description || 'N/A'}`);
  doc.text(`Start Date: ${data.start_date || 'TBD'}`);
  doc.text(`Contractor: ${data.contractor || 'N/A'}`);
  doc.text(`Owner: ${data.owner || 'N/A'}`);
  doc.text(`RAS: ${data.ras || 'VERIFICATION REQUIRED'}`);
  doc.end();
  return Buffer.concat(buffers);
}

export async function generateDossier(project) {
  return generateBrief(project);
}

export async function generateContactMatrix(project) {
  const entities = project.enriched_entities || {};
  const rows = [
    { role: 'Owner', name: entities.owner?.name || 'N/A', phone: entities.owner?.phone || '', confidence: entities.owner?.confidence || 0 },
    { role: 'RAS', name: entities.ras?.name || 'N/A', phone: entities.ras?.phone || '', confidence: entities.ras?.confidence || 0 },
    { role: 'Contractor', name: entities.contractor?.name || 'N/A', phone: entities.contractor?.phone || '', confidence: entities.contractor?.confidence || 0 },
  ];
  const parser = new Parser({ fields: ['role', 'name', 'phone', 'confidence'] });
  return parser.parse(rows);
}
