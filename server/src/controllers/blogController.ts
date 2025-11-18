import { Request, Response } from 'express';
import BlogPost from '../models/BlogPost';

// @desc    Get all blog posts
// @route   GET /api/v1/blog
// @access  Public
export const getBlogPosts = async (req: Request, res: Response) => {
  try {
    const {
      page = 1,
      limit = 10,
      category,
      tag,
      search,
      published = 'true',
    } = req.query;

    const query: any = {};

    if (published === 'true') {
      query.published = true;
    }

    if (category) {
      query.category = category;
    }

    if (tag) {
      query.tags = tag;
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { excerpt: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
      ];
    }

    const posts = await BlogPost.find(query)
      .populate('author', 'name email avatar')
      .sort({ publishedAt: -1 })
      .limit(Number(limit))
      .skip((Number(page) - 1) * Number(limit));

    const total = await BlogPost.countDocuments(query);

    res.status(200).json({
      success: true,
      data: posts,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to get blog posts',
    });
  }
};

// @desc    Get single blog post
// @route   GET /api/v1/blog/:slug
// @access  Public
export const getBlogPost = async (req: Request, res: Response) => {
  try {
    const post = await BlogPost.findOne({ slug: req.params.slug })
      .populate('author', 'name email avatar company');

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Blog post not found',
      });
    }

    // Increment views
    post.views += 1;
    await post.save();

    res.status(200).json({
      success: true,
      data: post,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to get blog post',
    });
  }
};

// @desc    Create blog post
// @route   POST /api/v1/blog
// @access  Private/Admin
export const createBlogPost = async (req: any, res: Response) => {
  try {
    const postData = {
      ...req.body,
      author: req.user.id,
    };

    const post = await BlogPost.create(postData);

    res.status(201).json({
      success: true,
      message: 'Blog post created successfully',
      data: post,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to create blog post',
    });
  }
};

// @desc    Update blog post
// @route   PUT /api/v1/blog/:id
// @access  Private/Admin
export const updateBlogPost = async (req: Request, res: Response) => {
  try {
    const post = await BlogPost.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Blog post not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Blog post updated successfully',
      data: post,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to update blog post',
    });
  }
};

// @desc    Delete blog post
// @route   DELETE /api/v1/blog/:id
// @access  Private/Admin
export const deleteBlogPost = async (req: Request, res: Response) => {
  try {
    const post = await BlogPost.findByIdAndDelete(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Blog post not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Blog post deleted successfully',
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to delete blog post',
    });
  }
};

// @desc    Like blog post
// @route   POST /api/v1/blog/:id/like
// @access  Public
export const likeBlogPost = async (req: Request, res: Response) => {
  try {
    const post = await BlogPost.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Blog post not found',
      });
    }

    post.likes += 1;
    await post.save();

    res.status(200).json({
      success: true,
      message: 'Post liked',
      data: { likes: post.likes },
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to like post',
    });
  }
};
