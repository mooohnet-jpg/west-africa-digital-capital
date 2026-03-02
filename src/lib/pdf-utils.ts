import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

/**
 * Robust PDF generator that:
 * 1. Clones content into a fixed-width off-screen container for consistent rendering
 * 2. Captures each [data-pdf-section] separately to avoid page-break cuts
 * 3. Falls back to full-element capture if no sections are marked
 * 4. Applies text-stabilization CSS to prevent spacing artifacts
 */
export async function downloadPdfFromElement(
  element: HTMLElement,
  filename: string,
): Promise<void> {
  const A4_WIDTH_MM = 210;
  const A4_HEIGHT_MM = 297;
  const MARGIN_MM = 10;
  const CONTENT_WIDTH_MM = A4_WIDTH_MM - MARGIN_MM * 2;
  const SECTION_GAP_MM = 3;
  const RENDER_WIDTH_PX = 794; // A4 at 96 DPI
  const SCALE = 2;

  // 1. Create off-screen container with fixed width
  const offscreen = document.createElement('div');
  offscreen.style.cssText = `
    position: fixed; left: -9999px; top: 0;
    width: ${RENDER_WIDTH_PX}px;
    background: white;
    overflow: visible;
    z-index: -9999;
  `;
  document.body.appendChild(offscreen);

  // 2. Clone the element into the off-screen container
  const clone = element.cloneNode(true) as HTMLElement;
  clone.style.width = `${RENDER_WIDTH_PX}px`;
  clone.style.maxWidth = `${RENDER_WIDTH_PX}px`;
  clone.style.margin = '0';
  clone.style.padding = '0';
  clone.style.boxShadow = 'none';
  offscreen.appendChild(clone);

  // 3. Inject stabilization styles into the clone
  const style = document.createElement('style');
  style.textContent = `
    * {
      word-spacing: 0px !important;
      letter-spacing: normal !important;
      text-rendering: geometricPrecision !important;
      -webkit-font-smoothing: antialiased !important;
      font-kerning: none !important;
      text-size-adjust: 100% !important;
      -webkit-text-size-adjust: 100% !important;
      box-decoration-break: clone !important;
    }
    img { image-rendering: -webkit-optimize-contrast; }
    table { table-layout: fixed; }
  `;
  clone.prepend(style);

  // Let layout settle
  await new Promise(r => setTimeout(r, 500));

  try {
    // 4. Gather sections
    const sectionEls = Array.from(
      clone.querySelectorAll('[data-pdf-section]')
    ) as HTMLElement[];

    // If no sections marked, treat each direct child as a section
    const sections = sectionEls.length > 0
      ? sectionEls
      : Array.from(clone.children).filter(
          (c): c is HTMLElement => c instanceof HTMLElement
        );

    // Fallback: if still no sections, use the whole clone
    const targets = sections.length > 0 ? sections : [clone];

    const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    let currentY = MARGIN_MM;
    let isFirstImage = true;

    for (const section of targets) {
      const canvas = await html2canvas(section, {
        scale: SCALE,
        useCORS: true,
        logging: false,
        allowTaint: true,
        backgroundColor: '#ffffff',
        width: section.scrollWidth,
        height: section.scrollHeight,
        windowWidth: RENDER_WIDTH_PX,
        removeContainer: false,
      });

      if (canvas.width === 0 || canvas.height === 0) continue;

      const imgWidthPx = canvas.width / SCALE;
      const imgHeightPx = canvas.height / SCALE;
      const scaleFactor = CONTENT_WIDTH_MM / imgWidthPx;
      const sectionHeightMM = imgHeightPx * scaleFactor;
      const maxPageContent = A4_HEIGHT_MM - MARGIN_MM * 2;

      const imgData = canvas.toDataURL('image/png');

      // If the section fits within one page height
      if (sectionHeightMM <= maxPageContent) {
        const remainingSpace = A4_HEIGHT_MM - currentY - MARGIN_MM;

        // Need a new page?
        if (sectionHeightMM > remainingSpace && !isFirstImage) {
          pdf.addPage();
          currentY = MARGIN_MM;
        }

        if (!isFirstImage && currentY === MARGIN_MM) {
          // Already on fresh page
        } else if (isFirstImage) {
          // First image goes on first page
        }

        pdf.addImage(imgData, 'PNG', MARGIN_MM, currentY, CONTENT_WIDTH_MM, sectionHeightMM);
        currentY += sectionHeightMM + SECTION_GAP_MM;
        isFirstImage = false;
      } else {
        // Section is taller than one page — tile it across multiple pages
        // Start on a fresh page for large sections
        if (!isFirstImage && currentY > MARGIN_MM) {
          pdf.addPage();
          currentY = MARGIN_MM;
        }

        const totalSourcePx = canvas.height;
        let sourceY = 0;

        while (sourceY < totalSourcePx) {
          if (sourceY > 0) {
            pdf.addPage();
            currentY = MARGIN_MM;
          }

          const availableMM = maxPageContent;
          const sliceHeightPx = Math.min(
            Math.round((availableMM / scaleFactor) * SCALE),
            totalSourcePx - sourceY
          );

          if (sliceHeightPx <= 0) break;

          const sliceHeightMM = (sliceHeightPx / SCALE) * scaleFactor;

          // Create a sub-canvas for this slice
          const pageCanvas = document.createElement('canvas');
          pageCanvas.width = canvas.width;
          pageCanvas.height = sliceHeightPx;
          const ctx = pageCanvas.getContext('2d');
          if (!ctx) break;

          ctx.drawImage(
            canvas,
            0, sourceY, canvas.width, sliceHeightPx,
            0, 0, canvas.width, sliceHeightPx
          );

          const sliceData = pageCanvas.toDataURL('image/png');
          pdf.addImage(sliceData, 'PNG', MARGIN_MM, currentY, CONTENT_WIDTH_MM, sliceHeightMM);

          sourceY += sliceHeightPx;
          currentY = MARGIN_MM + sliceHeightMM;
        }

        isFirstImage = false;
      }
    }

    pdf.save(filename);
  } finally {
    // Clean up off-screen container
    document.body.removeChild(offscreen);
  }
}
