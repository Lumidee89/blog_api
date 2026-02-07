import { Response } from 'express';
import { Post } from '../models/Post';
import { AuthRequest, PostFilterOptions } from '../types';

export const createPost = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { title, content, tags, status = 'draft' } = req.body;

    const post = await Post.create({
      title,
      content,
      tags: tags || [],
      status,
      author: req.user?.userId,
    });

    res.status(201).json({
      success: true,
      data: post,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error',
    });
  }
};

export const getPosts = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const {
      page = 1,
      limit = 10,
      search,
      tag,
      author,
      status,
    } = req.query as PostFilterOptions;

    const query: any = {};

    if (req.user) {
      if (status) {
        query.status = status;
        query.author = req.user.userId;
      } else {
        query.$or = [
          { status: 'published' },
          { status: 'draft', author: req.user.userId },
        ];
      }
    } else {
      query.status = 'published';
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
      ];
    }

    if (tag) {
      query.tags = tag;
    }

    if (author) {
      query.author = author;
    }

    const pageNum = parseInt(page.toString());
    const limitNum = parseInt(limit.toString());
    const skip = (pageNum - 1) * limitNum;

    const posts = await Post.find(query)
      .populate('author', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum);

    const total = await Post.countDocuments(query);
    const totalPages = Math.ceil(total / limitNum);

    res.json({
      success: true,
      count: posts.length,
      total,
      totalPages,
      currentPage: pageNum,
      data: posts,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error',
    });
  }
};

export const getPostBySlug = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { slug } = req.params;

    const query: any = {
      slug,
      deletedAt: null,
    };

    if (!req.user) {
      query.status = 'published';
    } else {
      query.$or = [
        { status: 'published' },
        { status: 'draft', author: req.user.userId },
      ];
    }

    const post = await Post.findOne(query).populate('author', 'name email');

    if (!post) {
      res.status(404).json({
        success: false,
        message: 'Post not found',
      });
      return;
    }

    res.json({
      success: true,
      data: post,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error',
    });
  }
};

export const updatePost = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { title, content, tags, status } = req.body;

    const post = await Post.findOne({
      _id: id,
      author: req.user?.userId,
      deletedAt: null,
    });

    if (!post) {
      res.status(404).json({
        success: false,
        message: 'Post not found or you are not authorized to update it',
      });
      return;
    }

    if (title !== undefined) post.title = title;
    if (content !== undefined) post.content = content;
    if (tags !== undefined) post.tags = tags;
    if (status !== undefined) post.status = status;

    await post.save();

    res.json({
      success: true,
      data: post,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error',
    });
  }
};

export const deletePost = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const post = await Post.findOne({
      _id: id,
      author: req.user?.userId,
      deletedAt: null,
    });

    if (!post) {
      res.status(404).json({
        success: false,
        message: 'Post not found or you are not authorized to delete it',
      });
      return;
    }

    post.deletedAt = new Date();
    await post.save();

    res.json({
      success: true,
      message: 'Post deleted successfully',
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error',
    });
  }
};