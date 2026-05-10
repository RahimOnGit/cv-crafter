import puppeteer from 'puppeteer';
import path from 'path';
import fs from 'fs';

/**
 * Generate a PDF from the CV data.
 * For now, this is a stub that loads a simple HTML template.
 */
export async function generatePdf(cvData: any, profilePicPath?: string): Promise<Buffer> {
  const browser = await puppeteer.launch({
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });
  const page = await browser.newPage();
  // Simple HTML rendering – in real app you'd load a template and inject data
  const html = `<html><body><h1>${cvData.personal?.fullName || 'Name'}</h1></body></html>`;
  await page.setContent(html, { waitUntil: 'networkidle0' });
  const pdfBuffer = await page.pdf({ format: 'A4' });
  await browser.close();
  return pdfBuffer;
}
