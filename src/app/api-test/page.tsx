'use client';

import Link from 'next/link';

export default function ApiTest() {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">API Test Pages</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 border rounded-lg hover:shadow-md transition-shadow">
          <h2 className="text-xl font-semibold mb-3">Run A - Inline API</h2>
          <p className="mb-4 text-gray-600">
            This implementation uses separate route handlers for GET and POST requests.
            Each endpoint is defined as a separate function in the same file.
          </p>
          <Link 
            href="/test-run-a" 
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 inline-block"
          >
            Test Run A
          </Link>
        </div>
        
        <div className="p-6 border rounded-lg hover:shadow-md transition-shadow">
          <h2 className="text-xl font-semibold mb-3">Run B - Chat API</h2>
          <p className="mb-4 text-gray-600">
            This implementation uses a single POST endpoint that handles different actions.
            The client specifies the action in the request body.
          </p>
          <Link 
            href="/test-run-b" 
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 inline-block"
          >
            Test Run B
          </Link>
        </div>
      </div>
    </div>
  );
}