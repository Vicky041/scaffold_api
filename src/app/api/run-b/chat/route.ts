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

// POST /api/run-b/chat - Chat-based API implementation
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Check if this is a GET or POST request for items
    if (body.action === 'getItems') {
      // Handle GET items request
      return NextResponse.json({
        success: true,
        items: items,
        message: 'Items retrieved successfully'
      });
    } 
    else if (body.action === 'createItem') {
      // Validate request body for creating an item
      if (!body.item || !body.item.name) {
        return NextResponse.json(
          { success: false, error: 'Name is required' },
          { status: 400 }
        );
      }
      
      // Create new item
      const newItem = {
        id: items.length + 1,
        name: body.item.name,
        description: body.item.description || '',
        createdAt: new Date().toISOString(),
      };
      
      // Add to mock database
      items.push(newItem);
      
      return NextResponse.json({
        success: true,
        item: newItem,
        message: 'Item created successfully'
      }, { status: 201 });
    }
    else {
      // Unknown action
      return NextResponse.json(
        { success: false, error: 'Unknown action' },
        { status: 400 }
      );
    }
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Invalid request body' },
      { status: 400 }
    );
  }
}