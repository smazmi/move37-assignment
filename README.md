# Real-Time Polling Application

This project is a real-time polling application built with Node.js, Express, PostgreSQL, Prisma, and Socket.IO. It allows users to create polls, vote on options, and see live results in real-time.

## Table of Contents

- [Technologies Used](#technologies-used)
- [Setup Instructions](#setup-instructions)
- [API Endpoints](#api-endpoints)
- [WebSocket Events](#websocket-events)
- [Database Schema](#database-schema)
- [Testing the Application](#testing-the-application)
- [License](#license)

## Technologies Used

- **Backend Framework**: Node.js with Express.js
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Real-time Communication**: Socket.IO
- **Package Manager**: Bun
- **Authentication**: JWT (ready for implementation)

## Setup Instructions

### Prerequisites

- [Bun](https://bun.sh/) installed on your system
- [Docker](https://www.docker.com/) installed for database setup
- [Git](https://git-scm.com/) for cloning the repository

### 1. Clone and Install

```bash
git clone https://github.com/smazmi/move37-assignment
cd realtime-polling-app
bun install
```

### 2. Environment Setup

Copy the example environment file and configure your settings:

```bash
cp .env.example .env
```

Update the `.env` file with your specific configuration:

```bash
DATABASE_URL="postgresql://postgres:password@localhost:5432/polling_db"
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production-make-it-at-least-32-characters"
PORT=3000
NODE_ENV="development"
```

**Important**: Make sure to use a strong, unique JWT secret in production!

### 3. Database Setup

Start the PostgreSQL database using Docker:

```bash
docker-compose up -d
```

Wait for the database to be ready (about 10-15 seconds), then run Prisma migrations:

```bash
bun run migrate
```

Generate Prisma client:

```bash
bun run generate
```

### 4. Start the Application

```bash
bun run dev
```

The application will be running on `http://localhost:3000`.

## API Endpoints

### Health Check
- `GET /health` - Check if the application is running

### Authentication & Users
- `POST /api/users` - Register a new user
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "securepassword123"
  }
  ```
- `POST /api/users/login` - Login user and get JWT token
  ```json
  {
    "email": "john@example.com",
    "password": "securepassword123"
  }
  ```
- `GET /api/users/me` - Get current authenticated user (requires authentication)
- `GET /api/users/:id` - Retrieve a user by ID

### Polls
- `POST /api/polls` - Create a new poll (requires authentication)
  ```json
  {
    "question": "What is your favorite programming language?",
    "options": ["JavaScript", "Python", "TypeScript", "Go"],
    "isPublished": true
  }
  ```
- `GET /api/polls` - Get all polls with vote counts
- `GET /api/polls/:id` - Get a specific poll by ID with vote counts

### Votes
- `POST /api/votes` - Submit a vote for a poll option (requires authentication)
  ```json
  {
    "pollOptionId": 2
  }
  ```

## WebSocket Events

### Client to Server Events
- `joinPoll` - Join a poll room for real-time updates
  ```javascript
  socket.emit('joinPoll', '1'); // Join poll with ID 1
  ```
- `leavePoll` - Leave a poll room
  ```javascript
  socket.emit('leavePoll', '1'); // Leave poll with ID 1
  ```

### Server to Client Events
- `voteUpdate` - Real-time vote count updates
  ```javascript
  socket.on('voteUpdate', (data) => {
    console.log('Vote update for poll:', data.pollId);
    console.log('Results:', data.results);
  });
  ```

## Database Schema

The application uses the following entities with proper relationships:

### User Model
- `id` (Primary Key)
- `name` (String)
- `email` (String, Unique)
- `passwordHash` (String)
- `createdAt` (DateTime)
- `updatedAt` (DateTime)

### Poll Model
- `id` (Primary Key)
- `question` (String)
- `isPublished` (Boolean, default: false)
- `createdAt` (DateTime)
- `updatedAt` (DateTime)
- `creatorId` (Foreign Key to User)

### PollOption Model
- `id` (Primary Key)
- `text` (String)
- `pollId` (Foreign Key to Poll)

### Vote Model
- `id` (Primary Key)
- `userId` (Foreign Key to User)
- `pollOptionId` (Foreign Key to PollOption)
- `createdAt` (DateTime)

### Relationships
- **One-to-Many**: User → Polls (creator relationship)
- **One-to-Many**: Poll → PollOptions
- **Many-to-Many**: User ↔ PollOptions (through Vote)
- **Unique Constraint**: One vote per user per poll option

## Testing the Application

### 1. Register a User
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123"}'
```

### 2. Login User
```bash
curl -X POST http://localhost:3000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```
**Save the returned token for authenticated requests.**

### 3. Create a Poll (requires authentication)
```bash
curl -X POST http://localhost:3000/api/polls \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE" \
  -d '{"question":"What is your favorite color?","options":["Red","Blue","Green"],"isPublished":true}'
```

### 4. Submit Votes (requires authentication)
```bash
curl -X POST http://localhost:3000/api/votes \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE" \
  -d '{"pollOptionId":1}'
```

### 5. Get Poll Results
```bash
curl http://localhost:3000/api/polls/1
```

### 6. Get Current User Info (requires authentication)
```bash
curl -X GET http://localhost:3000/api/users/me \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"
```

### 7. Test WebSocket Connection

Using a WebSocket client or browser console:

```javascript
const socket = io('http://localhost:3000');

// Join a poll room
socket.emit('joinPoll', '1');

// Listen for vote updates
socket.on('voteUpdate', (data) => {
  console.log('Real-time vote update:', data);
});
```

## Features Implemented

✅ **RESTful API**: Complete CRUD operations for Users, Polls, and Votes  
✅ **Authentication System**: JWT-based user authentication with login/register  
✅ **Authorization**: Protected endpoints for creating polls and voting  
✅ **Database Schema**: Proper one-to-many and many-to-many relationships  
✅ **Real-time Updates**: WebSocket implementation for live vote counts  
✅ **Data Validation**: Input validation, email format, and password strength checks  
✅ **Password Hashing**: Secure password storage with bcrypt  
✅ **Security**: JWT token validation with proper error handling  
✅ **CORS Support**: Cross-origin resource sharing enabled  
✅ **Health Check**: Application status endpoint  

## License

This project is licensed under the MIT License.