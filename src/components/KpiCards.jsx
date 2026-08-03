import { AlertTriangle, CheckCircle, Clock, ShieldAlert } from 'lucide-react';
import { differenceInDays } from 'date-fns';

export default function KpiCards({ vehicles }) {
  const now = new Date();

  // Calculate stats
  let overduePMI = 0;
  let upcomingMOT = 0;
  let upcomingTax = 0;
  let upcomingInsurance = 0;

  vehicles.forEach((v) => {
    if (v.pmiDate && differenceInDays(new Date(v.pmiDate), now) < 0) overduePMI++;
    if (v.motDate && differenceInDays(new Date(v.motDate), now) <= 30 && differenceInDays(new Date(v.motDate), now) >= 0) upcomingMOT++;
    if (v.taxDate && differenceInDays(new Date(v.taxDate), now) <= 30 && differenceInDays(new Date(v.taxDate), now) >= 0) upcomingTax++;
    if (v.insuranceDate && differenceInDays(new Date(v.insuranceDate), now) <= 30 && differenceInDays(new Date(v.insuranceDate), now) >= 0) upcomingInsurance++;
  });

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <div className="bg-white dark:bg-[#0c0c0f] border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400 mb-1">Overdue PMIs</p>
          <h3 className="text-3xl font-bold text-zinc-950 dark:text-zinc-50">{overduePMI}</h3>
        </div>
        <div className={`p-3 rounded-full ${overduePMI > 0 ? 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400' : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'}`}>
          {overduePMI > 0 ? <AlertTriangle size={24} /> : <CheckCircle size={24} />}
        </div>
      </div>

      <div className="bg-white dark:bg-[#0c0c0f] border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400 mb-1">MOT due (&lt;30d)</p>
          <h3 className="text-3xl font-bold text-zinc-950 dark:text-zinc-50">{upcomingMOT}</h3>
        </div>
        <div className="p-3 rounded-full bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
          <Clock size={24} />
        </div>
      </div>

      <div className="bg-white dark:bg-[#0c0c0f] border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400 mb-1">Tax due (&lt;30d)</p>
          <h3 className="text-3xl font-bold text-zinc-950 dark:text-zinc-50">{upcomingTax}</h3>
        </div>
        <div className="p-3 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
          <Clock size={24} />
        </div>
      </div>

      <div className="bg-white dark:bg-[#0c0c0f] border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400 mb-1">Ins. Renewal (&lt;30d)</p>
          <h3 className="text-3xl font-bold text-zinc-950 dark:text-zinc-50">{upcomingInsurance}</h3>
        </div>
        <div className="p-3 rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400">
          <ShieldAlert size={24} />
        </div>
      </div>
    </div>
  );
}
