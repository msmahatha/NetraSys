import { Request, Response } from 'express';
import Analytics from '../models/Analytics';

// @desc    Track analytics event
// @route   POST /api/v1/analytics
// @access  Public
export const trackEvent = async (req: Request, res: Response) => {
  try {
    const {
      type,
      path,
      eventName,
      eventCategory,
      eventValue,
      sessionId,
      metadata,
    } = req.body;

    const userAgent = req.headers['user-agent'] || 'unknown';
    const ipAddress = req.ip || req.socket.remoteAddress || 'unknown';
    const referrer = req.headers.referer;

    const analytics = await Analytics.create({
      type,
      path,
      eventName,
      eventCategory,
      eventValue,
      sessionId,
      userAgent,
      ipAddress,
      referrer,
      metadata,
    });

    res.status(201).json({
      success: true,
      data: analytics,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to track event',
    });
  }
};

// @desc    Get analytics summary
// @route   GET /api/v1/analytics/summary
// @access  Private/Admin
export const getAnalyticsSummary = async (req: Request, res: Response) => {
  try {
    const { startDate, endDate, type } = req.query;

    const query: any = {};

    if (startDate && endDate) {
      query.createdAt = {
        $gte: new Date(startDate as string),
        $lte: new Date(endDate as string),
      };
    }

    if (type) {
      query.type = type;
    }

    const [totalEvents, pageviews, events, conversions, topPages] = await Promise.all([
      Analytics.countDocuments(query),
      Analytics.countDocuments({ ...query, type: 'pageview' }),
      Analytics.countDocuments({ ...query, type: 'event' }),
      Analytics.countDocuments({ ...query, type: 'conversion' }),
      Analytics.aggregate([
        { $match: { ...query, type: 'pageview' } },
        { $group: { _id: '$path', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 10 },
      ]),
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalEvents,
        pageviews,
        events,
        conversions,
        topPages,
      },
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to get analytics summary',
    });
  }
};
