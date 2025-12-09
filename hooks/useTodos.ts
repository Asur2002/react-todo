import { useState, useEffect, useCallback } from 'react';
import { Todo, TodoCreateUpdate } from '@/types/todo';
import { todoService } from '@/services/todoService';

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTodos = useCallback(async () => {
    try {
      setLoading(true);
      const data = await todoService.getTodos();
      setTodos(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch todos');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const addTodo = async (todo: TodoCreateUpdate) => {
    try {
      const newTodo = await todoService.createTodo(todo);
      setTodos((prev) => [newTodo, ...prev]);
      return { success: true };
    } catch (err) {
      return { 
        success: false, 
        error: err instanceof Error ? err.message : 'Failed to add todo' 
      };
    }
  };

  const updateTodo = async (id: number, updates: Partial<TodoCreateUpdate>) => {
    try {
      const updatedTodo = await todoService.updateTodo(id, updates);
      setTodos((prev) =>
        prev.map((todo) => (todo.id === id ? updatedTodo : todo))
      );
      return { success: true };
    } catch (err) {
      return { 
        success: false, 
        error: err instanceof Error ? err.message : 'Failed to update todo' 
      };
    }
  };

  const toggleTodo = async (id: number) => {
    try {
      const updatedTodo = await todoService.toggleTodoCompletion(id);
      setTodos((prev) =>
        prev.map((todo) => (todo.id === id ? updatedTodo : todo))
      );
      return { success: true };
    } catch (err) {
      return { 
        success: false, 
        error: err instanceof Error ? err.message : 'Failed to toggle todo' 
      };
    }
  };

  const deleteTodo = async (id: number) => {
    try {
      console.log('Deleting todo with ID:', id);
      await todoService.deleteTodo(id);
      // Optimistically update the UI
      setTodos((prev) => prev.filter((todo) => todo.id !== id));
      return { success: true };
    } catch (err) {
      console.error('Error in deleteTodo:', err);
      // Re-fetch todos to ensure consistency with the server
      await fetchTodos();
      return { 
        success: false, 
        error: err instanceof Error ? err.message : 'Failed to delete todo' 
      };
    }
  };

  return {
    todos,
    loading,
    error,
    addTodo,
    updateTodo,
    toggleTodo,
    deleteTodo,
    refresh: fetchTodos,
  };
}
