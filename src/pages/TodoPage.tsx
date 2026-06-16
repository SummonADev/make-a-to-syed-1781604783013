import { useTodos } from '@/hooks/useTodos';
import AddTodoForm from '@/components/AddTodoForm';
import TodoList from '@/components/TodoList';
import FilterBar from '@/components/FilterBar';
import StatsBar from '@/components/StatsBar';
import { CheckSquare } from 'lucide-react';

export default function TodoPage() {
  const {
    filteredTodos,
    filter,
    setFilter,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    categories,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    activeCount,
    completedCount,
  } = useTodos();

  return (
    <div className="min-h-screen py-10 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8 justify-center">
          <div className="bg-white rounded-2xl p-3 shadow-lg">
            <CheckSquare className="text-brand" size={32} />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-white drop-shadow-md">My Todos</h1>
            <p className="text-white/70 text-sm mt-0.5">Stay organized, stay productive</p>
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Add Form */}
          <div className="p-6 border-b border-slate-100">
            <AddTodoForm onAdd={addTodo} />
          </div>

          {/* Stats */}
          <div className="px-6 pt-4">
            <StatsBar
              activeCount={activeCount}
              completedCount={completedCount}
              onClearCompleted={clearCompleted}
            />
          </div>

          {/* Filter & Search */}
          <div className="px-6 pb-4">
            <FilterBar
              filter={filter}
              setFilter={setFilter}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              categories={categories}
            />
          </div>

          {/* Todo List */}
          <div className="px-6 pb-6">
            <TodoList
              todos={filteredTodos}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
              onEdit={editTodo}
            />
          </div>
        </div>

        <p className="text-center text-white/50 text-xs mt-6">
          Data saved to localStorage
        </p>
      </div>
    </div>
  );
}
