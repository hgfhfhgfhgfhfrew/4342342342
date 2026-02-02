import mongoose, { Schema, Document } from 'mongoose';
import { ProtectionMethod } from '../types';

export interface ISettings extends Document {
  userId: mongoose.Types.ObjectId;
  requestThreshold: number;
  timeWindowSeconds: number;
  protectionMethods: ProtectionMethod[];
  emailNotifications: boolean;
  notificationEmail?: string;
  autoBlock: boolean;
  geoBlockCountries: string[];
  whitelistedIps: string[];
  blacklistedIps: string[];
  createdAt: Date;
  updatedAt: Date;
}

const settingsSchema = new Schema<ISettings>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true
    },
    requestThreshold: {
      type: Number,
      default: 100
    },
    timeWindowSeconds: {
      type: Number,
      default: 60
    },
    protectionMethods: {
      type: [String],
      enum: Object.values(ProtectionMethod),
      default: [ProtectionMethod.RATE_LIMITING, ProtectionMethod.BLACKLIST]
    },
    emailNotifications: {
      type: Boolean,
      default: false
    },
    notificationEmail: {
      type: String,
      trim: true
    },
    autoBlock: {
      type: Boolean,
      default: true
    },
    geoBlockCountries: {
      type: [String],
      default: []
    },
    whitelistedIps: {
      type: [String],
      default: []
    },
    blacklistedIps: {
      type: [String],
      default: []
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model<ISettings>('Settings', settingsSchema);
