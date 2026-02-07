import mongoose from 'mongoose';
import { IPost } from '../types';
import { slugify } from '../utils/slugify';

const postSchema = new mongoose.Schema<IPost>(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [200, 'Title cannot be more than 200 characters'],
    },
    slug: {
      type: String,
      unique: true,
      trim: true,
    },
    content: {
      type: String,
      required: [true, 'Content is required'],
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    status: {
      type: String,
      enum: ['draft', 'published'],
      default: 'draft',
    },
    tags: [{
      type: String,
      trim: true,
    }],
    deletedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Save middleware
postSchema.pre('save', async function() {
  if (this.isModified('title')) {
    let slug = slugify(this.title);
    let count = 0;
    
    while (true) {
      const slugToCheck = count === 0 ? slug : `${slug}-${count}`;
      const existing = await mongoose.models.Post.findOne({
        slug: slugToCheck,
        _id: { $ne: this._id },
        deletedAt: null,
      });
      
      if (!existing) {
        this.slug = slugToCheck;
        break;
      }
      count++;
    }
  }
});

// Query middleware - TypeScript safe version
postSchema.pre('find', function() {
  const query = this.getQuery();
  if (query.deletedAt === undefined) {
    this.where({ deletedAt: null });
  }
});

postSchema.pre('findOne', function() {
  const query = this.getQuery();
  if (query.deletedAt === undefined) {
    this.where({ deletedAt: null });
  }
});

export const Post = mongoose.model<IPost>('Post', postSchema);