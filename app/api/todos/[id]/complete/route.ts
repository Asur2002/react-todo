import { NextRequest, NextResponse } from 'next/server';

const API_BASE_URL = 'http://127.0.0.1:8000';

// Helper function to get todo ID from params
async function getTodoId(params: { id: string }): Promise<string | null> {
  try {
    const { id } = params;
    if (!id || id === 'undefined') {
      return null;
    }
    return id;
  } catch (error) {
    console.error('Error getting todo ID:', error);
    return null;
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const todoId = await getTodoId(params);
    
    if (!todoId) {
      return NextResponse.json(
        { error: 'Valid todo ID is required' },
        { status: 400 }
      );
    }

    const response = await fetch(`${API_BASE_URL}/todos/${todoId}/complete`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      return NextResponse.json(
        { error: error.detail || 'Failed to toggle todo completion' },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Toggle completion error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
