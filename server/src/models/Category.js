import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
      maxlingth: 30,
    },
  },
  { timestamps: true }
);

categorySchema.index(
  {
    user: 1,
    name: 1,
  },
  {
    unique: true,
    collation: {
      locale: 'en',
      strength: 2,
    },
  }
);

export const Category = mongoose.model('Category', categorySchema);
