'use client';

import { useState } from 'react';
import { TodoItem } from '@/components/TodoItem';
import { TodoForm } from '@/components/TodoForm';
import { useTodos } from '@/hooks/useTodos';
import { Todo, TodoCreateUpdate } from '@/types/todo';

export default function TodoApp() {
  const { todos, loading, error, addTodo, updateTodo, toggleTodo, deleteTodo, refresh } = useTodos();
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const handleAddTodo = async (todoData: TodoCreateUpdate) => {
    const result = await addTodo(todoData);
    return result;
  };

  const handleUpdateTodo = async (id: number, title: string, description?: string) => {
    const result = await updateTodo(id, { title, description });
    return result;
  };

  const handleToggleTodo = async (id: number) => {
    const result = await toggleTodo(id);
    return result;
  };

  const handleDeleteTodo = async (id: number) => {
    const result = await deleteTodo(id);
    return result;
  };

  if (loading && todos.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center">Loading todos...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Todo App</h1>
          <p className="text-gray-600">Manage your tasks efficiently</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <TodoForm onSubmit={handleAddTodo} />
        </div>

        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded">
            <p>{error}</p>
            <button
              onClick={refresh}
              className="mt-2 text-sm font-medium text-red-700 hover:text-red-600"
            >
              Retry
            </button>
          </div>
        )}

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="p-4 border-b">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-medium text-gray-900">
                {filter === 'all' 
                  ? 'All Tasks' 
                  : filter === 'active' 
                    ? 'Active Tasks' 
                    : 'Completed Tasks'}
                <span className="ml-2 bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                  {filteredTodos.length}
                </span>
              </h2>
              <div className="flex space-x-2">
                <button
                  onClick={() => setFilter('all')}
                  className={`px-3 py-1 text-sm rounded-full ${
                    filter === 'all' 
                      ? 'bg-blue-100 text-blue-700' 
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setFilter('active')}
                  className={`px-3 py-1 text-sm rounded-full ${
                    filter === 'active' 
                      ? 'bg-green-100 text-green-700' 
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  Active
                </button>
                <button
                  onClick={() => setFilter('completed')}
                  className={`px-3 py-1 text-sm rounded-full ${
                    filter === 'completed' 
                      ? 'bg-purple-100 text-purple-700' 
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  Completed
                </button>
              </div>
            </div>
          </div>

          {loading && todos.length > 0 && (
            <div className="p-4 text-center text-gray-500">Updating...</div>
          )}

          <div className="divide-y">
            {filteredTodos.length === 0 ? (
              <div className="p-8 text-center text-gray-500">
                {filter === 'all'
                  ? 'No todos yet. Add one above!'
                  : filter === 'active'
                    ? 'No active todos.'
                    : 'No completed todos yet.'}
              </div>
            ) : (
              filteredTodos.map((todo) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={handleToggleTodo}
                  onDelete={handleDeleteTodo}
                  onEdit={handleUpdateTodo}
                />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
