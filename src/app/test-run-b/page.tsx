'use client';

import { useState, useEffect } from 'react';

interface Item {
  id: number;
  name: string;
  description: string;
  createdAt?: string;
}

export default function TestRunB() {
  const [items, setItems] = useState<Item[]>([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Fetch items
  const fetchItems = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/run-b/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ action: 'getItems' }),
      });
      
      const data = await response.json();
      
      if (!data.success) {
        throw new Error(data.error || 'Failed to fetch items');
      }
      
      setItems(data.items);
      setError('');
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message || 'Failed to fetch items');
      } else {
        setError('Failed to fetch items');
      }
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Add new item
  const addItem = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim()) {
      setError('Name is required');
      return;
    }
    
    try {
      setLoading(true);
      const response = await fetch('/api/run-b/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action: 'createItem',
          item: { name, description }
        }),
      });
      
      const data = await response.json();
      
      if (!data.success) {
        throw new Error(data.error || 'Failed to add item');
      }
      
      // Refresh items list
      await fetchItems();
      
      // Reset form
      setName('');
      setDescription('');
      setError('');
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message || 'Failed to add item');
      } else {
        setError('Failed to add item');
      }
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Load items on component mount
  useEffect(() => {
    fetchItems();
  }, []);

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Run B - Chat API Test</h1>
      
      {/* Add Item Form */}
      <div className="mb-8 p-4 border rounded-lg">
        <h2 className="text-xl font-semibold mb-4">Add New Item</h2>
        <form onSubmit={addItem} className="space-y-4">
          <div>
            <label htmlFor="name" className="block mb-1">Name:</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-2 border rounded"
              disabled={loading}
            />
          </div>
          <div>
            <label htmlFor="description" className="block mb-1">Description:</label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-2 border rounded"
              rows={3}
              disabled={loading}
            />
          </div>
          {error && <p className="text-red-500">{error}</p>}
          <button
            type="submit"
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
            disabled={loading}
          >
            {loading ? 'Adding...' : 'Add Item'}
          </button>
        </form>
      </div>
      
      {/* Items List */}
      <div className="p-4 border rounded-lg">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Items List</h2>
          <button
            onClick={fetchItems}
            className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
            disabled={loading}
          >
            Refresh
          </button>
        </div>
        
        {loading ? (
          <p>Loading...</p>
        ) : items && items.length > 0 ? (
          <ul className="space-y-2">
            {items.map((item) => (
              <li key={item.id} className="p-3 border rounded">
                <h3 className="font-medium">{item.name}</h3>
                <p className="text-gray-600">{item.description}</p>
                {item.createdAt && (
                  <p className="text-xs text-gray-400 mt-1">Created: {new Date(item.createdAt).toLocaleString()}</p>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p>No items found.</p>
        )}
      </div>
    </div>
  );
}