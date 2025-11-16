interface RatingBarProps {
  width: number;
  color: 'green' | 'yellow' | 'gray';
}

function RatingBar({ width, color }: RatingBarProps) {
  const colorClasses = {
    green: 'bg-green-600',
    yellow: 'bg-yellow-400',
    gray: 'bg-gray-500'
  };

  return (
    <div className="h-4 bg-gray-200 relative">
      <div 
        className={`h-full ${colorClasses[color]}`}
        style={{ width: `${width}%` }}
      />
    </div>
  );
}

export default function TestResultsTable() {
  const tests = [
    { name: 'Soil pH', method: '1:1', result: '6.9', rating: null, cec: '11.1 meq/100g' },
    { name: 'Buffer pH', method: '', result: '', rating: null, cec: '%Saturation' },
    { name: 'Phosphorus (P)', method: 'M3', result: '100 ppm', rating: { width: 100, color: 'green' as const }, cec: '' },
    { name: 'Potassium (K)', method: 'M3', result: '201 ppm', rating: { width: 80, color: 'green' as const }, cec: 'K: 4.6 / 0.5' },
    { name: 'Calcium (Ca)', method: 'M3', result: '1777 ppm', rating: { width: 75, color: 'green' as const }, cec: 'Ca: 80.0 / 8.9' },
    { name: 'Magnesium (Mg)', method: 'M3', result: '170 ppm', rating: { width: 55, color: 'yellow' as const }, cec: 'Mg: 12.8 / 1.4' },
    { name: 'Sulfur (S)', method: 'M3', result: '10 ppm', rating: { width: 40, color: 'yellow' as const }, cec: 'H: 1.8 / 0.2' },
    { name: 'Boron (B)', method: 'M3', result: '0.5 ppm', rating: { width: 45, color: 'yellow' as const }, cec: 'Na: 0.5 / 0.1' },
    { name: 'Copper (Cu)', method: 'M3', result: '1.1 ppm', rating: { width: 35, color: 'yellow' as const }, cec: '' },
    { name: 'Iron (Fe)', method: 'M3', result: '143 ppm', rating: { width: 70, color: 'green' as const }, cec: '' },
    { name: 'Manganese (Mn)', method: 'M3', result: '59 ppm', rating: { width: 50, color: 'yellow' as const }, cec: 'K/Mg Ratio: 0.36' },
    { name: 'Zinc (Zn)', method: 'M3', result: '3.8 ppm', rating: { width: 60, color: 'yellow' as const }, cec: 'Ca/Mg Ratio: 6.25' },
    { name: 'Sodium (Na)', method: 'M3', result: '12 ppm', rating: { width: 20, color: 'gray' as const }, cec: '' },
    { name: 'Soluble Salts', method: '', result: '', rating: null, cec: '' },
    { name: 'Organic Matter', method: 'LOI', result: '5.3%', rating: { width: 65, color: 'gray' as const }, cec: '' },
    { name: 'Estimated N Release', method: '', result: '150 lbs/acre', rating: null, cec: '' },
    { name: 'Nitrate Nitrogen', method: '', result: '', rating: null, cec: '' },
  ];

  return (
    <div className="mb-8">
      <table className="w-full text-[9px] border-collapse">
        <thead>
          <tr>
            <th className="bg-gray-200 border border-gray-400 p-2 text-left font-bold">Test</th>
            <th className="bg-gray-200 border border-gray-400 p-2 text-left font-bold">Method</th>
            <th className="bg-gray-200 border border-gray-400 p-2 text-left font-bold">Results</th>
            <th className="bg-gray-200 border border-gray-400 p-2 text-center font-bold" colSpan={5}>
              SOIL TEST RATINGS
            </th>
            <th className="bg-gray-200 border border-gray-400 p-2 text-center font-bold">
              Calculated Cation<br/>Exchange Capacity
            </th>
          </tr>
          <tr>
            <th colSpan={3}></th>
            <th colSpan={5} className="border border-gray-400 p-0">
              <div className="grid grid-cols-5 text-[8px] text-center">
                <div className="bg-red-700 text-white py-1">Very Low</div>
                <div className="bg-orange-500 py-1">Low</div>
                <div className="bg-yellow-400 py-1">Medium</div>
                <div className="bg-green-600 text-white py-1">Optimum</div>
                <div className="bg-blue-700 text-white py-1">Very High</div>
              </div>
            </th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {tests.map((test, idx) => (
            <tr key={idx}>
              <td className="border border-gray-400 p-2 font-bold">{test.name}</td>
              <td className="border border-gray-400 p-2">{test.method}</td>
              <td className="border border-gray-400 p-2 font-bold">{test.result}</td>
              <td className="border border-gray-400 p-1" colSpan={5}>
                {test.rating && <RatingBar width={test.rating.width} color={test.rating.color} />}
              </td>
              <td className="border border-gray-400 p-2 text-center">
                {idx === 0 && <span className="font-bold">{test.cec}</span>}
                {idx === 1 && <span className="font-bold">{test.cec}</span>}
                {idx === 3 && (
                  <div className="flex justify-between text-[8px]">
                    <span className="font-bold">K</span>
                    <span className="font-bold">%sat</span>
                    <span className="font-bold">meq</span>
                  </div>
                )}
                {(idx === 4 || idx === 5 || idx === 6 || idx === 7) && (
                  <div className="flex justify-between text-[8px]">
                    <span className="font-bold">{test.cec.split(':')[0]}</span>
                    <span>{test.cec.split(':')[1]?.split('/')[0]?.trim()}</span>
                    <span>{test.cec.split('/')[1]?.trim()}</span>
                  </div>
                )}
                {idx === 10 && (
                  <div className="flex justify-between items-center text-[8px]">
                    <span className="font-bold">K/Mg Ratio:</span>
                    <span className="bg-green-600 text-white px-2 py-1 rounded">0.36</span>
                  </div>
                )}
                {idx === 11 && (
                  <div className="flex justify-between items-center text-[8px]">
                    <span className="font-bold">Ca/Mg Ratio:</span>
                    <span className="bg-green-600 text-white px-2 py-1 rounded">6.25</span>
                  </div>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
