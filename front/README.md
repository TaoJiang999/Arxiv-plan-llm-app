# AI Chat Application

A production-ready AI Chat Application frontend built with React and Tailwind CSS, featuring real-time streaming responses and a mock backend server.

## Project Structure

```
.
├── ai-chat-web/          # React frontend application
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── contexts/     # React Context providers
│   │   ├── hooks/        # Custom React hooks
│   │   ├── pages/        # Page components
│   │   └── config.js     # Configuration management
│   └── ...
├── mock-server/          # Node.js Express mock backend
│   ├── server.js         # Mock API implementation
│   └── package.json
└── docs/                 # Documentation
    ├── API_INTERFACE.md  # API contract for Java backend
    └── DB_SCHEMA.sql     # MySQL database schema
```

## Features

- **User Authentication**: Login system with JWT token management
- **Real-time Streaming**: Typewriter effect for AI responses using HTTP streaming
- **Conversation Management**: Create and manage multiple chat conversations
- **Responsive UI**: Clean, modern interface built with Tailwind CSS
- **Mock Backend**: Fully functional mock server for immediate testing

## Prerequisites

- Node.js 18+ and npm
- Modern web browser

## Setup Instructions

### 1. Install Frontend Dependencies

```bash
cd ai-chat-web
npm install
```

### 2. Install Mock Server Dependencies

```bash
cd mock-server
npm install
```

## Running the Application

You need to run both the frontend and mock server simultaneously.

### Terminal 1: Start the Mock Server

```bash
cd mock-server
npm start
```

The mock server will start on `http://localhost:3001`

### Terminal 2: Start the Frontend

```bash
cd ai-chat-web
npm run dev
```

The frontend will start on `http://localhost:5173` (or another port if 5173 is busy)

## Usage

1. Open your browser and navigate to the frontend URL (typically `http://localhost:5173`)
2. On the login page, enter any username and password (the mock server accepts any non-empty credentials)
3. Click "Sign In" to access the chat interface
4. Click "New Chat" to start a conversation
5. Type a message and press Enter or click the Send button
6. Watch the AI response stream in real-time with a typewriter effect

## Mock Server Endpoints

The mock server provides the following endpoints:

- `POST /api/auth/login` - User authentication
- `POST /api/chat/send` - Send message and receive streaming response

## Configuration

The frontend API base URL can be configured via environment variable:

Create a `.env` file in the `ai-chat-web` directory:

```env
VITE_API_BASE_URL=http://localhost:3001
```

## Next Steps: Java Backend Integration

When the Java backend is ready:

1. Review `docs/API_INTERFACE.md` for the complete API contract
2. Implement the endpoints as specified
3. Set up MySQL database using `docs/DB_SCHEMA.sql`
4. Configure RabbitMQ for message queuing
5. Update the frontend `VITE_API_BASE_URL` to point to the Java backend

## Architecture Flow

```
Frontend (React)
    ↓ HTTP POST
Java Backend
    ↓ Push message
RabbitMQ (inference.requests queue)
    ↓ Consume
Python Inference Service (LLM)
    ↓ Push chunks
RabbitMQ (inference.responses queue)
    ↓ Consume
Java Backend
    ↓ HTTP Stream (chunked)
Frontend (displays with typewriter effect)
```

## Technology Stack

**Frontend:**
- React 18
- Vite
- Tailwind CSS
- React Router
- Axios
- Lucide React (icons)

**Mock Server:**
- Node.js
- Express
- CORS

**Future Backend:**
- Java Spring Boot
- RabbitMQ
- MySQL
- JWT Authentication

## Development Notes

- The streaming implementation uses the Fetch API with ReadableStream
- Messages are stored in React Context (in-memory for now)
- The mock server simulates streaming with 50ms delays between chunks
- All UUIDs are generated client-side using the `uuid` library
