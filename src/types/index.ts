import { Request } from 'express';
import { Types } from 'mongoose';

export interface IUser {
  _id: Types.ObjectId;
  name: string;
  email: string;
  password: string;
  createdAt: Date;
}

export interface IPost {
  _id: Types.ObjectId;
  title: string;
  slug: string;
  content: string;
  author: Types.ObjectId;
  status: 'draft' | 'published';
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date;
}

export interface AuthRequest extends Request {
  user?: {
    userId: string;
    email: string;
  };
}

export interface PaginationOptions {
  page: number;
  limit: number;
}

export interface PostFilterOptions {
  search?: string;
  tag?: string;
  author?: string;
  status?: 'draft' | 'published';
  page?: number;
  limit?: number;
}