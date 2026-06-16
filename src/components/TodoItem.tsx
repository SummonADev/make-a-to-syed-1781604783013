import { useState } from 'react';
import { Pencil, Trash2, Check, X } from 'lucide-react';
import clsx from 'clsx';
import type { Todo, Priority } from '@/types';

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string, priority: Priority, category: string) => void;
};

const PRIORITY_STYLES: Record<Priority, string> = {
  low: 'bg-emerald-100 text-emerald-700',
  medium: 'bg-amber-100 text-amber-700',
  high: 'bg-rose-100 text-rose-700',
};

const PRIORITY_DOT: Record<Priority, string> = {
  low: 'bg-emerald-400',
  medium: 'bg-amber-400',
  high: 'bg-rose-400',
};

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [editing, setEditing] = useState<boolean>(false);
  const [editText, setEditText] = useState<string>(todo.text);
  const [editPriority, setEditPriority] = useState<Priority>(todo.priority);
  const [editCategory, setEditCategory] = useState<string>(todo.category);

  function handleSave() {
    if (!editText.trim()) return;
    onEdit(todo.id, editText, editPriority, editCategory);
    setEditing(false);
  }

  function handleCancel() {
    setEditText(todo.text);
    setEditPriority(todo.priority);
    setEditCategory(todo.category);
    setEditing(false);
  }

  const priorities: Priority[] = ['low', 'medium', 'high'];

  return (
    <li
      className={clsx(
        'group flex items-start gap-3 rounded-2xl border p-4 transition-all',
        todo.completed
          ? 'bg-slate-50 border-slate-100 opacity-60'
          : 'bg-white border-slate-100 hover:border-brand/30 hover:shadow-sm'
      )}
    >
      {/* Checkbox */}
      {!editing && (
        <button
          onClick={() => onToggle(todo.id)}
          className={clsx(
            'mt-0.5 flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all',
            todo.completed
              ? 'bg-brand border-brand text-white'
              : 'border-slate-300 hover:border-brand'
          )}
        >
          {todo.completed && <Check size={11} strokeWidth={3} />}
        </button>
      )}

      {/* Content */}
      <div className="flex-1 min-w-0">
        {editing ? (
          <div className="space-y-2">
            <input
              autoFocus
              type="text"
              value={editText}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditText(e.target.value)}
              onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                if (e.key === 'Enter') handleSave();
                if (e.key === 'Escape') handleCancel();
              }}
              className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand/50 focus:border-brand"
            />
            <div className="flex gap-4 flex-wrap">
              <div className="flex gap-1 items-center">
                <span className="text-xs text-slate-400">Priority:</span>
                {priorities.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setEditPriority(p)}
                    className={clsx(
                      'px-2 py-0.5 rounded-full text-xs font-semibold capitalize transition-all',
                      PRIORITY_STYLES[p],
                      editPriority === p ? 'ring-2 ring-offset-1 ring-brand' : 'opacity-50 hover:opacity-100'
                    )}
                  >
                    {p}
                  </button>
                ))}
              </div>
              <div className="flex gap-1 items-center">
                <span className="text-xs text-slate-400">Category:</span>
                <input
                  type="text"
                  value={editCategory}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditCategory(e.target.value)}
                  className="rounded border border-slate-200 px-2 py-0.5 text-xs focus:outline-none focus:ring-1 focus:ring-brand"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleSave}
                className="flex items-center gap-1 bg-brand text-white rounded-lg px-3 py-1 text-xs font-semibold hover:bg-brand-dark transition-colors"
              >
                <Check size={12} /> Save
              </button>
              <button
                onClick={handleCancel}
                className="flex items-center gap-1 bg-slate-100 text-slate-600 rounded-lg px-3 py-1 text-xs font-semibold hover:bg-slate-200 transition-colors"
              >
                <X size={12} /> Cancel
              </button>
            </div>
          </div>
        ) : (
          <div>
            <p
              className={clsx(
                'text-sm leading-snug break-words',
                todo.completed ? 'line-through text-slate-400' : 'text-slate-700'
              )}
            >
              {todo.text}
            </p>
            <div className="flex gap-2 mt-1.5 flex-wrap">
              {/* Priority badge */}
              <span
                className={clsx(
                  'inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full font-medium',
                  PRIORITY_STYLES[todo.priority]
                )}
              >
                <span className={clsx('w-1.5 h-1.5 rounded-full', PRIORITY_DOT[todo.priority])} />
                {todo.priority}
              </span>
              {/* Category badge */}
              <span className="inline-flex items-center text-xs px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 font-medium capitalize">
                {todo.category}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Actions */}
      {!editing && (
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
          <button
            onClick={() => setEditing(true)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-brand hover:bg-brand/10 transition-all"
            title="Edit"
          >
            <Pencil size={14} />
          </button>
          <button
            onClick={() => onDelete(todo.id)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-all"
            title="Delete"
          >
            <Trash2 size={14} />
          </button>
        </div>
      )}
    </li>
  );
}
