import { useState } from 'react';
import { Todo } from '@/types/todo';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => Promise<{ success: boolean; error?: string }>;
  onDelete: (id: number) => Promise<{ success: boolean; error?: string }>;
  onEdit: (id: number, title: string, description?: string) => Promise<{ success: boolean; error?: string }>;
}

export function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(todo.title);
  const [description, setDescription] = useState(todo.description || '');
  const [isLoading, setIsLoading] = useState(false);

  const handleToggle = async (e: React.ChangeEvent<HTMLInputElement>) => {
    e.stopPropagation();
    if (isLoading || !todo?.id) return;
    
    setIsLoading(true);
    try {
      await onToggle(todo.id);
    } catch (error) {
      console.error('Error toggling todo:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isLoading || !todo?.id) return;
    
    const confirmed = window.confirm('Are you sure you want to delete this todo?');
    if (!confirmed) return;
    
    setIsLoading(true);
    try {
      const result = await onDelete(todo.id);
      if (!result.success) {
        console.error('Failed to delete todo:', result.error);
        alert('Failed to delete todo. Please try again.');
      }
    } catch (error) {
      console.error('Error deleting todo:', error);
      alert('An error occurred while deleting the todo.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = async (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent event from bubbling up
    if (isEditing) {
      setIsLoading(true);
      await onEdit(todo.id, title, description);
      setIsEditing(false);
      setIsLoading(false);
    } else {
      setIsEditing(true);
    }
  };

  const handleCancel = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent event from bubbling up
    setTitle(todo.title);
    setDescription(todo.description || '');
    setIsEditing(false);
  };

  return (
    <div 
      className={`p-4 border rounded-lg mb-2 ${todo.completed ? 'bg-gray-50' : 'bg-white'} cursor-pointer`}
      onClick={() => setIsEditing(!isEditing)}
    >
      <div className="flex items-start">
        <div className="flex items-center">
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={handleToggle}
            disabled={isLoading}
            className="h-5 w-5 text-blue-600 rounded focus:ring-blue-500"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
        
        <div className="ml-3 flex-1">
          {isEditing ? (
            <div className="space-y-2">
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full p-2 border rounded"
                placeholder="Todo title"
                disabled={isLoading}
              />
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full p-2 border rounded"
                placeholder="Description (optional)"
                rows={2}
                disabled={isLoading}
              />
            </div>
          ) : (
            <div>
              <h3 className={`text-lg font-medium ${todo.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                {todo.title}
              </h3>
              {todo.description && (
                <p className="text-gray-600 mt-1">{todo.description}</p>
              )}
            </div>
          )}
          
          <div className="mt-2 flex space-x-2" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={handleEdit}
              disabled={isLoading}
              className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
            >
              {isEditing ? (isLoading ? 'Saving...' : 'Save') : 'Edit'}
            </button>
            
            {isEditing ? (
              <button
                onClick={handleCancel}
                disabled={isLoading}
                className="px-3 py-1 text-sm bg-gray-200 text-gray-800 rounded hover:bg-gray-300 disabled:opacity-50"
              >
                Cancel
              </button>
            ) : (
              <button
                onClick={handleDelete}
                disabled={isLoading}
                className="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600 disabled:opacity-50"
              >
                {isLoading ? 'Deleting...' : 'Delete'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
