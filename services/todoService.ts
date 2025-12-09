import { Todo, TodoCreateUpdate } from '@/types/todo';

async function handleResponse(response: Response) {
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error || 'Something went wrong');
  }
  if (response.status === 204) return; // No content for DELETE
  return response.json();
}

export const todoService = {
  // Get all todos
  async getTodos(skip: number = 0, limit: number = 100): Promise<Todo[]> {
    const response = await fetch(
      `/api/todos?skip=${skip}&limit=${limit}`
    );
    return handleResponse(response);
  },

  // Get single todo
  async getTodo(id: number): Promise<Todo> {
    const response = await fetch(`/api/todos/${id}`);
    return handleResponse(response);
  },

  // Create todo
  async createTodo(todo: TodoCreateUpdate): Promise<Todo> {
    const response = await fetch('/api/todos', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(todo),
    });
    return handleResponse(response);
  },

  // Update todo
  async updateTodo(id: number, todo: Partial<TodoCreateUpdate>): Promise<Todo> {
    const response = await fetch(`/api/todos/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(todo),
    });
    return handleResponse(response);
  },

  // Delete todo
  async deleteTodo(id: number): Promise<void> {
    const response = await fetch(`/api/todos/${id}`, {
      method: 'DELETE',
    });
    return handleResponse(response);
  },

  // Toggle todo completion
  async toggleTodoCompletion(id: number): Promise<Todo> {
    if (!id) {
      throw new Error('Todo ID is required');
    }
    
    const response = await fetch(`/api/todos/${id}/complete`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.error || 'Failed to toggle todo completion');
    }
    
    return response.json();
  },
};
