export default function GuidelinesSection() {
  return (
    <div className="mt-8 pt-4 border-t-2 border-gray-800">
      <div className="text-center font-bold text-sm mb-4">SOIL FERTILITY GUIDELINES</div>
      
      <table className="w-full text-[9px] border-collapse mb-4">
        <thead>
          <tr>
            <th colSpan={3} className="bg-gray-200 border border-gray-400 p-2 text-left font-bold">
              Crop: Fescue/Cool Season Lawn
            </th>
            <th colSpan={6} className="bg-gray-200 border border-gray-400 p-2 text-center font-bold">
              Yield Goal: 1
            </th>
            <th className="bg-gray-200 border border-gray-400 p-2 text-center font-bold">
              Optimum
            </th>
            <th colSpan={6} className="bg-gray-200 border border-gray-400 p-2 text-center font-bold">
              Rec Units:
            </th>
            <th className="bg-gray-200 border border-gray-400 p-2 text-center font-bold">
              LB/1000 SF
            </th>
          </tr>
          <tr>
            <th className="bg-gray-200 border border-gray-400 p-2 text-center font-bold">(lbs)</th>
            <th className="bg-gray-200 border border-gray-400 p-2 text-center font-bold">LIME</th>
            <th className="bg-gray-200 border border-gray-400 p-2 text-center font-bold">(tons)</th>
            <th className="bg-gray-200 border border-gray-400 p-2 text-center font-bold">N</th>
            <th className="bg-gray-200 border border-gray-400 p-2 text-center font-bold">P₂O₅</th>
            <th className="bg-gray-200 border border-gray-400 p-2 text-center font-bold">K₂O</th>
            <th className="bg-gray-200 border border-gray-400 p-2 text-center font-bold">Mg</th>
            <th className="bg-gray-200 border border-gray-400 p-2 text-center font-bold">S</th>
            <th className="bg-gray-200 border border-gray-400 p-2 text-center font-bold">B</th>
            <th className="bg-gray-200 border border-gray-400 p-2 text-center font-bold">Cu</th>
            <th className="bg-gray-200 border border-gray-400 p-2 text-center font-bold">Mn</th>
            <th className="bg-gray-200 border border-gray-400 p-2 text-center font-bold">Zn</th>
            <th className="bg-gray-200 border border-gray-400 p-2 text-center font-bold">Fe</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border border-gray-400 p-2 text-center">0</td>
            <td className="border border-gray-400 p-2 text-center"></td>
            <td className="border border-gray-400 p-2 text-center"></td>
            <td className="border border-gray-400 p-2 text-center">4.0</td>
            <td className="border border-gray-400 p-2 text-center">0</td>
            <td className="border border-gray-400 p-2 text-center">1.0</td>
            <td className="border border-gray-400 p-2 text-center">0</td>
            <td className="border border-gray-400 p-2 text-center">0.20</td>
            <td className="border border-gray-400 p-2 text-center">0</td>
            <td className="border border-gray-400 p-2 text-center">0.10</td>
            <td className="border border-gray-400 p-2 text-center">0.10</td>
            <td className="border border-gray-400 p-2 text-center">0</td>
            <td className="border border-gray-400 p-2 text-center"></td>
          </tr>
        </tbody>
      </table>

      <table className="w-full text-[9px] border-collapse mb-6">
        <thead>
          <tr>
            <th colSpan={13} className="bg-gray-200 border border-gray-400 p-2 text-left font-bold">
              Crop:
            </th>
            <th colSpan={6} className="bg-gray-200 border border-gray-400 p-2 text-center font-bold">
              Rec Units:
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td colSpan={19} className="border border-gray-400 p-4"></td>
          </tr>
        </tbody>
      </table>

      <div className="text-[9px] leading-relaxed">
        <p className="mb-2"><strong>Comments:</strong></p>
        <p className="font-bold mb-3">Fescue/Cool Season Lawn</p>
        <p className="mb-3">
          · MAINTENANCE: Apply 0.75 to 1 lb N/1000 sq ft in March, May, September, and November. 
          Adjust N rate and timing to accommodate climatic conditions and management practices. 
          If lower maintenance is desired, the May application can be eliminated.
        </p>
        <p className="mb-3">
          · Apply half of recommended phosphate in spring and again in fall.
        </p>
        <p className="mb-3">
          · Apply recommended potash in fall. If the soil is sandy, apply 1 lb of potash/1000 sq ft 
          in fall and apply the remaining potash in several smaller applications throughout the 
          growing season.
        </p>
        <p className="mb-3">
          · If the recommended amount of limestone is not incorporated into the soil prior to 
          establishment, surface apply up to 50 lbs/1000 sq ft every 4 to 6 months until the 
          recommended amount is applied.
        </p>
      </div>
    </div>
  );
}
