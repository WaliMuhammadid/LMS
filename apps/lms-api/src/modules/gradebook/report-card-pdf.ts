/**
 * Escapes parentheses and backslashes inside a PDF literal string.
 */
function escapePdfText(input: string): string {
  return input.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

/**
 * Generates a compact, standards-compliant PDF 1.4 document summarizing a student's report card.
 */
export function buildReportCardPdfBuffer(params: {
  institutionName: string;
  termName: string;
  studentName: string;
  rollNo: string;
  className: string;
  overallPercentage: number;
  cumulativeGpa: number;
  promotionStatus: string;
  subjects: Array<{ name: string; weightedPercentage: number; letterGrade: string; gradePoint: number; statusLabel: string }>;
}): Buffer {
  const lines: string[] = [
    `${params.institutionName} - Official Report Card`,
    `Term: ${params.termName} | Class: ${params.className}`,
    `Student: ${params.studentName} (${params.rollNo})`,
    `Overall: ${params.overallPercentage.toFixed(1)}% | Cumulative GPA: ${params.cumulativeGpa.toFixed(2)} | Status: ${params.promotionStatus}`,
    '------------------------------------------------------------------------',
    'Subject | Score % | Grade | GPA | Status',
    ...params.subjects.map(
      (s) => `${s.name} | ${s.weightedPercentage.toFixed(1)}% | ${s.letterGrade} | ${s.gradePoint.toFixed(2)} | ${s.statusLabel}`,
    ),
  ];

  const streamOps = [
    'BT',
    '/F1 11 Tf',
    '50 750 Td',
    ...lines.map((line, i) => `${i === 0 ? '' : '0 -18 Td '}(${escapePdfText(line)}) Tj`),
    'ET',
  ].join('\n');

  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${Buffer.byteLength(streamOps, 'utf8')} >>\nstream\n${streamOps}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
  ];

  let body = '%PDF-1.4\n';
  const offsets: number[] = [];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(body, 'utf8'));
    body += obj;
  }

  const xrefOffset = Buffer.byteLength(body, 'utf8');
  body += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const offset of offsets) {
    body += `${String(offset).padStart(10, '0')} 00000 n \n`;
  }
  body += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  return Buffer.from(body, 'utf8');
}
