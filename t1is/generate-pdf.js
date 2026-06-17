import { createServer } from 'vite';
import { exec } from 'child_process';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const browserPaths = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'
];

async function generate() {
  console.log('Starting local dev server to render PDF...');
  const server = await createServer({
    configFile: false,
    root: __dirname,
    server: {
      port: 5173
    }
  });

  await server.listen();
  console.log('Server is listening on http://localhost:5173');

  // Find an available browser binary
  let browserPath = null;
  for (const p of browserPaths) {
    if (fs.existsSync(p)) {
      browserPath = p;
      break;
    }
  }

  if (!browserPath) {
    console.error('Error: Neither Chrome nor Microsoft Edge was found in standard Windows directories.');
    console.error('Please verify your Chrome or Microsoft Edge installation path.');
    await server.close();
    process.exit(1);
  }

  console.log(`Using browser binary: ${browserPath}`);
  
  const pdfPath = path.join(__dirname, 'Aura_UX_Case_Study.pdf');
  
  // Note: --no-margins is NOT standard in older chrome, but Chrome headless supports margins configurations or defaults.
  // We specify standard headless print options
  const command = `"${browserPath}" --headless --disable-gpu --print-to-pdf="${pdfPath}" http://localhost:5173/`;

  console.log('Executing headless printing...');
  exec(command, async (error, stdout, stderr) => {
    if (error) {
      console.error(`Execution error: ${error.message}`);
      await server.close();
      process.exit(1);
    }
    
    console.log('Headless browser printing command executed.');
    if (fs.existsSync(pdfPath)) {
      const stats = fs.statSync(pdfPath);
      console.log(`Success! PDF file generated at: ${pdfPath} (${(stats.size / 1024).toFixed(1)} KB)`);
    } else {
      console.error('Error: PDF generation command succeeded but file not found in directory.');
    }
    
    await server.close();
    process.exit(0);
  });
}

generate().catch(err => {
  console.error('Error generating PDF:', err);
  process.exit(1);
});
