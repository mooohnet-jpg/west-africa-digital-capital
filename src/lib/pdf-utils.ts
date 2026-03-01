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
      word-spacing: 0px !important;
      letter-spacing: 0px !important;
      text-rendering: geometricPrecision !important;
      -webkit-font-smoothing: antialiased !important;
      font-kerning: none !important;
      text-size-adjust: none !important;
      -webkit-text-size-adjust: none !important;
    }
    [data-pdf-rendering] p,
    [data-pdf-rendering] span,
    [data-pdf-rendering] td,
    [data-pdf-rendering] th,
    [data-pdf-rendering] li,
    [data-pdf-rendering] div,
    [data-pdf-rendering] h1,
    [data-pdf-rendering] h2,
    [data-pdf-rendering] h3,
    [data-pdf-rendering] h4,
    [data-pdf-rendering] h5,
    [data-pdf-rendering] h6 {
      word-spacing: 0px !important;
      letter-spacing: 0px !important;
    }
  `;
  document.head.appendChild(style);
  element.setAttribute('data-pdf-rendering', 'true');

  // Small delay to let styles apply
  await new Promise(r => setTimeout(r, 200));

  try {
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

    let heightLeft = imgHeight;
    let position = 0;

    // Render pages by slicing the canvas
    let pageIndex = 0;
    while (heightLeft > 0) {
      if (pageIndex > 0) {
        pdf.addPage();
      }

      // Calculate the portion of the canvas for this page
      const sourceY = pageIndex * (canvas.height * (pageHeight / imgHeight));
      const sourceHeight = Math.min(
        canvas.height * (pageHeight / imgHeight),
        canvas.height - sourceY
      );

      if (sourceHeight <= 0) break;

      // Create a page-sized canvas
      const pageCanvas = document.createElement('canvas');
      pageCanvas.width = canvas.width;
      pageCanvas.height = sourceHeight;
      const ctx = pageCanvas.getContext('2d');
      if (!ctx) break;

      ctx.drawImage(
        canvas,
        0, sourceY, canvas.width, sourceHeight,
        0, 0, canvas.width, sourceHeight
      );

      const pageImgData = pageCanvas.toDataURL('image/png');
      const pageImgHeight = (sourceHeight * imgWidth) / canvas.width;

      pdf.addImage(pageImgData, 'PNG', 0, 0, imgWidth, pageImgHeight);

      heightLeft -= pageHeight;
      pageIndex++;
    }

    pdf.save(filename);
  } finally {
    element.removeAttribute('data-pdf-rendering');
    style.remove();
  }
}