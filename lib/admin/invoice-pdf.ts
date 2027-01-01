import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';
import { site } from '@/lib/site';

export type InvoicePdfData = {
  invoiceNumber: string;
  issueDate: string;
  dueDate: string | null;
  clientName: string;
  clientEmail: string | null;
  companyName: string;
  contractTitle: string;
  milestoneName: string;
  description: string;
  currency: string;
  amount: number;
  contractValue: number;
  paymentDetails?: string[];
};

const ink = '0.039 0.043 0.051';
const lime = '0.72 0.91 0.19';
const gray = '0.38 0.41 0.45';

function pdfText(value: string): string {
  const ascii = value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^\x20-\x7e]/g, '?');
  return ascii.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

function money(value: number, currency: string): string {
  try { return new Intl.NumberFormat('en', { style: 'currency', currency, minimumFractionDigits: 2 }).format(value); }
  catch { return `${currency} ${value.toFixed(2)}`; }
}

function text(content: string, x: number, y: number, size: number, color = ink, font = 'F1'): string {
  return `BT /${font} ${size} Tf ${color} rg ${x} ${y} Td (${pdfText(content)}) Tj ET\n`;
}

function wrap(value: string, max = 76): string[] {
  const words = value.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = '';
  for (const word of words) {
    if (line && `${line} ${word}`.length > max) { lines.push(line); line = word; }
    else line = line ? `${line} ${word}` : word;
  }
  if (line) lines.push(line);
  return lines;
}

/** A compact, single-page A4 invoice PDF with vector branding and no PDF dependency. */
export async function createInvoicePdf(data: InvoicePdfData): Promise<Buffer> {
  const navbarWordmark = await readFile(join(process.cwd(), 'public/brand/logos/taskive-wordmark-chartreuse.svg'));
  const logoJpeg = await sharp(navbarWordmark).flatten({ background: '#10120f' }).jpeg({ quality: 100 }).toBuffer();
  const logoMetadata = await sharp(logoJpeg).metadata();
  const logoWidth = logoMetadata.width ?? 462;
  const logoHeight = logoMetadata.height ?? 183;
  let page = '';
  page += `${ink} rg 0 742 595 100 re f\n`;
  page += `${lime} rg 0 738 595 4 re f\n`;
  page += `q 120 0 0 ${120 * logoHeight / logoWidth} 44 770 cm /TaskiveLogo Do Q\n`;
  page += text('SOFTWARE CONSULTING & PRODUCT ENGINEERING', 44, 778, 8, '0.83 0.84 0.86');
  page += text('INVOICE', 416, 796, 19, '1 1 1', 'F2');
  page += text(data.invoiceNumber, 416, 777, 9, lime, 'F2');
  page += text(site.email, 44, 715, 10, ink, 'F2');
  page += text(site.offices[0].street, 44, 699, 9, gray);
  page += text(`${site.offices[0].city}, ${site.offices[0].country}`, 44, 685, 9, gray);
  page += text('BILL TO', 44, 638, 9, gray, 'F2');
  page += text(data.clientName, 44, 617, 15, ink, 'F2');
  if (data.companyName && data.companyName !== data.clientName) page += text(data.companyName, 44, 598, 10, gray);
  if (data.clientEmail) page += text(data.clientEmail, 44, data.companyName && data.companyName !== data.clientName ? 581 : 598, 10, gray);
  page += text('ISSUE DATE', 394, 638, 8, gray, 'F2');
  page += text(data.issueDate, 394, 620, 10, ink);
  page += text('DUE DATE', 394, 592, 8, gray, 'F2');
  page += text(data.dueDate || 'Per contract terms', 394, 574, 10, ink);
  page += `${ink} rg 44 528 507 1 re f\n`;
  page += text('DESCRIPTION', 48, 505, 8, gray, 'F2');
  page += text('AMOUNT', 454, 505, 8, gray, 'F2');
  page += `${lime} rg 44 490 507 2 re f\n`;
  page += text(data.contractTitle, 48, 465, 12, ink, 'F2');
  page += text(data.milestoneName, 48, 445, 10, gray);
  let y = 425;
  for (const line of wrap(data.description, 66).slice(0, 4)) { page += text(line, 48, y, 9, gray); y -= 14; }
  page += text(money(data.amount, data.currency), 440, 463, 11, ink, 'F2');
  page += `${ink} rg 44 366 507 1 re f\n`;
  page += text('Milestone invoice amount', 340, 340, 10, gray);
  page += text(money(data.amount, data.currency), 440, 340, 12, ink, 'F2');
  page += text(`Contract value: ${money(data.contractValue, data.currency)}`, 340, 319, 9, gray);
  page += `${ink} rg 340 302 211 1 re f\n`;
  page += text('AMOUNT DUE', 340, 278, 9, ink, 'F2');
  page += text(money(data.amount, data.currency), 422, 274, 18, ink, 'F2');
  page += `${ink} rg 44 220 507 1 re f\n`;
  page += text('Payment details', 44, 194, 10, ink, 'F2');
  let paymentY = 176;
  for (const detail of (data.paymentDetails?.length ? data.paymentDetails : ['Please contact Taskive for payment details.'])) {
    for (const line of wrap(detail, 94)) { page += text(line, 44, paymentY, 7, gray); paymentY -= 10; }
  }
  page += `${lime} rg 44 76 507 3 re f\n`;
  page += text('Thank you for working with Taskive.', 44, 54, 10, ink, 'F2');
  page += text(`${site.url}  |  ${site.email}`, 44, 38, 8, gray);

  const objects: Array<string | Buffer> = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> /XObject << /TaskiveLogo 7 0 R >> >> /Contents 6 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>',
    Buffer.from(`<< /Length ${Buffer.byteLength(page, 'ascii')} >>\nstream\n${page}endstream`, 'ascii'),
    Buffer.concat([
      Buffer.from(`<< /Type /XObject /Subtype /Image /Width ${logoWidth} /Height ${logoHeight} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${logoJpeg.length} >>\nstream\n`, 'ascii'),
      logoJpeg,
      Buffer.from('\nendstream', 'ascii'),
    ]),
  ];
  const chunks: Buffer[] = [Buffer.from('%PDF-1.4\n%Taskive Invoice\n', 'ascii')];
  const offsets = [0];
  objects.forEach((object, index) => {
    offsets.push(chunks.reduce((sum, chunk) => sum + chunk.length, 0));
    chunks.push(Buffer.from(`${index + 1} 0 obj\n`, 'ascii'), typeof object === 'string' ? Buffer.from(object, 'ascii') : object, Buffer.from('\nendobj\n', 'ascii'));
  });
  const xref = chunks.reduce((sum, chunk) => sum + chunk.length, 0);
  let trailer = `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const offset of offsets.slice(1)) trailer += `${String(offset).padStart(10, '0')} 00000 n \n`;
  trailer += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  chunks.push(Buffer.from(trailer, 'ascii'));
  return Buffer.concat(chunks);
}
