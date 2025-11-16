'use client';

import { RefObject } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { Document, Packer, Paragraph, TextRun, Table, TableCell, TableRow, WidthType, BorderStyle } from 'docx';
import { saveAs } from 'file-saver';

interface ExportButtonsProps {
  reportRef: RefObject<HTMLDivElement>;
}

export default function ExportButtons({ reportRef }: ExportButtonsProps) {
  const exportToPDF = async () => {
    if (!reportRef.current) return;

    try {
      const canvas = await html2canvas(reportRef.current, {
        scale: 2,
        useCORS: true,
        logging: false,
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
      const imgX = (pdfWidth - imgWidth * ratio) / 2;
      const imgY = 0;

      pdf.addImage(imgData, 'PNG', imgX, imgY, imgWidth * ratio, imgHeight * ratio);
      pdf.save('soil-analysis-report.pdf');
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    }
  };

  const exportToWord = async () => {
    try {
      const doc = new Document({
        sections: [{
          properties: {},
          children: [
            new Paragraph({
              children: [
                new TextRun({
                  text: "Waypoint ANALYTICAL",
                  bold: true,
                  size: 32
                })
              ]
            }),
            new Paragraph({
              children: [
                new TextRun({
                  text: "2790 Whitten Road, Memphis, TN 38133",
                  size: 20
                })
              ]
            }),
            new Paragraph({
              children: [
                new TextRun({
                  text: "\n\nSOIL ANALYSIS",
                  bold: true,
                  size: 28
                })
              ]
            }),
            new Paragraph({
              children: [
                new TextRun({
                  text: "Report No: 24-260-1454\n",
                  size: 20
                }),
                new TextRun({
                  text: "Date Printed: 09/17/2024\n",
                  size: 20
                }),
                new TextRun({
                  text: "Lab No: 27306\n",
                  size: 20
                }),
                new TextRun({
                  text: "Sample ID: Front M\n\n",
                  size: 20
                })
              ]
            }),
            new Paragraph({
              children: [
                new TextRun({
                  text: "SOIL TEST RESULTS\n\n",
                  bold: true,
                  size: 24
                })
              ]
            }),
            new Paragraph({
              children: [
                new TextRun({ text: "Soil pH: 6.9\n", size: 20 }),
                new TextRun({ text: "Phosphorus (P): 100 ppm (Optimum)\n", size: 20 }),
                new TextRun({ text: "Potassium (K): 201 ppm (Optimum)\n", size: 20 }),
                new TextRun({ text: "Calcium (Ca): 1777 ppm (Optimum)\n", size: 20 }),
                new TextRun({ text: "Magnesium (Mg): 170 ppm (Medium)\n", size: 20 }),
                new TextRun({ text: "Sulfur (S): 10 ppm (Medium)\n", size: 20 }),
                new TextRun({ text: "Boron (B): 0.5 ppm (Medium)\n", size: 20 }),
                new TextRun({ text: "Copper (Cu): 1.1 ppm (Medium)\n", size: 20 }),
                new TextRun({ text: "Iron (Fe): 143 ppm (Optimum)\n", size: 20 }),
                new TextRun({ text: "Manganese (Mn): 59 ppm (Medium)\n", size: 20 }),
                new TextRun({ text: "Zinc (Zn): 3.8 ppm (Medium)\n", size: 20 }),
                new TextRun({ text: "Sodium (Na): 12 ppm (Low)\n", size: 20 }),
                new TextRun({ text: "Organic Matter: 5.3%\n", size: 20 }),
                new TextRun({ text: "Estimated N Release: 150 lbs/acre\n\n", size: 20 })
              ]
            }),
            new Paragraph({
              children: [
                new TextRun({
                  text: "Calculated Cation Exchange Capacity: 11.1 meq/100g\n",
                  bold: true,
                  size: 20
                }),
                new TextRun({
                  text: "K/Mg Ratio: 0.36\n",
                  size: 20
                }),
                new TextRun({
                  text: "Ca/Mg Ratio: 6.25\n\n",
                  size: 20
                })
              ]
            }),
            new Paragraph({
              children: [
                new TextRun({
                  text: "SOIL FERTILITY GUIDELINES\n\n",
                  bold: true,
                  size: 24
                })
              ]
            }),
            new Paragraph({
              children: [
                new TextRun({
                  text: "Crop: Fescue/Cool Season Lawn\n",
                  bold: true,
                  size: 20
                }),
                new TextRun({
                  text: "Recommended Nutrients (LB/1000 SF):\n",
                  size: 20
                }),
                new TextRun({ text: "N: 4.0, K₂O: 1.0, S: 0.20, Cu: 0.10, Mn: 0.10\n\n", size: 20 })
              ]
            }),
            new Paragraph({
              children: [
                new TextRun({
                  text: "Comments: Fescue/Cool Season Lawn\n",
                  bold: true,
                  size: 20
                }),
                new TextRun({
                  text: "MAINTENANCE: Apply 0.75 to 1 lb N/1000 sq ft in March, May, September, and November.",
                  size: 18
                })
              ]
            })
          ]
        }]
      });

      const blob = await Packer.toBlob(doc);
      saveAs(blob, "soil-analysis-report.docx");
    } catch (error) {
      console.error('Error generating Word document:', error);
      alert('Error generating Word document. Please try again.');
    }
  };

  return (
    <div className="flex gap-4 mb-6 print:hidden">
      <button
        onClick={exportToPDF}
        className="px-6 py-3 bg-red-700 text-white font-semibold rounded hover:bg-red-800 transition-colors"
      >
        Download PDF
      </button>
      <button
        onClick={exportToWord}
        className="px-6 py-3 bg-red-700 text-white font-semibold rounded hover:bg-red-800 transition-colors"
      >
        Download Word
      </button>
      <button
        onClick={() => window.print()}
        className="px-6 py-3 bg-red-700 text-white font-semibold rounded hover:bg-red-800 transition-colors"
      >
        Print
      </button>
    </div>
  );
}
