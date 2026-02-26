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
  const SECTION_GAP_MM = 4;

  // Find sections or use full element
  const sections = Array.from(
    element.querySelectorAll<HTMLElement>('[data-pdf-section], section, .pdf-section'),
  ).filter((node) => node.offsetHeight > 0);

  const targets = sections.length > 0 ? sections : [element];

  const pdf = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });
  let currentY = MARGIN_MM;
  let isFirstSection = true;

  for (let i = 0; i < targets.length; i += 1) {
    const section = targets[i];

    // Render section to canvas at high quality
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

    // For the first section (cover page), render it full-page without margins
    if (isFirstSection && imageHeightMm > 200) {
      // This is likely a cover page — render it full bleed
      if (!isFirstSection) pdf.addPage();
      const coverRatio = canvas.width / canvas.height;
      const pageRatio = A4_WIDTH_MM / A4_HEIGHT_MM;
      let drawW = A4_WIDTH_MM;
      let drawH = A4_HEIGHT_MM;
      if (coverRatio > pageRatio) {
        drawH = A4_WIDTH_MM / coverRatio;
      } else {
        drawW = A4_HEIGHT_MM * coverRatio;
      }
      const imgData = canvas.toDataURL('image/png');
      pdf.addImage(imgData, 'PNG', 0, 0, drawW, drawH);
      isFirstSection = false;
      // Start next section on a new page
      pdf.addPage();
      currentY = MARGIN_MM;
      continue;
    }

    isFirstSection = false;

    // Check if section fits on current page
    const availableOnPage = A4_HEIGHT_MM - MARGIN_MM - currentY;

    if (imageHeightMm <= availableOnPage) {
      // Fits on current page
      const imgData = canvas.toDataURL('image/png');
      pdf.addImage(imgData, 'PNG', MARGIN_MM, currentY, CONTENT_WIDTH_MM, imageHeightMm);
      currentY += imageHeightMm + SECTION_GAP_MM;
      continue;
    }

    // Section is taller than available space — slice it across pages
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

      // Avoid zero-height slices
      if (sourceHeightPx <= 0) break;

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

    // If current page is nearly full, start next section on new page
    if (i < targets.length - 1 && currentY > A4_HEIGHT_MM - 30) {
      pdf.addPage();
      currentY = MARGIN_MM;
    }
  }

  pdf.save(filename);
}
