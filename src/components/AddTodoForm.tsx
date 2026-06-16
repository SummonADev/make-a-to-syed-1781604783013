import { useState } from 'react';
import { Plus, ChevronDown, ChevronUp } from 'lucide-react';
import clsx from 'clsx';
import type { Priority } from '@/types';

type AddTodoFormProps = {
  onAdd: (text: string, priority: Priority, category: string) => void;
};

const PRIORITIES: { value: Priority; label: string; color: string }[] = [
  { value: 'low', label: 'Low', color: 'bg-emerald-100 text-emerald-700 border-emerald-300' },
  { value: 'medium', label: 'Medium', color: 'bg-amber-100 text-amber-700 border-amber-300' },
  { value: 'high', label: 'High', color: 'bg-rose-100 text-rose-700 border-rose-300' },
];

export default function AddTodoForm({ onAdd }: AddTodoFormProps) {
  const [text, setText] = useState<string>('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [category, setCategory] = useState<string>('');
  const [expanded, setExpanded] = useState<boolean>(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd(text, priority, category || 'General');
    setText('');
    setCategory('');
    setPriority('medium');
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="flex gap-2">
        <input
          type="text"
          value={text}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setText(e.target.value)}
          placeholder="Add a new task..."
          className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand/50 focus:border-brand transition-all"
        />
        <button
          type="submit"
          className="bg-brand hover:bg-brand-dark text-white rounded-xl px-4 py-3 flex items-center gap-1.5 text-sm font-semibold shadow transition-all hover:shadow-md active:scale-95"
        >
          <Plus size={18} />
          Add
        </button>
      </div>

      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="flex items-center gap-1 text-xs text-slate-400 hover:text-brand transition-colors"
      >
        {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        {expanded ? 'Hide options' : 'More options (priority & category)'}
      </button>

      {expanded && (
        <div className="flex gap-3 flex-wrap">
          {/* Priority */}
          <div className="flex gap-2 items-center">
            <span className="text-xs text-slate-500 font-medium">Priority:</span>
            {PRIORITIES.map((p) => (
              <button
                key={p.value}
                type="button"
                onClick={() => setPriority(p.value)}
                className={clsx(
                  'px-3 py-1 rounded-full text-xs font-semibold border transition-all',
                  p.color,
                  priority === p.value ? 'ring-2 ring-offset-1 ring-brand scale-105' : 'opacity-60 hover:opacity-100'
                )}
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* Category */}
          <div className="flex gap-2 items-center">
            <span className="text-xs text-slate-500 font-medium">Category:</span>
            <input
              type="text"
              value={category}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCategory(e.target.value)}
              placeholder="e.g. Work, Personal"
              className="rounded-lg border border-slate-200 px-3 py-1 text-xs text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand/50 focus:border-brand transition-all"
            />
          </div>
        </div>
      )}
    </form>
  );
}
