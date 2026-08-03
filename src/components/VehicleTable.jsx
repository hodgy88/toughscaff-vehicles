import { differenceInDays, format, isValid, parseISO } from 'date-fns';
import { ChevronRight } from 'lucide-react';

export default function VehicleTable({ vehicles, onSelectVehicle, selectedVehicleId }) {
  const now = new Date();

  const getUrgencyColor = (dateString) => {
    if (!dateString) return 'bg-zinc-100 text-zinc-500';
    const date = new Date(dateString);
    if (!isValid(date)) return 'bg-zinc-100 text-zinc-500';
    
    const diff = differenceInDays(date, now);
    if (diff < 0) return 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-400';
    if (diff <= 30) return 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400';
    return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400';
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return isValid(date) ? format(date, 'MMM dd, yyyy') : '-';
  };

  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden flex-1">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-zinc-50 dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400 sticky top-0 z-10 border-b border-zinc-200 dark:border-zinc-800">
            <tr>
              <th className="px-6 py-4 font-medium">Registration</th>
              <th className="px-6 py-4 font-medium">Make & Model</th>
              <th className="px-6 py-4 font-medium">PMI Date</th>
              <th className="px-6 py-4 font-medium">MOT Date</th>
              <th className="px-6 py-4 font-medium">Tax Date</th>
              <th className="px-6 py-4 font-medium">Ins. Renewal</th>
              <th className="px-6 py-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {vehicles.map((vehicle) => (
              <tr 
                key={vehicle.id} 
                onClick={() => onSelectVehicle(vehicle)}
                className={`hover:bg-zinc-50 dark:hover:bg-zinc-800/50 cursor-pointer transition-colors ${selectedVehicleId === vehicle.id ? 'bg-blue-50 dark:bg-blue-900/20' : ''}`}
              >
                <td className="px-6 py-4 font-medium text-zinc-900 dark:text-zinc-100">
                  <span className="font-mono bg-zinc-100 dark:bg-zinc-800 px-2 py-1 rounded text-sm">
                    {vehicle.registration}
                  </span>
                </td>
                <td className="px-6 py-4 text-zinc-600 dark:text-zinc-300">
                  {vehicle.makeModel}
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getUrgencyColor(vehicle.pmiDate)}`}>
                    {formatDate(vehicle.pmiDate)}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getUrgencyColor(vehicle.motDate)}`}>
                    {formatDate(vehicle.motDate)}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getUrgencyColor(vehicle.taxDate)}`}>
                    {formatDate(vehicle.taxDate)}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getUrgencyColor(vehicle.insuranceDate)}`}>
                    {formatDate(vehicle.insuranceDate)}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <ChevronRight size={18} className="text-zinc-400 inline" />
                </td>
              </tr>
            ))}
            {vehicles.length === 0 && (
              <tr>
                <td colSpan={7} className="px-6 py-12 text-center text-zinc-500">
                  No vehicles found. Click "Add Vehicle" to get started.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
