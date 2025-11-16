# Soil Analysis Report - Next.js Application

This is a professional Next.js application that replicates the Waypoint Analytical soil analysis report with exact styling, layout, and export functionality.

## Features

- ✅ Exact replica of the original soil analysis report
- ✅ Built with Next.js 15 (App Router)
- ✅ TypeScript for type safety
- ✅ Tailwind CSS for styling
- ✅ Export to PDF functionality
- ✅ Export to Word (DOCX) functionality
- ✅ Print-friendly layout
- ✅ Responsive design
- ✅ Component-based architecture

## Project Structure

```
soil-analysis-nextjs/
├── app/
│   ├── page.tsx              # Main page
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── components/
│   ├── SoilAnalysisReport.tsx    # Main report component
│   ├── ExportButtons.tsx         # PDF/Word export functionality
│   ├── ReportHeader.tsx          # Header with Waypoint branding
│   ├── ReportInfo.tsx            # Report information section
│   ├── TestResultsTable.tsx      # Soil test results table
│   └── GuidelinesSection.tsx     # Fertility guidelines section
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm, yarn, or pnpm package manager

### Installation

1. Navigate to the project directory:
```bash
cd soil-analysis-nextjs
```

2. Install dependencies:
```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Build for Production

```bash
npm run build
npm run start
```

## Export Functionality

### 1. Download PDF
- Uses `html2canvas` to capture the report as an image
- Generates a PDF using `jspdf`

### 2. Download Word
- Uses the `docx` library to generate a Word document
- Compatible with Microsoft Word, Google Docs, and LibreOffice

### 3. Print
- Opens the browser's print dialog
- Print-optimized layout

## Technology Stack

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **PDF Export**: jspdf + html2canvas
- **Word Export**: docx + file-saver

## License

This project is provided as-is for replicating the soil analysis report format.
