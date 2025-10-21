const Project = require('../models/Project.model');
const User = require('../models/User.model');

// @desc    Get all projects for logged in user
// @route   GET /api/projects
// @access  Private
exports.getProjects = async (req, res) => {
  try {
    const { page = 1, limit = 10, status, type, search } = req.query;
    
    // Build query
    const query = {
      $or: [
        { owner: req.user._id },
        { 'collaborators.user': req.user._id }
      ],
      isDeleted: false
    };

    if (status) query.status = status;
    if (type) query.type = type;
    if (search) {
      query.$and = [
        { $or: [{ owner: req.user._id }, { 'collaborators.user': req.user._id }] },
        { $or: [
          { name: { $regex: search, $options: 'i' } },
          { description: { $regex: search, $options: 'i' } }
        ]}
      ];
    }

    const projects = await Project.find(query)
      .sort({ updatedAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .select('-data -versions')
      .populate('owner', 'name email')
      .populate('template', 'name displayName thumbnail');

    const count = await Project.countDocuments(query);

    res.status(200).json({
      success: true,
      data: projects,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(count / limit),
        totalItems: count,
        itemsPerPage: parseInt(limit)
      }
    });
  } catch (error) {
    console.error('Get projects error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching projects'
    });
  }
};

// @desc    Get single project
// @route   GET /api/projects/:id
// @access  Private
exports.getProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate('owner', 'name email')
      .populate('collaborators.user', 'name email')
      .populate('template', 'name displayName');

    res.status(200).json({
      success: true,
      data: project
    });
  } catch (error) {
    console.error('Get project error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching project'
    });
  }
};

// @desc    Create new project
// @route   POST /api/projects
// @access  Private
exports.createProject = async (req, res) => {
  try {
    const { name, description, type, template } = req.body;

    // Check project limit for user
    const userProjects = await Project.countDocuments({ 
      owner: req.user._id, 
      isDeleted: false 
    });
    
    if (userProjects >= req.user.subscription.projectsLimit) {
      return res.status(403).json({
        success: false,
        message: `Vous avez atteint la limite de ${req.user.subscription.projectsLimit} projets pour votre plan`
      });
    }

    // Create project
    const projectData = {
      name,
      description,
      type: type || 'custom',
      owner: req.user._id,
      data: {
        assets: [],
        styles: [],
        pages: [{
          id: 'page-1',
          name: 'Home',
          frames: [{
            component: {
              type: 'wrapper',
              components: []
            },
            id: 'frame-1'
          }]
        }]
      },
      settings: {
        general: {
          title: name,
          language: 'fr'
        },
        seo: {
          metaTitle: name,
          metaDescription: description || ''
        }
      }
    };

    // If template is provided, load template data
    if (template) {
      const Template = require('../models/Template.model');
      const templateData = await Template.findById(template);
      
      if (templateData) {
        projectData.template = template;
        projectData.data = templateData.data;
        projectData.type = templateData.category;
        
        // Increment template usage
        await templateData.incrementUsage();
      }
    }

    const project = await Project.create(projectData);

    // Add project to user's projects
    await User.findByIdAndUpdate(
      req.user._id,
      { $push: { projects: project._id } }
    );

    res.status(201).json({
      success: true,
      data: project
    });
  } catch (error) {
    console.error('Create project error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating project'
    });
  }
};

// @desc    Update project
// @route   PUT /api/projects/:id
// @access  Private
exports.updateProject = async (req, res) => {
  try {
    const { name, description, data, settings } = req.body;

    const updateData = {};
    if (name) updateData.name = name;
    if (description !== undefined) updateData.description = description;
    if (data) updateData.data = data;
    if (settings) updateData.settings = settings;
    
    updateData['stats.lastModified'] = new Date();

    const project = await Project.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      data: project
    });
  } catch (error) {
    console.error('Update project error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating project'
    });
  }
};

// @desc    Delete project (soft delete)
// @route   DELETE /api/projects/:id
// @access  Private
exports.deleteProject = async (req, res) => {
  try {
    if (!req.isOwner) {
      return res.status(403).json({
        success: false,
        message: 'Only the owner can delete this project'
      });
    }

    await req.project.softDelete();

    // Remove project from user's projects
    await User.findByIdAndUpdate(
      req.user._id,
      { $pull: { projects: req.params.id } }
    );

    res.status(200).json({
      success: true,
      message: 'Project deleted successfully'
    });
  } catch (error) {
    console.error('Delete project error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting project'
    });
  }
};

// @desc    Duplicate a project
// @route   POST /api/projects/:id/duplicate
// @access  Private
exports.duplicateProject = async (req, res) => {
  try {
    const originalProject = req.project;
    const { name } = req.body;

    const newProjectData = {
      name: name || `${originalProject.name} (Copie)`,
      description: originalProject.description,
      owner: req.user._id,
      type: originalProject.type,
      template: originalProject.template,
      data: originalProject.data,
      settings: originalProject.settings
    };

    const newProject = await Project.create(newProjectData);

    // Add project to user's projects
    await User.findByIdAndUpdate(
      req.user._id,
      { $push: { projects: newProject._id } }
    );

    res.status(201).json({
      success: true,
      data: newProject
    });
  } catch (error) {
    console.error('Duplicate project error:', error);
    res.status(500).json({
      success: false,
      message: 'Error duplicating project'
    });
  }
};

