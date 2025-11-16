'use client';

import { useRef } from 'react';
import ExportButtons from './ExportButtons';
import ReportHeader from './ReportHeader';
import ReportInfo from './ReportInfo';
import TestResultsTable from './TestResultsTable';
import GuidelinesSection from './GuidelinesSection';

export default function SoilAnalysisReport() {
  const reportRef = useRef<HTMLDivElement>(null);

  return (
    <div className="max-w-5xl mx-auto px-4">
      <ExportButtons reportRef={reportRef} />
      
      <div 
        ref={reportRef} 
        id="report-content"
        className="bg-white p-8 shadow-lg print:shadow-none"
      >
        <ReportHeader />
        <ReportInfo />
        
        <div className="flex justify-between items-center my-4 pb-2 border-b border-gray-300">
          <span className="text-xs font-bold">Lab No: 27306</span>
          <span className="text-xs font-bold">Field:</span>
          <span className="text-xs font-bold">Sample ID: Front M</span>
        </div>

        <TestResultsTable />
        <GuidelinesSection />

        <div className="text-right text-[9px] text-gray-600 mt-8 pt-4 border-t border-gray-300">
          <p>M3 - Mehlich 3&nbsp;&nbsp;&nbsp;&nbsp;BPH - Lime Index&nbsp;&nbsp;&nbsp;&nbsp;LOI - Loss On Ignition&nbsp;&nbsp;&nbsp;&nbsp;1:1 - Water pH</p>
          <p>Analysis prepared by: Waypoint Analytical Tennessee, Inc.</p>
        </div>
      </div>
    </div>
  );
}
