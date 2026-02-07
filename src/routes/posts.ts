import express from 'express';
import { createPost, getPosts, getPostBySlug, updatePost, deletePost } from '../controllers/postController';
import { createPostValidation, updatePostValidation, queryValidation } from '../middleware/validation';
import { protect } from '../middleware/auth';
import { validate } from '../middleware/validation';

const router = express.Router();

router.get('/', validate(queryValidation), getPosts);
router.get('/:slug', getPostBySlug);
router.post('/', protect, validate(createPostValidation), createPost);
router.put('/:id', protect, validate(updatePostValidation), updatePost);
router.delete('/:id', protect, deletePost);

export default router;