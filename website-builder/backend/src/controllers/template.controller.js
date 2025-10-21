const Template = require('../models/Template.model');
const { getDefaultTemplates } = require('../data/defaultTemplates');

// @desc    Get all templates
// @route   GET /api/templates
// @access  Public
exports.getTemplates = async (req, res) => {
  try {
    const { 
      category, 
      search, 
      tags, 
      isPremium, 
      sort = 'popular',
      page = 1, 
      limit = 12 
    } = req.query;

    // Build query
    const query = { isActive: true };
    
    if (category) query.category = category;
    if (isPremium !== undefined) query.isPremium = isPremium === 'true';
    if (tags) {
      const tagArray = Array.isArray(tags) ? tags : tags.split(',');
      query.tags = { $in: tagArray };
    }
    
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { displayName: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }

    // Build sort options
    let sortOptions = {};
    switch (sort) {
      case 'newest':
        sortOptions = { createdAt: -1 };
        break;
      case 'rating':
        sortOptions = { 'rating.average': -1 };
        break;
      case 'name':
        sortOptions = { displayName: 1 };
        break;
      case 'popular':
      default:
        sortOptions = { 'usage.count': -1 };
    }

    const templates = await Template.find(query)
      .sort(sortOptions)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .select('-data');

    const count = await Template.countDocuments(query);

    res.status(200).json({
      success: true,
      data: templates,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(count / limit),
        totalItems: count,
        itemsPerPage: parseInt(limit)
      }
    });
  } catch (error) {
    console.error('Get templates error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching templates'
    });
  }
};

// @desc    Get template categories with counts
// @route   GET /api/templates/categories
// @access  Public
exports.getCategories = async (req, res) => {
  try {
    const categories = await Template.aggregate([
      { $match: { isActive: true } },
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
          premium: {
            $sum: { $cond: ['$isPremium', 1, 0] }
          },
          free: {
            $sum: { $cond: ['$isPremium', 0, 1] }
          }
        }
      },
      { $sort: { count: -1 } }
    ]);

    const formattedCategories = categories.map(cat => ({
      name: cat._id,
      displayName: getCategoryDisplayName(cat._id),
      count: cat.count,
      premiumCount: cat.premium,
      freeCount: cat.free
    }));

    res.status(200).json({
      success: true,
      data: formattedCategories
    });
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching categories'
    });
  }
};

// Helper function to get display names for categories
function getCategoryDisplayName(category) {
  const names = {
    vitrine: 'Site Vitrine',
    blog: 'Blog',
    saas: 'SaaS',
    ecommerce: 'E-commerce',
    landing: 'Landing Page',
    portfolio: 'Portfolio',
    other: 'Autre'
  };
  return names[category] || category;
}

// @desc    Get single template
// @route   GET /api/templates/:id
// @access  Public
exports.getTemplate = async (req, res) => {
  try {
    const template = await Template.findById(req.params.id);

    if (!template || !template.isActive) {
      return res.status(404).json({
        success: false,
        message: 'Template not found'
      });
    }

    // Check if user has access to premium template
    if (template.isPremium && req.user?.subscription?.plan === 'free') {
      // Return template info without data for free users
      const { data, ...templateInfo } = template.toObject();
      return res.status(200).json({
        success: true,
        data: templateInfo,
        isPremiumRestricted: true
      });
    }

    res.status(200).json({
      success: true,
      data: template
    });
  } catch (error) {
    console.error('Get template error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching template'
    });
  }
};

// @desc    Use template (increment usage counter)
// @route   POST /api/templates/:id/use
// @access  Private
exports.useTemplate = async (req, res) => {
  try {
    const template = await Template.findById(req.params.id);

    if (!template || !template.isActive) {
      return res.status(404).json({
        success: false,
        message: 'Template not found'
      });
    }

    // Check if user has access to premium template
    if (template.isPremium && req.user.subscription.plan === 'free') {
      return res.status(403).json({
        success: false,
        message: 'This template requires a premium subscription'
      });
    }

    await template.incrementUsage();

    res.status(200).json({
      success: true,
      message: 'Template usage recorded'
    });
  } catch (error) {
    console.error('Use template error:', error);
    res.status(500).json({
      success: false,
      message: 'Error using template'
    });
  }
};

// @desc    Rate a template
// @route   POST /api/templates/:id/rate
// @access  Private
exports.rateTemplate = async (req, res) => {
  try {
    const { rating } = req.body;
    const template = await Template.findById(req.params.id);

    if (!template || !template.isActive) {
      return res.status(404).json({
        success: false,
        message: 'Template not found'
      });
    }

    // Update rating (simple average for now)
    const currentTotal = template.rating.average * template.rating.count;
    const newCount = template.rating.count + 1;
    const newAverage = (currentTotal + rating) / newCount;

    template.rating.average = Math.round(newAverage * 10) / 10;
    template.rating.count = newCount;
    
    await template.save();

    res.status(200).json({
      success: true,
      message: 'Rating submitted successfully',
      newRating: template.rating
    });
  } catch (error) {
    console.error('Rate template error:', error);
    res.status(500).json({
      success: false,
      message: 'Error rating template'
    });
  }
};

// Admin functions

// @desc    Create new template
// @route   POST /api/templates
// @access  Private (Admin only)
exports.createTemplate = async (req, res) => {
  try {
    const templateData = {
      ...req.body,
      createdBy: req.user._id
    };

    const template = await Template.create(templateData);

    res.status(201).json({
      success: true,
      data: template
    });
  } catch (error) {
    console.error('Create template error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating template'
    });
  }
};

// @desc    Update template
// @route   PUT /api/templates/:id
// @access  Private (Admin only)
exports.updateTemplate = async (req, res) => {
  try {
    const template = await Template.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!template) {
      return res.status(404).json({
        success: false,
        message: 'Template not found'
      });
    }

    res.status(200).json({
      success: true,
      data: template
    });
  } catch (error) {
    console.error('Update template error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating template'
    });
  }
};

// @desc    Delete template
// @route   DELETE /api/templates/:id
// @access  Private (Admin only)
exports.deleteTemplate = async (req, res) => {
  try {
    const template = await Template.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!template) {
      return res.status(404).json({
        success: false,
        message: 'Template not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Template deleted successfully'
    });
  } catch (error) {
    console.error('Delete template error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting template'
    });
  }
};

// @desc    Seed default templates
// @route   POST /api/templates/seed
// @access  Private (Admin only)
exports.seedTemplates = async (req, res) => {
  try {
    // Check if templates already exist
    const existingCount = await Template.countDocuments();
    if (existingCount > 0) {
      return res.status(400).json({
        success: false,
        message: 'Templates already exist. Clear database first if you want to reseed.'
      });
    }

    // Get default templates
    const defaultTemplates = getDefaultTemplates();
    
    // Insert templates
    const templates = await Template.insertMany(defaultTemplates);

    res.status(201).json({
      success: true,
      message: `${templates.length} templates seeded successfully`,
      count: templates.length
    });
  } catch (error) {
    console.error('Seed templates error:', error);
    res.status(500).json({
      success: false,
      message: 'Error seeding templates'
    });
  }
};