import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

export async function downloadPdfFromElement(
  element: HTMLElement,
  filename: string,
): Promise<void> {
  const A4_WIDTH_MM = 210;
  const A4_HEIGHT_MM = 297;
  const MARGIN_MM = 12;
  const CONTENT_WIDTH_MM = A4_WIDTH_MM - MARGIN_MM * 2;
  const SECTION_GAP_MM = 2;

  // Find sections or use full element
  const sections = Array.from(
    element.querySelectorAll<HTMLElement>('section, [data-pdf-section], .pdf-section'),
  ).filter((node) => node.offsetHeight > 0);

  const targets = sections.length > 0 ? sections : [element];

  const pdf = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });
  let currentY = MARGIN_MM;
  let isFirstPage = true;

  for (let i = 0; i < targets.length; i += 1) {
    const section = targets[i];

    const canvas = await html2canvas(section, {
      scale: 2,
      useCORS: true,
      logging: false,
      allowTaint: true,
      backgroundColor: null,
      windowWidth: section.scrollWidth,
      windowHeight: section.scrollHeight,
    });

    const pxToMm = CONTENT_WIDTH_MM / canvas.width;
    const imageHeightMm = canvas.height * pxToMm;

    // If entire section fits on current page, render it whole
    const availableOnPage = A4_HEIGHT_MM - MARGIN_MM - currentY;
    if (imageHeightMm <= availableOnPage) {
      if (!isFirstPage && i > 0) {
        // don't add page, just render
      }
      const imgData = canvas.toDataURL('image/png');
      pdf.addImage(imgData, 'PNG', MARGIN_MM, currentY, CONTENT_WIDTH_MM, imageHeightMm);
      currentY += imageHeightMm + SECTION_GAP_MM;
      isFirstPage = false;
      continue;
    }

    // Section is taller than available space — slice it
    let renderedMm = 0;
    while (renderedMm < imageHeightMm) {
      const availableHeightMm = A4_HEIGHT_MM - MARGIN_MM - currentY;
      if (availableHeightMm < 15) {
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
      pageCtx.drawImage(
        canvas,
        0, sourceYpx, canvas.width, sourceHeightPx,
        0, 0, canvas.width, sourceHeightPx,
      );

      const imgData = pageCanvas.toDataURL('image/png');
      pdf.addImage(imgData, 'PNG', MARGIN_MM, currentY, CONTENT_WIDTH_MM, drawHeightMm);

      renderedMm += drawHeightMm;
      currentY += drawHeightMm + SECTION_GAP_MM;

      if (renderedMm < imageHeightMm) {
        pdf.addPage();
        currentY = MARGIN_MM;
      }
    }

    isFirstPage = false;

    if (i < targets.length - 1 && currentY > A4_HEIGHT_MM - 25) {
      pdf.addPage();
      currentY = MARGIN_MM;
    }
  }

  pdf.save(filename);
}

