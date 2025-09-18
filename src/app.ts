import express from 'express';
import http from 'http';
import cors from 'cors';
import { setupRoutes } from './routes/index';
import { connectToDatabase } from './utils/database';
import { initSocket } from './services/socketService';

const app = express();
const server = http.createServer(app);

// Middleware
app.use(cors());
app.use(express.json());

// Connect to the database
connectToDatabase();

// Initialize WebSocket
const io = initSocket(server);

// Setup routes
setupRoutes(app);

// Health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({ 
        status: 'OK', 
        message: 'Real-time polling app is running',
        timestamp: new Date().toISOString()
    });
});

// Start the server
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
    console.log(`📊 WebSocket server is ready for real-time connections`);
    console.log(`🗄️  Database connection established`);
});