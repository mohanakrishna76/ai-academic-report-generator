export function copyToClipboard(text: string): Promise<void> {
  return navigator.clipboard.writeText(text);
}

export async function downloadAsPDF(title: string, content: string): Promise<void> {
  const { default: jsPDF } = await import('jspdf');
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;
  const maxWidth = pageWidth - margin * 2;
  let y = 30;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.text(title, margin, y, { maxWidth });
  y += 12;

  doc.setDrawColor(108, 99, 255);
  doc.setLineWidth(0.5);
  doc.line(margin, y, pageWidth - margin, y);
  y += 8;

  const lines = content.split('\n');
  for (const line of lines) {
    if (y > 270) {
      doc.addPage();
      y = 20;
    }
    const trimmed = line.trim();
    if (trimmed.startsWith('## ')) {
      y += 4;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(13);
      const heading = trimmed.replace(/^## /, '');
      const split = doc.splitTextToSize(heading, maxWidth);
      doc.text(split, margin, y);
      y += split.length * 7 + 2;
    } else if (trimmed.startsWith('# ')) {
      y += 4;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(15);
      const heading = trimmed.replace(/^# /, '');
      const split = doc.splitTextToSize(heading, maxWidth);
      doc.text(split, margin, y);
      y += split.length * 8 + 2;
    } else if (trimmed === '') {
      y += 3;
    } else {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(11);
      const clean = trimmed.replace(/\*\*/g, '').replace(/\*/g, '').replace(/^[-*] /, '\u2022 ');
      const split = doc.splitTextToSize(clean, maxWidth);
      doc.text(split, margin, y);
      y += split.length * 6 + 1;
    }
  }

  doc.save(`${title.replace(/\s+/g, '_')}_report.pdf`);
}

export async function downloadAsDocx(title: string, content: string): Promise<void> {
  const { Document, Packer, Paragraph, TextRun, HeadingLevel } = await import('docx');
  const fileSaverPkg = await import('file-saver');
  const saveAs = fileSaverPkg.default?.saveAs ?? (fileSaverPkg as unknown as { saveAs: typeof import('file-saver').saveAs }).saveAs;

  const paragraphs: InstanceType<typeof Paragraph>[] = [];

  paragraphs.push(
    new Paragraph({
      text: title,
      heading: HeadingLevel.TITLE,
      spacing: { after: 300 },
    })
  );

  const lines = content.split('\n');
  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('## ')) {
      paragraphs.push(
        new Paragraph({
          text: trimmed.replace(/^## /, ''),
          heading: HeadingLevel.HEADING_2,
          spacing: { before: 240, after: 120 },
        })
      );
    } else if (trimmed.startsWith('# ')) {
      paragraphs.push(
        new Paragraph({
          text: trimmed.replace(/^# /, ''),
          heading: HeadingLevel.HEADING_1,
          spacing: { before: 300, after: 150 },
        })
      );
    } else if (trimmed === '') {
      paragraphs.push(new Paragraph({ text: '' }));
    } else {
      const clean = trimmed.replace(/\*\*(.+?)\*\*/g, '$1').replace(/\*(.+?)\*/g, '$1');
      paragraphs.push(
        new Paragraph({
          children: [new TextRun({ text: clean, size: 24 })],
          spacing: { after: 100 },
        })
      );
    }
  }

  const doc = new Document({ sections: [{ children: paragraphs }] });
  const blob = await Packer.toBlob(doc);
  saveAs(blob, `${title.replace(/\s+/g, '_')}_report.docx`);
}
