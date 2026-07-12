import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

export async function GET() {
  const document = await PDFDocument.create(); const page = document.addPage([595, 842]); const regular = await document.embedFont(StandardFonts.Helvetica); const bold = await document.embedFont(StandardFonts.HelveticaBold); const blue = rgb(0.07, 0.35, 0.68);
  page.drawText("Participa+", { x: 48, y: 780, size: 17, font: bold, color: blue });
  page.drawText("Guia essencial de inclusão", { x: 48, y: 738, size: 26, font: bold });
  page.drawText("Lista prática para serviços, eventos e conteúdos acessíveis.", { x: 48, y: 710, size: 11, font: regular, color: rgb(0.3, 0.34, 0.38) });
  const items = ["Use contraste suficiente e texto legível.", "Garanta navegação completa por teclado.", "Descreva imagens que transmitem informação.", "Inclua legendas ou transcrição em conteúdos audiovisuais.", "Escreva em linguagem clara e direta.", "Informe antecipadamente as condições de acesso.", "Disponibilize um contacto para pedidos de adaptação.", "Teste com pessoas que têm diferentes necessidades."];
  items.forEach((item, index) => { const y = 650 - index * 52; page.drawCircle({ x: 57, y: y + 4, size: 5, color: rgb(0.42, 0.72, 0.12) }); page.drawText(item, { x: 75, y, size: 12, font: regular, maxWidth: 450, lineHeight: 16 }); });
  page.drawText("participamais.st · São Tomé e Príncipe", { x: 48, y: 48, size: 9, font: regular, color: rgb(0.4, 0.44, 0.48) });
  const bytes = await document.save();
  const body = new ArrayBuffer(bytes.byteLength);
  new Uint8Array(body).set(bytes);
  return new Response(body, { headers: { "content-type": "application/pdf", "content-disposition": 'attachment; filename="guia-inclusao-participa-plus.pdf"', "cache-control": "public, max-age=86400" } });
}
