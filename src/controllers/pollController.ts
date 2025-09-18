import { Request, Response } from 'express';
import { getPrismaClient } from '../utils/database';

const prisma = getPrismaClient();

export const createPoll = async (req: Request, res: Response) => {
    try {
        const { question, options, isPublished = false } = req.body;

        // Validate required fields
        if (!question || !options || !Array.isArray(options) || options.length < 2) {
            return res.status(400).json({ 
                error: 'Question and at least 2 options are required' 
            });
        }

        // Get creator ID from authenticated user
        if (!req.user) {
            return res.status(401).json({ error: 'Authentication required to create polls' });
        }

        const creatorId = req.user.userId;

        const newPoll = await prisma.poll.create({
            data: {
                question,
                isPublished,
                creatorId,
                options: {
                    create: options.map((option: string) => ({ text: option }))
                }
            },
            include: {
                options: true,
                creator: {
                    select: {
                        id: true,
                        name: true,
                        email: true
                    }
                }
            }
        });

        res.status(201).json(newPoll);
    } catch (error) {
        console.error('Error creating poll:', error);
        res.status(500).json({ error: 'Error creating poll' });
    }
};

export const getPollById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const poll = await prisma.poll.findUnique({
            where: { id: Number(id) },
            include: {
                options: {
                    include: {
                        votes: true
                    }
                },
                creator: {
                    select: {
                        id: true,
                        name: true,
                        email: true
                    }
                }
            }
        });

        if (!poll) {
            return res.status(404).json({ error: 'Poll not found' });
        }

        // Add vote counts to options
        const pollWithVoteCounts = {
            ...poll,
            options: poll.options.map((option: any) => ({
                ...option,
                voteCount: option.votes.length,
                votes: undefined // Remove votes array from response
            }))
        };

        res.status(200).json(pollWithVoteCounts);
    } catch (error) {
        console.error('Error retrieving poll:', error);
        res.status(500).json({ error: 'Error retrieving poll' });
    }
};

export const getAllPolls = async (req: Request, res: Response) => {
    try {
        const polls = await prisma.poll.findMany({
            include: {
                options: {
                    include: {
                        votes: true
                    }
                },
                creator: {
                    select: {
                        id: true,
                        name: true,
                        email: true
                    }
                }
            },
            orderBy: {
                createdAt: 'desc'
            }
        });

        // Add vote counts to options
        const pollsWithVoteCounts = polls.map((poll: any) => ({
            ...poll,
            options: poll.options.map((option: any) => ({
                ...option,
                voteCount: option.votes.length,
                votes: undefined // Remove votes array from response
            }))
        }));

        res.status(200).json(pollsWithVoteCounts);
    } catch (error) {
        console.error('Error retrieving polls:', error);
        res.status(500).json({ error: 'Error retrieving polls' });
    }
};