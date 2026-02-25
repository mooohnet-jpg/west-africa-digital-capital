import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

export async function downloadPdfFromElement(
  element: HTMLElement,
  filename: string,
): Promise<void> {
  const A4_WIDTH_MM = 210;
  const A4_HEIGHT_MM = 297;
  const MARGIN_MM = 10;
  const CONTENT_WIDTH_MM = A4_WIDTH_MM - MARGIN_MM * 2;
  const SECTION_GAP_MM = 3;

  const sections = Array.from(
    element.querySelectorAll<HTMLElement>('section, [data-pdf-section], .pdf-section'),
  ).filter((node) => node.offsetHeight > 0);

  const targets = sections.length > 0 ? sections : [element];

  const pdf = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });
  let currentY = MARGIN_MM;

  for (let i = 0; i < targets.length; i += 1) {
    const section = targets[i];

    const canvas = await html2canvas(section, {
      scale: 2,
      useCORS: true,
      logging: false,
      allowTaint: true,
      backgroundColor: '#ffffff',
      windowWidth: section.scrollWidth,
      windowHeight: section.scrollHeight,
    });

    const pxToMm = CONTENT_WIDTH_MM / canvas.width;
    const imageHeightMm = canvas.height * pxToMm;

    // Split tall sections into page slices to prevent overlap/cropped output
    let renderedMm = 0;
    while (renderedMm < imageHeightMm) {
      const availableHeightMm = A4_HEIGHT_MM - MARGIN_MM - currentY;
      if (availableHeightMm < 20) {
        pdf.addPage();
        currentY = MARGIN_MM;
      }

      const remainingMm = imageHeightMm - renderedMm;
      const drawHeightMm = Math.min(remainingMm, A4_HEIGHT_MM - MARGIN_MM - currentY);
      const sourceHeightPx = Math.floor(drawHeightMm / pxToMm);
      const sourceYpx = Math.floor(renderedMm / pxToMm);

      const pageCanvas = document.createElement('canvas');
      pageCanvas.width = canvas.width;
      pageCanvas.height = Math.max(1, sourceHeightPx);

      const pageCtx = pageCanvas.getContext('2d');
      if (!pageCtx) break;
      pageCtx.fillStyle = '#ffffff';
      pageCtx.fillRect(0, 0, pageCanvas.width, pageCanvas.height);
      pageCtx.drawImage(
        canvas,
        0,
        sourceYpx,
        canvas.width,
        sourceHeightPx,
        0,
        0,
        canvas.width,
        sourceHeightPx,
      );

      const imgData = pageCanvas.toDataURL('image/jpeg', 0.92);
      pdf.addImage(imgData, 'JPEG', MARGIN_MM, currentY, CONTENT_WIDTH_MM, drawHeightMm);

      renderedMm += drawHeightMm;
      currentY += drawHeightMm + SECTION_GAP_MM;

      if (renderedMm < imageHeightMm) {
        pdf.addPage();
        currentY = MARGIN_MM;
      }
    }

    if (i < targets.length - 1 && currentY > A4_HEIGHT_MM - 30) {
      pdf.addPage();
      currentY = MARGIN_MM;
    }
  }

  pdf.save(filename);
}

