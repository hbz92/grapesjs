const express = require('express');
const router = express.Router();
const { param, body } = require('express-validator');
const exportController = require('../controllers/export.controller');
const { protect, checkProjectOwnership } = require('../middleware/auth.middleware');
const { handleValidationErrors, validators } = require('../middleware/validation.middleware');

// All export routes require authentication
router.use(protect);

// @route   POST /api/export/:projectId/html
// @desc    Export project as HTML/CSS files
// @access  Private
router.post(
  '/:projectId/html',
  [
    param('projectId').custom(validators.isValidMongoId),
    body('options').optional().isObject(),
    body('options.minify').optional().isBoolean(),
    body('options.inline').optional().isBoolean(),
    body('options.responsive').optional().isBoolean(),
    handleValidationErrors
  ],
  checkProjectOwnership,
  exportController.exportHTML
);

// @route   POST /api/export/:projectId/zip
// @desc    Export project as ZIP archive
// @access  Private
router.post(
  '/:projectId/zip',
  [
    param('projectId').custom(validators.isValidMongoId),
    body('options').optional().isObject(),
    body('options.includeAssets').optional().isBoolean(),
    body('options.structure').optional().isIn(['flat', 'organized']),
    handleValidationErrors
  ],
  checkProjectOwnership,
  exportController.exportZIP
);

// @route   POST /api/export/:projectId/json
// @desc    Export project data as JSON
// @access  Private
router.post(
  '/:projectId/json',
  [
    param('projectId').custom(validators.isValidMongoId),
    body('includeSettings').optional().isBoolean(),
    body('includeVersions').optional().isBoolean(),
    handleValidationErrors
  ],
  checkProjectOwnership,
  exportController.exportJSON
);

// @route   POST /api/export/:projectId/preview
// @desc    Generate preview link
// @access  Private
router.post(
  '/:projectId/preview',
  [
    param('projectId').custom(validators.isValidMongoId),
    body('expiresIn').optional().isInt({ min: 1, max: 168 }), // hours
    handleValidationErrors
  ],
  checkProjectOwnership,
  exportController.generatePreview
);

// @route   GET /api/export/preview/:token
// @desc    Access preview by token
// @access  Public
router.get(
  '/preview/:token',
  exportController.getPreview
);

// @route   POST /api/export/import
// @desc    Import project from JSON
// @access  Private
router.post(
  '/import',
  [
    body('data').isObject().withMessage('Project data is required'),
    body('name').optional().trim().notEmpty(),
    handleValidationErrors
  ],
  exportController.importProject
);

// @route   POST /api/export/:projectId/wordpress
// @desc    Export as WordPress theme (future feature)
// @access  Private
router.post(
  '/:projectId/wordpress',
  [
    param('projectId').custom(validators.isValidMongoId),
    handleValidationErrors
  ],
  checkProjectOwnership,
  exportController.exportWordPress
);

// @route   POST /api/export/:projectId/react
// @desc    Export as React components (future feature)
// @access  Private
router.post(
  '/:projectId/react',
  [
    param('projectId').custom(validators.isValidMongoId),
    body('typescript').optional().isBoolean(),
    body('styling').optional().isIn(['css', 'styled-components', 'tailwind']),
    handleValidationErrors
  ],
  checkProjectOwnership,
  exportController.exportReact
);

// @route   POST /api/export/:projectId/vue
// @desc    Export as Vue components (future feature)
// @access  Private
router.post(
  '/:projectId/vue',
  [
    param('projectId').custom(validators.isValidMongoId),
    body('version').optional().isIn(['2', '3']),
    body('typescript').optional().isBoolean(),
    handleValidationErrors
  ],
  checkProjectOwnership,
  exportController.exportVue
);

module.exports = router;