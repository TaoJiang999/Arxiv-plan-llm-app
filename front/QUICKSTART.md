# Quick Start Guide

## Running the Application

### Step 1: Start the Mock Server (Terminal 1)

```bash
cd /home/cavin/jt/Arxiv-plan-llm-app/front/mock-server
npm start
```

Expected output:
```
Mock server running on http://localhost:3001
Endpoints:
  POST http://localhost:3001/api/auth/login
  POST http://localhost:3001/api/chat/send
```

### Step 2: Start the Frontend (Terminal 2)

```bash
cd /home/cavin/jt/Arxiv-plan-llm-app/front/ai-chat-web
npm run dev
```

Expected output:
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

### Step 3: Access the Application

Open your browser and navigate to: `http://localhost:5173`

### Step 4: Login

- Username: any non-empty value (e.g., "admin")
- Password: any non-empty value (e.g., "password")

The mock server accepts any credentials.

### Step 5: Start Chatting

1. Click "New Chat" to create a conversation
2. Type a message in the input box
3. Press Enter or click the Send button
4. Watch the AI response stream in real-time with typewriter effect

## Project Status

✅ React frontend with Vite
✅ Tailwind CSS configured
✅ Authentication system with JWT
✅ Conversation management
✅ Streaming chat with typewriter effect
✅ Mock backend server
✅ API documentation (docs/API_INTERFACE.md)
✅ Database schema (docs/DB_SCHEMA.sql)

## Next Steps for Production

1. Implement Java Spring Boot backend following `docs/API_INTERFACE.md`
2. Set up MySQL database using `docs/DB_SCHEMA.sql`
3. Configure RabbitMQ message queues
4. Integrate Python inference service
5. Update frontend config to point to Java backend
