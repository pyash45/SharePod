import mongoose, { Schema } from "mongoose";

const fileSchema = new Schema({
  path: {
    type: String,
    required: true,
  },
  publicId: {
    type: String,
    required: true,
  },
  // FIX: added to support correct Cloudinary deletion for videos/raw files
  resourceType: {
    type: String,
    enum: ['image', 'video', 'raw'],
    default: 'raw',
  },
  name: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    required: true,
  },
  size: {
    type: Number,
    required: true,
  },
  downloadedContent: {
    type: Number,
    required: true,
    default: 0,
  },

  isPasswordProtected: {
    type: Boolean,
    default: false,
  },
  password: {
    type: String,
    default: null,
  },

  hasExpiry: {
    type: Boolean,
    default: false,
  },
  expiresAt: {
    type: Date,
    default: null,
  },

  // FIX: added 'inactive' to match what updateFileStatus allows
  status: {
    type: String,
    enum: ['active', 'inactive', 'expired'],
    default: 'active',
  },
  shortUrl: {
    type: String,
    default: null,
  },
  // createdBy stays as ObjectId ref here since this is for authenticated users
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

}, { timestamps: true });

export const File = mongoose.model("File", fileSchema);