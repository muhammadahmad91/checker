import jsPDF from "jspdf";

export function downloadPDF(data: any) {
  const doc = new jsPDF();

  doc.setFontSize(16);
  doc.text("AI Assignment Report", 10, 10);

  doc.setFontSize(12);
  doc.text(`Subject: ${data.subject}`, 10, 20);
  doc.text(`Score: ${data.score}`, 10, 30);
  doc.text(`Grade: ${data.grade}`, 10, 40);

  doc.text("Mistakes:", 10, 50);
  data.mistakes?.forEach((m: string, i: number) => {
    doc.text(`- ${m}`, 10, 60 + i * 10);
  });

  doc.save("assignment-report.pdf");
}