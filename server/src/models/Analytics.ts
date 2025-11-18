import mongoose, { Document, Schema } from 'mongoose';

export interface IAnalytics extends Document {
  type: 'pageview' | 'event' | 'conversion';
  path?: string;
  eventName?: string;
  eventCategory?: string;
  eventValue?: number;
  userId?: string;
  sessionId: string;
  userAgent: string;
  ipAddress: string;
  referrer?: string;
  metadata?: Record<string, any>;
  createdAt: Date;
}

const AnalyticsSchema: Schema = new Schema(
  {
    type: {
      type: String,
      enum: ['pageview', 'event', 'conversion'],
      required: true,
    },
    path: {
      type: String,
    },
    eventName: {
      type: String,
    },
    eventCategory: {
      type: String,
    },
    eventValue: {
      type: Number,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
    sessionId: {
      type: String,
      required: true,
      index: true,
    },
    userAgent: {
      type: String,
      required: true,
    },
    ipAddress: {
      type: String,
      required: true,
    },
    referrer: {
      type: String,
    },
    metadata: {
      type: Schema.Types.Mixed,
    },
  },
  {
    timestamps: true,
  }
);

// Index for analytics queries
AnalyticsSchema.index({ type: 1, createdAt: -1 });
AnalyticsSchema.index({ sessionId: 1, createdAt: -1 });

export default mongoose.model<IAnalytics>('Analytics', AnalyticsSchema);
