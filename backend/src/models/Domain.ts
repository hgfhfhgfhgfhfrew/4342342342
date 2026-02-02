import mongoose, { Schema, Document } from 'mongoose';

export interface IDomain extends Document {
  userId: mongoose.Types.ObjectId;
  domain: string;
  ipAddress: string;
  isProtected: boolean;
  lastActivity: Date;
  createdAt: Date;
  updatedAt: Date;
}

const domainSchema = new Schema<IDomain>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    domain: {
      type: String,
      required: true,
      trim: true
    },
    ipAddress: {
      type: String,
      required: true,
      trim: true
    },
    isProtected: {
      type: Boolean,
      default: true
    },
    lastActivity: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

domainSchema.index({ userId: 1, domain: 1 });

export default mongoose.model<IDomain>('Domain', domainSchema);
