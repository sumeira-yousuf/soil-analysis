export default function ReportInfo() {
  return (
    <div className="grid grid-cols-3 gap-3 mb-6 border border-gray-300">
      <div className="col-span-1 p-3 border-r border-gray-300">
        <label className="text-[10px] font-bold block mb-1">Grower:</label>
        <div className="text-[10px]">Grower not listed</div>
      </div>
      <div className="col-span-2 p-3">
        <div className="text-right">
          <div className="font-bold text-base mb-2">SOIL ANALYSIS</div>
          <div className="text-[9px] leading-relaxed">
            <div><strong>Report No:</strong> 24-260-1454</div>
            <div><strong>Cust No:</strong> 33177</div>
            <div><strong>Date Printed:</strong> 09/17/2024</div>
            <div><strong>Date Received:</strong> 09/16/2024</div>
            <div><strong>PO:</strong></div>
            <div><strong>Page:</strong> 1 of 7</div>
          </div>
        </div>
      </div>
    </div>
  );
}
