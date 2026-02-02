import mongoose, { Schema, Document } from 'mongoose';
import { AttackType } from '../types';

export interface IAttack extends Document {
  userId: mongoose.Types.ObjectId;
  domainId: mongoose.Types.ObjectId;
  type: AttackType;
  sourceIp: string;
  targetUrl: string;
  requestCount: number;
  isBlocked: boolean;
  location?: string;
  userAgent?: string;
  timestamp: Date;
}

const attackSchema = new Schema<IAttack>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    domainId: {
      type: Schema.Types.ObjectId,
      ref: 'Domain',
      required: true
    },
    type: {
      type: String,
      enum: Object.values(AttackType),
      required: true
    },
    sourceIp: {
      type: String,
      required: true,
      trim: true
    },
    targetUrl: {
      type: String,
      required: true
    },
    requestCount: {
      type: Number,
      default: 1
    },
    isBlocked: {
      type: Boolean,
      default: false
    },
    location: {
      type: String,
      trim: true
    },
    userAgent: {
      type: String,
      trim: true
    },
    timestamp: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: false
  }
);

attackSchema.index({ userId: 1, timestamp: -1 });
attackSchema.index({ domainId: 1, timestamp: -1 });
attackSchema.index({ sourceIp: 1 });

export default mongoose.model<IAttack>('Attack', attackSchema);
