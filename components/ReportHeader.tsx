export default function ReportHeader() {
  return (
    <div className="flex justify-between items-start pb-4 mb-6 border-b-2 border-gray-800">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-red-700 rounded-full flex items-center justify-center text-white font-bold text-xl">
          W°
        </div>
        <div>
          <div className="text-3xl font-bold text-gray-800">Waypoint.</div>
          <div className="text-xs text-gray-600 tracking-widest">ANALYTICAL</div>
        </div>
      </div>
      <div className="text-right text-[10px] leading-relaxed">
        <div className="font-bold text-xs">2790 Whitten Road, Memphis, TN 38133</div>
        <div>Main 901.213.2400 ° Fax 901.213.2440</div>
        <div>www.waypointanalytical.com</div>
      </div>
    </div>
  );
}