// @desc    Save project data (auto-save)
// @route   POST /api/projects/:id/save
// @access  Private
exports.saveProject = async (req, res) => {
  try {
    const { data } = req.body;

    const project = await Project.findByIdAndUpdate(
      req.params.id,
      { 
        data,
        'stats.lastModified': new Date()
      },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: 'Project saved',
      updatedAt: project.updatedAt
    });
  } catch (error) {
    console.error('Save project error:', error);
    res.status(500).json({
      success: false,
      message: 'Error saving project'
    });
  }
};

// @desc    Publish project
// @route   POST /api/projects/:id/publish
// @access  Private
exports.publishProject = async (req, res) => {
  try {
    if (!req.isOwner && req.project.collaborators.find(c => c.user.toString() === req.user._id.toString())?.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'You do not have permission to publish this project'
      });
    }

    const project = await Project.findByIdAndUpdate(
      req.params.id,
      { 
        status: 'published',
        publishedUrl: `https://preview.websitebuilder.com/${req.params.id}`
      },
      { new: true }
    );

    res.status(200).json({
      success: true,
      data: project,
      message: 'Project published successfully'
    });
  } catch (error) {
    console.error('Publish project error:', error);
    res.status(500).json({
      success: false,
      message: 'Error publishing project'
    });
  }
};

// @desc    Unpublish project
// @route   POST /api/projects/:id/unpublish
// @access  Private
exports.unpublishProject = async (req, res) => {
  try {
    if (!req.isOwner && req.project.collaborators.find(c => c.user.toString() === req.user._id.toString())?.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'You do not have permission to unpublish this project'
      });
    }

    const project = await Project.findByIdAndUpdate(
      req.params.id,
      { 
        status: 'draft',
        publishedUrl: null
      },
      { new: true }
    );

    res.status(200).json({
      success: true,
      data: project,
      message: 'Project unpublished successfully'
    });
  } catch (error) {
    console.error('Unpublish project error:', error);
    res.status(500).json({
      success: false,
      message: 'Error unpublishing project'
    });
  }
};

// @desc    Create a new version
// @route   POST /api/projects/:id/version
// @access  Private
exports.createVersion = async (req, res) => {
  try {
    const { message } = req.body;
    const version = await req.project.addVersion(req.user._id, message);

    res.status(201).json({
      success: true,
      data: version,
      message: 'Version created successfully'
    });
  } catch (error) {
    console.error('Create version error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating version'
    });
  }
};

// @desc    Restore a specific version
// @route   POST /api/projects/:id/restore/:versionId
// @access  Private
exports.restoreVersion = async (req, res) => {
  try {
    if (!req.isOwner) {
      return res.status(403).json({
        success: false,
        message: 'Only the owner can restore versions'
      });
    }

    const project = await req.project.restoreVersion(req.params.versionId);

    res.status(200).json({
      success: true,
      data: project,
      message: 'Version restored successfully'
    });
  } catch (error) {
    console.error('Restore version error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Error restoring version'
    });
  }
};

// @desc    Get project collaborators
// @route   GET /api/projects/:id/collaborators
// @access  Private
exports.getCollaborators = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate('collaborators.user', 'name email');

    res.status(200).json({
      success: true,
      data: project.collaborators
    });
  } catch (error) {
    console.error('Get collaborators error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching collaborators'
    });
  }
};

// @desc    Add collaborator
// @route   POST /api/projects/:id/collaborators
// @access  Private (Owner only)
exports.addCollaborator = async (req, res) => {
  try {
    if (!req.isOwner) {
      return res.status(403).json({
        success: false,
        message: 'Only the owner can add collaborators'
      });
    }

    const { email, role } = req.body;

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Check if already a collaborator
    const existingCollaborator = req.project.collaborators.find(
      c => c.user.toString() === user._id.toString()
    );

    if (existingCollaborator) {
      return res.status(400).json({
        success: false,
        message: 'User is already a collaborator'
      });
    }

    // Add collaborator
    req.project.collaborators.push({
      user: user._id,
      role
    });

    await req.project.save();

    // Add project to collaborator's projects
    await User.findByIdAndUpdate(
      user._id,
      { $push: { projects: req.project._id } }
    );

    res.status(201).json({
      success: true,
      message: 'Collaborator added successfully'
    });
  } catch (error) {
    console.error('Add collaborator error:', error);
    res.status(500).json({
      success: false,
      message: 'Error adding collaborator'
    });
  }
};

// @desc    Remove collaborator
// @route   DELETE /api/projects/:id/collaborators/:userId
// @access  Private (Owner only)
exports.removeCollaborator = async (req, res) => {
  try {
    if (!req.isOwner) {
      return res.status(403).json({
        success: false,
        message: 'Only the owner can remove collaborators'
      });
    }

    req.project.collaborators = req.project.collaborators.filter(
      c => c.user.toString() !== req.params.userId
    );

    await req.project.save();

    // Remove project from collaborator's projects
    await User.findByIdAndUpdate(
      req.params.userId,
      { $pull: { projects: req.project._id } }
    );

    res.status(200).json({
      success: true,
      message: 'Collaborator removed successfully'
    });
  } catch (error) {
    console.error('Remove collaborator error:', error);
    res.status(500).json({
      success: false,
      message: 'Error removing collaborator'
    });
  }
};