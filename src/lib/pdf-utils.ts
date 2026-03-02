import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

export async function downloadPdfFromElement(
  element: HTMLElement,
  filename: string,
): Promise<void> {
  const A4_WIDTH_MM = 210;
  const A4_HEIGHT_MM = 297;
  const MARGIN_MM = 0;
  const CONTENT_WIDTH_MM = A4_WIDTH_MM - MARGIN_MM * 2;
  const SECTION_GAP_MM = 2;

  // Inject rendering stabilization styles
  const style = document.createElement('style');
  style.textContent = `
    [data-pdf-rendering] * {
      word-spacing: normal !important;
      letter-spacing: normal !important;
      text-rendering: optimizeLegibility !important;
      -webkit-font-smoothing: antialiased !important;
      font-kerning: auto !important;
      text-size-adjust: 100% !important;
      -webkit-text-size-adjust: 100% !important;
    }
  `;
  document.head.appendChild(style);
  element.setAttribute('data-pdf-rendering', 'true');

  // Let styles apply
  await new Promise(r => setTimeout(r, 300));

  try {
    // Gather sections — if data-pdf-section markers exist, use them; otherwise full element
    const sectionEls = Array.from(
      element.querySelectorAll('[data-pdf-section]')
    ) as HTMLElement[];

    const sections = sectionEls.length > 0 ? sectionEls : [element];

    const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    let currentY = MARGIN_MM;
    let pageIndex = 0;

    for (let i = 0; i < sections.length; i++) {
      const section = sections[i];

      const canvas = await html2canvas(section, {
        scale: 2,
        useCORS: true,
        logging: false,
        allowTaint: true,
        backgroundColor: null,
        width: section.scrollWidth,
        height: section.scrollHeight,
        windowWidth: element.scrollWidth,
      });

      const scaleFactor = CONTENT_WIDTH_MM / (canvas.width / 2);
      const heightMM = (canvas.height / 2) * scaleFactor;

      // Check if section fits on current page
      const remainingSpace = A4_HEIGHT_MM - MARGIN_MM - currentY;
      if (heightMM > remainingSpace && currentY > MARGIN_MM) {
        pdf.addPage();
        pageIndex++;
        currentY = MARGIN_MM;
      }

      // If section is taller than a full page, tile it across pages
      if (heightMM > A4_HEIGHT_MM - MARGIN_MM * 2) {
        const maxContentHeight = A4_HEIGHT_MM - MARGIN_MM * 2;
        const totalSourcePx = canvas.height;
        let sourceY = 0;

        while (sourceY < totalSourcePx) {
          if (currentY > MARGIN_MM) {
            pdf.addPage();
            pageIndex++;
            currentY = MARGIN_MM;
          }

          const availableMM = maxContentHeight;
          const sliceHeightPx = Math.min(
            (availableMM / scaleFactor) * 2,
            totalSourcePx - sourceY
          );
          const sliceHeightMM = (sliceHeightPx / 2) * scaleFactor;

          if (sliceHeightPx <= 0) break;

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

          const imgData = pageCanvas.toDataURL('image/png');
          pdf.addImage(imgData, 'PNG', MARGIN_MM, currentY, CONTENT_WIDTH_MM, sliceHeightMM);

          sourceY += sliceHeightPx;
          currentY = MARGIN_MM + sliceHeightMM;
        }
      } else {
        const imgData = canvas.toDataURL('image/png');
        pdf.addImage(imgData, 'PNG', MARGIN_MM, currentY, CONTENT_WIDTH_MM, heightMM);
        currentY += heightMM + SECTION_GAP_MM;
      }
    }

    pdf.save(filename);
  } finally {
    element.removeAttribute('data-pdf-rendering');
    style.remove();
  }
}
