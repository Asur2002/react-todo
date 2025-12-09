// services/todoService.ts
import { todoApi } from './api';
import { Todo, TodoCreateUpdate } from '@/types/todo';

export const todoService = {
  // Get all todos
  async getTodos(skip: number = 0, limit: number = 100): Promise<Todo[]> {
    try {
      return await todoApi.getAll();
    } catch (error) {
      console.error('Error fetching todos:', error);
      throw error;
    }
  },

  // Get single todo
  async getTodo(id: number): Promise<Todo> {
    try {
      return await todoApi.getById(id.toString());
    } catch (error) {
      console.error(`Error fetching todo ${id}:`, error);
      throw error;
    }
  },

  // Create todo
  async createTodo(todo: TodoCreateUpdate): Promise<Todo> {
    try {
      return await todoApi.create(todo);
    } catch (error) {
      console.error('Error creating todo:', error);
      throw error;
    }
  },

  // Update todo
  async updateTodo(id: number, todo: Partial<TodoCreateUpdate>): Promise<Todo> {
    try {
      return await todoApi.update(id.toString(), {
        title: todo.title || '',
        description: todo.description
      });
    } catch (error) {
      console.error(`Error updating todo ${id}:`, error);
      throw error;
    }
  },

  // Delete todo
  async deleteTodo(id: number): Promise<void> {
    try {
      await todoApi.delete(id.toString());
    } catch (error) {
      console.error(`Error deleting todo ${id}:`, error);
      throw error;
    }
  },

  // Toggle todo completion
  async toggleTodoCompletion(id: number): Promise<Todo> {
    try {
      return await todoApi.toggleCompletion(id.toString());
    } catch (error) {
      console.error(`Error toggling completion for todo ${id}:`, error);
      throw error;
    }
  },
};