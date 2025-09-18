import { Server } from "socket.io";
import { Server as HttpServer } from "http";

let io: Server;

export const initSocket = (server: HttpServer) => {
    io = new Server(server, {
        cors: {
            origin: "*",
            methods: ["GET", "POST"],
        },
    });

    io.on('connection', (socket) => {
        console.log('A user connected:', socket.id);

        // Handle joining a poll room for real-time updates
        socket.on('joinPoll', (pollId: string) => {
            socket.join(`poll_${pollId}`);
            console.log(`User ${socket.id} joined poll room: poll_${pollId}`);
        });

        // Handle leaving a poll room
        socket.on('leavePoll', (pollId: string) => {
            socket.leave(`poll_${pollId}`);
            console.log(`User ${socket.id} left poll room: poll_${pollId}`);
        });

        socket.on('disconnect', () => {
            console.log('User disconnected:', socket.id);
        });
    });

    return io;
};

export const getSocketInstance = (): Server | null => {
    return io || null;
};

export const broadcastVoteUpdate = (pollId: string, updatedResults: any) => {
    if (io) {
        io.to(`poll_${pollId}`).emit('voteUpdate', updatedResults);
    }
};

export const broadcastToAll = (event: string, data: any) => {
    if (io) {
        io.emit(event, data);
    }
};