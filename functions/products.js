import { supabase } from './utils/db.js';
import { generateBrief, generateDossier, generateContactMatrix } from './utils/pdfGenerator.js';

export const handler = async (event) => {
  const id = event.path.split('/').pop();
  const type = event.queryStringParameters.type || 'brief';

  const { data: project } = await supabase
    .from('permits')
    .select('*')
    .eq('id', id)
    .single();

  if (!project) return { statusCode: 404, body: 'Project not found' };

  let pdfBuffer, fileName;
  switch (type) {
    case 'brief':
      pdfBuffer = await generateBrief(project);
      fileName = `brief-${id}.pdf`;
      break;
    case 'dossier':
      pdfBuffer = await generateDossier(project);
      fileName = `dossier-${id}.pdf`;
      break;
    case 'contact':
      pdfBuffer = await generateContactMatrix(project);
      fileName = `contact-${id}.csv`;
      break;
    default:
      return { statusCode: 400, body: 'Invalid type' };
  }

  return {
    statusCode: 200,
    headers: {
      'Content-Type': type === 'contact' ? 'text/csv' : 'application/pdf',
      'Content-Disposition': `attachment; filename="${fileName}"`,
    },
    body: pdfBuffer.toString('base64'),
    isBase64Encoded: true,
  };
};
