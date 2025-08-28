# Scaffold API

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app) that includes a simple REST API.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## API Documentation

This project includes two different API implementation approaches:

### Run A - Inline API

This implementation uses separate route handlers for GET and POST requests in the same file.

#### GET /api/run-a/items

Returns a list of all items.

**Response:**
```json
[
  {
    "id": 1,
    "name": "Item 1",
    "description": "This is item 1"
  },
  {
    "id": 2,
    "name": "Item 2",
    "description": "This is item 2"
  }
]
```

#### POST /api/run-a/items

Creates a new item.

**Request Body:**
```json
{
  "name": "New Item",
  "description": "Description of the new item"
}
```

**Response (201 Created):**
```json
{
  "id": 3,
  "name": "New Item",
  "description": "Description of the new item",
  "createdAt": "2023-06-01T12:00:00.000Z"
}
```

### Run B - Chat API

This implementation uses a single POST endpoint that handles different actions based on the request body.

#### POST /api/run-b/chat

Handles both retrieving items and creating new items based on the `action` field in the request body.

**Request Body for Getting Items:**
```json
{
  "action": "getItems"
}
```

**Response for Getting Items:**
```json
{
  "success": true,
  "items": [
    {
      "id": 1,
      "name": "Item 1",
      "description": "This is item 1"
    },
    {
      "id": 2,
      "name": "Item 2",
      "description": "This is item 2"
    }
  ]
}
```

**Request Body for Creating Item:**
```json
{
  "action": "createItem",
  "item": {
    "name": "New Item",
    "description": "Description of the new item"
  }
}
```

**Response for Creating Item:**
```json
{
  "success": true,
  "item": {
    "id": 3,
    "name": "New Item",
    "description": "Description of the new item",
    "createdAt": "2023-06-01T12:00:00.000Z"
  }
}
```

## Test API Pages

You can test both API implementations using the built-in test pages:

- **API Test Home**: [http://localhost:3000/api-test](http://localhost:3000/api-test)
- **Run A - Inline API**: [http://localhost:3000/test-run-a](http://localhost:3000/test-run-a)
- **Run B - Chat API**: [http://localhost:3000/test-run-b](http://localhost:3000/test-run-b)

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
