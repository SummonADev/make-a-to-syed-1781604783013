import { Trash2 } from 'lucide-react';

type StatsBarProps = {
  activeCount: number;
  completedCount: number;
  onClearCompleted: () => void;
};

export default function StatsBar({ activeCount, completedCount, onClearCompleted }: StatsBarProps) {
  const total = activeCount + completedCount;
  const progressPct = total === 0 ? 0 : Math.round((completedCount / total) * 100);

  return (
    <div className="space-y-3 mb-3">
      <div className="flex items-center justify-between">
        <div className="flex gap-4">
          <span className="text-sm text-slate-500">
            <span className="font-bold text-slate-700">{activeCount}</span> remaining
          </span>
          <span className="text-sm text-slate-500">
            <span className="font-bold text-emerald-600">{completedCount}</span> done
          </span>
        </div>
        {completedCount > 0 && (
          <button
            onClick={onClearCompleted}
            className="flex items-center gap-1.5 text-xs text-rose-400 hover:text-rose-600 transition-colors font-medium"
          >
            <Trash2 size={13} />
            Clear done
          </button>
        )}
      </div>

      {/* Progress Bar */}
      {total > 0 && (
        <div className="space-y-1">
          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-brand to-emerald-400 rounded-full transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <p className="text-xs text-slate-400 text-right">{progressPct}% complete</p>
        </div>
      )}
    </div>
  );
}
