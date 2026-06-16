import { ClipboardList } from 'lucide-react';
import TodoItem from '@/components/TodoItem';
import type { Todo, Priority } from '@/types';

type TodoListProps = {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string, priority: Priority, category: string) => void;
};

export default function TodoList({ todos, onToggle, onDelete, onEdit }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-slate-300">
        <ClipboardList size={56} strokeWidth={1} />
        <p className="mt-4 text-sm font-medium">No tasks here!</p>
        <p className="text-xs mt-1">Add one above to get started.</p>
      </div>
    );
  }

  return (
    <ul className="space-y-2">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}
