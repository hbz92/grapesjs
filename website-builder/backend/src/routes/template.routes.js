const express = require('express');
const router = express.Router();
const { param, query, body } = require('express-validator');
const templateController = require('../controllers/template.controller');
const { protect, authorize, optionalAuth } = require('../middleware/auth.middleware');
const { handleValidationErrors, validators } = require('../middleware/validation.middleware');

// @route   GET /api/templates
// @desc    Get all templates
// @access  Public
router.get(
  '/',
  optionalAuth,
  [
    query('category').optional().isIn(['vitrine', 'blog', 'saas', 'ecommerce', 'landing', 'portfolio', 'other']),
    query('search').optional().trim(),
    query('tags').optional(),
    query('isPremium').optional().isBoolean(),
    query('sort').optional().isIn(['popular', 'newest', 'rating', 'name']),
    query('page').optional().isInt({ min: 1 }),
    query('limit').optional().isInt({ min: 1, max: 50 }),
    handleValidationErrors
  ],
  templateController.getTemplates
);

// @route   GET /api/templates/categories
// @desc    Get template categories with counts
// @access  Public
router.get('/categories', templateController.getCategories);

// @route   GET /api/templates/:id
// @desc    Get single template
// @access  Public
router.get(
  '/:id',
  optionalAuth,
  [
    param('id').custom(validators.isValidMongoId),
    handleValidationErrors
  ],
  templateController.getTemplate
);

// @route   POST /api/templates/:id/use
// @desc    Use template (increment usage counter)
// @access  Private
router.post(
  '/:id/use',
  protect,
  [
    param('id').custom(validators.isValidMongoId),
    handleValidationErrors
  ],
  templateController.useTemplate
);

// @route   POST /api/templates/:id/rate
// @desc    Rate a template
// @access  Private
router.post(
  '/:id/rate',
  protect,
  [
    param('id').custom(validators.isValidMongoId),
    body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
    handleValidationErrors
  ],
  templateController.rateTemplate
);

// Admin routes
// @route   POST /api/templates
// @desc    Create new template
// @access  Private (Admin only)
router.post(
  '/',
  protect,
  authorize('admin'),
  [
    body('name').trim().notEmpty().withMessage('Template name is required'),
    body('displayName').trim().notEmpty().withMessage('Display name is required'),
    body('description').trim().notEmpty().withMessage('Description is required'),
    body('category').isIn(['vitrine', 'blog', 'saas', 'ecommerce', 'landing', 'portfolio', 'other']),
    body('thumbnail').trim().notEmpty().withMessage('Thumbnail is required'),
    body('data').isObject().withMessage('Template data must be an object'),
    handleValidationErrors
  ],
  templateController.createTemplate
);

// @route   PUT /api/templates/:id
// @desc    Update template
// @access  Private (Admin only)
router.put(
  '/:id',
  protect,
  authorize('admin'),
  [
    param('id').custom(validators.isValidMongoId),
    body('name').optional().trim().notEmpty(),
    body('displayName').optional().trim().notEmpty(),
    body('description').optional().trim().notEmpty(),
    body('category').optional().isIn(['vitrine', 'blog', 'saas', 'ecommerce', 'landing', 'portfolio', 'other']),
    body('data').optional().isObject(),
    handleValidationErrors
  ],
  templateController.updateTemplate
);

// @route   DELETE /api/templates/:id
// @desc    Delete template
// @access  Private (Admin only)
router.delete(
  '/:id',
  protect,
  authorize('admin'),
  [
    param('id').custom(validators.isValidMongoId),
    handleValidationErrors
  ],
  templateController.deleteTemplate
);

// @route   POST /api/templates/seed
// @desc    Seed default templates
// @access  Private (Admin only)
router.post(
  '/seed',
  protect,
  authorize('admin'),
  templateController.seedTemplates
);

module.exports = router;