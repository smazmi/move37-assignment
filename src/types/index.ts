export interface User {
    id: number;
    name: string;
    email: string;
    passwordHash: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface Poll {
    id: number;
    question: string;
    isPublished: boolean;
    createdAt: Date;
    updatedAt: Date;
    creatorId: number;
    creator?: User;
    options: PollOption[];
}

export interface PollOption {
    id: number;
    text: string;
    pollId: number;
    voteCount?: number;
    votes?: Vote[];
}

export interface Vote {
    id: number;
    userId: number;
    pollOptionId: number;
    createdAt: Date;
}

export interface VoteResult {
    id: number;
    text: string;
    voteCount: number;
}

export interface VoteUpdateEvent {
    pollId: number;
    results: VoteResult[];
}

// Auth-related interfaces
export interface JwtPayload {
    userId: number;
    email: string;
    iat?: number;
    exp?: number;
}

export interface AuthUser {
    id: number;
    name: string;
    email: string;
}

export interface LoginRequest {
    email: string;
    password: string;
}

export interface LoginResponse {
    user: AuthUser;
    token: string;
}

// Extend Express Request type to include user
declare global {
    namespace Express {
        interface Request {
            user?: JwtPayload;
        }
    }
}