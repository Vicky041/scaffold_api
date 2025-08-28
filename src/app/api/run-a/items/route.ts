import { NextRequest, NextResponse } from 'next/server';

// Define Item interface
interface Item {
  id: number;
  name: string;
  description: string;
  createdAt?: string;
}

// Mock database
const items: Item[] = [
  { id: 1, name: 'Item 1', description: 'This is item 1' },
  { id: 2, name: 'Item 2', description: 'This is item 2' },
];

// GET /api/run-a/items - Inline implementation
export async function GET() {
  return NextResponse.json(items);
}

// POST /api/run-a/items - Inline implementation
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate request body
    if (!body.name) {
      return NextResponse.json(
        { error: 'Name is required' },
        { status: 400 }
      );
    }
    
    // Create new item
    const newItem = {
      id: items.length + 1,
      name: body.name,
      description: body.description || '',
      createdAt: new Date().toISOString(),
    };
    
    // Add to mock database
    items.push(newItem);
    
    return NextResponse.json(newItem, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Invalid request body' },
      { status: 400 }
    );
  }
}