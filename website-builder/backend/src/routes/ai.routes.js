const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const aiController = require('../controllers/ai.controller');
const { protect } = require('../middleware/auth.middleware');
const { handleValidationErrors } = require('../middleware/validation.middleware');

// All AI routes require authentication
router.use(protect);

// @route   POST /api/ai/generate-site
// @desc    Generate a complete website from prompt
// @access  Private
router.post(
  '/generate-site',
  [
    body('prompt').trim().notEmpty().withMessage('Prompt is required')
      .isLength({ min: 10, max: 1000 }).withMessage('Prompt must be between 10 and 1000 characters'),
    body('type').optional().isIn(['vitrine', 'blog', 'saas', 'ecommerce', 'landing']),
    body('language').optional().isIn(['fr', 'en']),
    body('style').optional().isObject(),
    handleValidationErrors
  ],
  aiController.generateSite
);

// @route   POST /api/ai/generate-section
// @desc    Generate a specific section
// @access  Private
router.post(
  '/generate-section',
  [
    body('prompt').trim().notEmpty().withMessage('Prompt is required'),
    body('sectionType').isIn(['hero', 'features', 'pricing', 'testimonials', 'faq', 'cta', 'footer', 'about', 'services', 'contact']),
    body('style').optional().isObject(),
    body('context').optional().isObject(),
    handleValidationErrors
  ],
  aiController.generateSection
);

// @route   POST /api/ai/rewrite-text
// @desc    Rewrite or improve text content
// @access  Private
router.post(
  '/rewrite-text',
  [
    body('text').trim().notEmpty().withMessage('Text is required')
      .isLength({ max: 5000 }).withMessage('Text cannot exceed 5000 characters'),
    body('action').isIn(['improve', 'shorten', 'expand', 'simplify', 'professional', 'casual', 'translate']),
    body('targetLanguage').optional().isIn(['fr', 'en', 'es', 'de', 'it']),
    body('tone').optional().isIn(['formal', 'casual', 'friendly', 'professional', 'creative']),
    handleValidationErrors
  ],
  aiController.rewriteText
);

// @route   POST /api/ai/generate-content
// @desc    Generate content (text, headlines, descriptions)
// @access  Private
router.post(
  '/generate-content',
  [
    body('type').isIn(['headline', 'paragraph', 'button', 'meta-description', 'product-description', 'blog-post']),
    body('topic').trim().notEmpty().withMessage('Topic is required'),
    body('keywords').optional().isArray(),
    body('length').optional().isIn(['short', 'medium', 'long']),
    body('tone').optional().isIn(['formal', 'casual', 'friendly', 'professional', 'creative']),
    handleValidationErrors
  ],
  aiController.generateContent
);

// @route   POST /api/ai/suggest-improvements
// @desc    Analyze page and suggest improvements
// @access  Private
router.post(
  '/suggest-improvements',
  [
    body('pageData').isObject().withMessage('Page data is required'),
    body('focusAreas').optional().isArray(),
    handleValidationErrors
  ],
  aiController.suggestImprovements
);

// @route   POST /api/ai/generate-variations
// @desc    Generate design variations
// @access  Private
router.post(
  '/generate-variations',
  [
    body('element').isObject().withMessage('Element data is required'),
    body('variationType').isIn(['color', 'layout', 'typography', 'spacing', 'all']),
    body('count').optional().isInt({ min: 1, max: 5 }),
    handleValidationErrors
  ],
  aiController.generateVariations
);

// @route   POST /api/ai/generate-images
// @desc    Generate AI images or suggest stock images
// @access  Private
router.post(
  '/generate-images',
  [
    body('prompt').trim().notEmpty().withMessage('Image prompt is required'),
    body('style').optional().isIn(['realistic', 'illustration', 'abstract', 'minimal', 'photo']),
    body('dimensions').optional().isObject(),
    body('count').optional().isInt({ min: 1, max: 4 }),
    handleValidationErrors
  ],
  aiController.generateImages
);

// @route   POST /api/ai/optimize-seo
// @desc    Generate SEO optimized content
// @access  Private
router.post(
  '/optimize-seo',
  [
    body('pageContent').isObject().withMessage('Page content is required'),
    body('targetKeywords').optional().isArray(),
    body('competitors').optional().isArray(),
    handleValidationErrors
  ],
  aiController.optimizeSEO
);

// @route   POST /api/ai/chat
// @desc    AI assistant chat for help and guidance
// @access  Private
router.post(
  '/chat',
  [
    body('message').trim().notEmpty().withMessage('Message is required'),
    body('context').optional().isObject(),
    body('history').optional().isArray(),
    handleValidationErrors
  ],
  aiController.chat
);

// @route   GET /api/ai/templates/suggestions
// @desc    Get AI-powered template suggestions based on user preferences
// @access  Private
router.get('/templates/suggestions', aiController.getTemplateSuggestions);

module.exports = router;