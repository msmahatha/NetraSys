import { Request, Response, NextFunction } from 'express';
import Newsletter from '../models/Newsletter';
import { AppError } from '../middleware/errorHandler';

export const subscribe = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email } = req.body;

    if (!email) {
      throw new AppError('Please provide an email address', 400);
    }

    // Check if already subscribed
    const existing = await Newsletter.findOne({ email });

    if (existing) {
      if (existing.subscribed) {
        throw new AppError('Email already subscribed', 400);
      } else {
        // Resubscribe
        existing.subscribed = true;
        await existing.save();

        return res.status(200).json({
          success: true,
          message: 'Successfully resubscribed to newsletter',
        });
      }
    }

    // Create new subscription
    await Newsletter.create({ email });

    res.status(201).json({
      success: true,
      message: 'Successfully subscribed to newsletter',
    });
  } catch (error) {
    next(error);
  }
};

export const unsubscribe = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email } = req.body;

    if (!email) {
      throw new AppError('Please provide an email address', 400);
    }

    const subscription = await Newsletter.findOne({ email });

    if (!subscription) {
      throw new AppError('Email not found', 404);
    }

    subscription.subscribed = false;
    await subscription.save();

    res.status(200).json({
      success: true,
      message: 'Successfully unsubscribed from newsletter',
    });
  } catch (error) {
    next(error);
  }
};

export const getSubscribers = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { subscribed = true, page = 1, limit = 10 } = req.query;

    const subscribers = await Newsletter.find({ subscribed })
      .sort({ createdAt: -1 })
      .limit(Number(limit))
      .skip((Number(page) - 1) * Number(limit));

    const total = await Newsletter.countDocuments({ subscribed });

    res.status(200).json({
      success: true,
      data: subscribers,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (error) {
    next(error);
  }
};
