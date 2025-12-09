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

export async function GET(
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

    const response = await fetch(`${API_BASE_URL}/todos/${todoId}`);
    if (!response.ok) {
      return NextResponse.json(
        { error: 'Todo not found' },
        { status: 404 }
      );
    }
    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error fetching todo:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function PUT(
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

    const body = await request.json();
    const response = await fetch(`${API_BASE_URL}/todos/${todoId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      return NextResponse.json(
        { error: error.detail || 'Failed to update todo' },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error('Error updating todo:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function DELETE(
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

    const response = await fetch(`${API_BASE_URL}/todos/${todoId}`, {
      method: 'DELETE',
    });
    
    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      return NextResponse.json(
        { error: error.detail || 'Failed to delete todo' },
        { status: response.status }
      );
    }
    
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.error('Error deleting todo:', error);
    return NextResponse.json(
      { error: 'Failed to delete todo' },
      { status: 500 }
    );
  }
}
