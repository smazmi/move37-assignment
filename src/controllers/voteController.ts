import { Request, Response } from 'express';
import { getPrismaClient } from '../utils/database';
import { getSocketInstance } from '../services/socketService';

const prisma = getPrismaClient();

export const submitVote = async (req: Request, res: Response) => {
    try {
        const { pollOptionId } = req.body;

        // Validate required fields
        if (!pollOptionId) {
            return res.status(400).json({ 
                error: 'Poll Option ID is required' 
            });
        }

        // Get user ID from authenticated user
        if (!req.user) {
            return res.status(401).json({ error: 'Authentication required to vote' });
        }

        const userId = req.user.userId;

        // Get poll option to verify it exists and get poll ID
        const pollOption = await prisma.pollOption.findUnique({
            where: { id: pollOptionId },
            include: { poll: true }
        });

        if (!pollOption) {
            return res.status(404).json({ error: 'Poll option not found' });
        }

        // Check if user has already voted on this poll option
        const existingVote = await prisma.vote.findUnique({
            where: {
                unique_user_poll_option_vote: {
                    userId,
                    pollOptionId
                }
            }
        });

        if (existingVote) {
            return res.status(400).json({ 
                error: 'User has already voted on this poll option' 
            });
        }

        // Create a new vote
        const vote = await prisma.vote.create({
            data: {
                userId,
                pollOptionId
            },
            include: {
                pollOption: true,
                user: {
                    select: {
                        id: true,
                        name: true
                    }
                }
            }
        });

        // Get updated vote counts for all options in this poll
        const pollOptions = await prisma.pollOption.findMany({
            where: { pollId: pollOption.poll.id },
            include: { votes: true }
        });

        const voteResults = pollOptions.map((option: any) => ({
            id: option.id,
            text: option.text,
            voteCount: option.votes.length
        }));

        // Broadcast updated results to all connected clients
        const io = getSocketInstance();
        if (io) {
            io.emit('voteUpdate', {
                pollId: pollOption.poll.id,
                results: voteResults
            });
        }

        return res.status(201).json({
            vote,
            results: voteResults
        });
    } catch (error) {
        console.error('Error submitting vote:', error);
        return res.status(500).json({ 
            error: 'An error occurred while submitting the vote' 
        });
    }
};