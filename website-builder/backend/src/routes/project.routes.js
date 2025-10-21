const express = require('express');
const router = express.Router();
const { body, param, query } = require('express-validator');
const projectController = require('../controllers/project.controller');
const { protect, checkProjectOwnership } = require('../middleware/auth.middleware');
const { handleValidationErrors, validators } = require('../middleware/validation.middleware');

// All routes require authentication
router.use(protect);

// @route   GET /api/projects
// @desc    Get all projects for logged in user
// @access  Private
router.get(
  '/',
  [
    query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
    query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
    query('status').optional().isIn(['draft', 'published', 'archived']).withMessage('Invalid status'),
    query('type').optional().isIn(['vitrine', 'blog', 'saas', 'ecommerce', 'custom']).withMessage('Invalid type'),
    query('search').optional().trim(),
    handleValidationErrors
  ],
  projectController.getProjects
);

// @route   GET /api/projects/:id
// @desc    Get single project
// @access  Private
router.get(
  '/:id',
  [
    param('id').custom(validators.isValidMongoId),
    handleValidationErrors
  ],
  checkProjectOwnership,
  projectController.getProject
);

// @route   POST /api/projects
// @desc    Create new project
// @access  Private
router.post(
  '/',
  [
    body('name').trim().notEmpty().withMessage('Project name is required')
      .isLength({ max: 100 }).withMessage('Project name cannot exceed 100 characters'),
    body('description').optional().trim()
      .isLength({ max: 500 }).withMessage('Description cannot exceed 500 characters'),
    body('type').optional().isIn(['vitrine', 'blog', 'saas', 'ecommerce', 'custom']),
    body('template').optional().custom(validators.isValidMongoId),
    handleValidationErrors
  ],
  projectController.createProject
);

// @route   PUT /api/projects/:id
// @desc    Update project
// @access  Private
router.put(
  '/:id',
  [
    param('id').custom(validators.isValidMongoId),
    body('name').optional().trim().notEmpty()
      .isLength({ max: 100 }).withMessage('Project name cannot exceed 100 characters'),
    body('description').optional().trim()
      .isLength({ max: 500 }).withMessage('Description cannot exceed 500 characters'),
    body('data').optional().isObject(),
    body('settings').optional().isObject(),
    handleValidationErrors
  ],
  checkProjectOwnership,
  projectController.updateProject
);

// @route   DELETE /api/projects/:id
// @desc    Delete project (soft delete)
// @access  Private
router.delete(
  '/:id',
  [
    param('id').custom(validators.isValidMongoId),
    handleValidationErrors
  ],
  checkProjectOwnership,
  projectController.deleteProject
);

// @route   POST /api/projects/:id/duplicate
// @desc    Duplicate a project
// @access  Private
router.post(
  '/:id/duplicate',
  [
    param('id').custom(validators.isValidMongoId),
    body('name').optional().trim().notEmpty(),
    handleValidationErrors
  ],
  checkProjectOwnership,
  projectController.duplicateProject
);

// @route   POST /api/projects/:id/publish
// @desc    Publish project
// @access  Private
router.post(
  '/:id/publish',
  [
    param('id').custom(validators.isValidMongoId),
    handleValidationErrors
  ],
  checkProjectOwnership,
  projectController.publishProject
);

// @route   POST /api/projects/:id/unpublish
// @desc    Unpublish project
// @access  Private
router.post(
  '/:id/unpublish',
  [
    param('id').custom(validators.isValidMongoId),
    handleValidationErrors
  ],
  checkProjectOwnership,
  projectController.unpublishProject
);

// @route   POST /api/projects/:id/save
// @desc    Save project data (auto-save)
// @access  Private
router.post(
  '/:id/save',
  [
    param('id').custom(validators.isValidMongoId),
    body('data').isObject().withMessage('Data must be an object'),
    handleValidationErrors
  ],
  checkProjectOwnership,
  projectController.saveProject
);

// @route   POST /api/projects/:id/version
// @desc    Create a new version
// @access  Private
router.post(
  '/:id/version',
  [
    param('id').custom(validators.isValidMongoId),
    body('message').optional().trim(),
    handleValidationErrors
  ],
  checkProjectOwnership,
  projectController.createVersion
);

// @route   POST /api/projects/:id/restore/:versionId
// @desc    Restore a specific version
// @access  Private
router.post(
  '/:id/restore/:versionId',
  [
    param('id').custom(validators.isValidMongoId),
    param('versionId').custom(validators.isValidMongoId),
    handleValidationErrors
  ],
  checkProjectOwnership,
  projectController.restoreVersion
);

// @route   GET /api/projects/:id/collaborators
// @desc    Get project collaborators
// @access  Private
router.get(
  '/:id/collaborators',
  [
    param('id').custom(validators.isValidMongoId),
    handleValidationErrors
  ],
  checkProjectOwnership,
  projectController.getCollaborators
);

// @route   POST /api/projects/:id/collaborators
// @desc    Add collaborator
// @access  Private (Owner only)
router.post(
  '/:id/collaborators',
  [
    param('id').custom(validators.isValidMongoId),
    body('email').trim().isEmail().withMessage('Valid email is required'),
    body('role').isIn(['viewer', 'editor', 'admin']).withMessage('Invalid role'),
    handleValidationErrors
  ],
  checkProjectOwnership,
  projectController.addCollaborator
);

// @route   DELETE /api/projects/:id/collaborators/:userId
// @desc    Remove collaborator
// @access  Private (Owner only)
router.delete(
  '/:id/collaborators/:userId',
  [
    param('id').custom(validators.isValidMongoId),
    param('userId').custom(validators.isValidMongoId),
    handleValidationErrors
  ],
  checkProjectOwnership,
  projectController.removeCollaborator
);

module.exports = router;