import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

export async function downloadPdfFromElement(
  element: HTMLElement,
  filename: string,
): Promise<void> {
  const A4_WIDTH_MM = 210;
  const A4_HEIGHT_MM = 297;

  // Force consistent text rendering before capture
  const style = document.createElement('style');
  style.textContent = `
    [data-pdf-rendering] * {
      word-spacing: normal !important;
      letter-spacing: normal !important;
      text-rendering: geometricPrecision !important;
      -webkit-font-smoothing: antialiased !important;
    }
  `;
  document.head.appendChild(style);
  element.setAttribute('data-pdf-rendering', 'true');

  // Small delay to let styles apply
  await new Promise(r => setTimeout(r, 100));

  try {
    // Render the entire element as one large canvas
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false,
      allowTaint: true,
      backgroundColor: '#ffffff',
      width: element.scrollWidth,
      height: element.scrollHeight,
      windowWidth: element.scrollWidth,
      windowHeight: element.scrollHeight,
    });

    const imgWidth = A4_WIDTH_MM;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    const pageHeight = A4_HEIGHT_MM;

    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgData = canvas.toDataURL('image/png');

    let heightLeft = imgHeight;
    let position = 0;

    // First page
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    // Subsequent pages
    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    pdf.save(filename);
  } finally {
    element.removeAttribute('data-pdf-rendering');
    style.remove();
  }
}
