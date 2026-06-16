import type { EarthquakeData } from '../../types';
import { AlertTriangle } from 'lucide-react';

interface EarthquakeTableProps {
  data: EarthquakeData[];
}

function getMagnitudeColor(mag: number): string {
  if (mag >= 7) return 'bg-red-500 text-white';
  if (mag >= 6) return 'bg-orange-500 text-white';
  if (mag >= 5) return 'bg-yellow-500 text-black';
  if (mag >= 4) return 'bg-blue-500 text-white';
  return 'bg-slate-600 text-white';
}

export default function EarthquakeTable({ data }: EarthquakeTableProps) {
  if (data.length === 0) {
    return (
      <div className="text-center py-10 text-slate-400">
        <p className="text-sm">No earthquake data available</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-700 text-slate-400">
            <th className="px-4 py-3 text-left font-medium">Magnitude</th>
            <th className="px-4 py-3 text-left font-medium">Location</th>
            <th className="px-4 py-3 text-left font-medium hidden sm:table-cell">Depth</th>
            <th className="px-4 py-3 text-left font-medium hidden md:table-cell">Coordinates</th>
            <th className="px-4 py-3 text-left font-medium">Date & Time</th>
            <th className="px-4 py-3 text-left font-medium hidden lg:table-cell">Tsunami</th>
          </tr>
        </thead>
        <tbody>
          {data.map((eq) => (
            <tr key={eq.id} className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors">
              <td className="px-4 py-3">
                <span className={`inline-flex items-center justify-center w-12 h-7 rounded-lg text-xs font-bold ${getMagnitudeColor(eq.magnitude)}`}>
                  M{eq.magnitude}
                </span>
              </td>
              <td className="px-4 py-3">
                <p className="text-slate-200 font-medium truncate max-w-52">{eq.location}</p>
                {eq.region && <p className="text-slate-500 text-xs">{eq.region}</p>}
              </td>
              <td className="px-4 py-3 text-slate-300 hidden sm:table-cell">{eq.depth} km</td>
              <td className="px-4 py-3 text-slate-400 text-xs hidden md:table-cell font-mono">
                {Number(eq.latitude).toFixed(3)}, {Number(eq.longitude).toFixed(3)}
              </td>
              <td className="px-4 py-3 text-slate-300 text-xs whitespace-nowrap">
                {new Date(eq.occurred_at).toLocaleString('id-ID', {
                  day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit',
                })}
              </td>
              <td className="px-4 py-3 hidden lg:table-cell">
                {eq.has_tsunami_potential ? (
                  <span className="flex items-center gap-1 text-red-400 text-xs">
                    <AlertTriangle size={12} />
                    Potential
                  </span>
                ) : (
                  <span className="text-green-400 text-xs">None</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
