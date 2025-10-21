const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Project name is required'],
    trim: true,
    maxlength: [100, 'Project name cannot exceed 100 characters']
  },
  description: {
    type: String,
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    enum: ['vitrine', 'blog', 'saas', 'ecommerce', 'custom'],
    default: 'custom'
  },
  template: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Template'
  },
  data: {
    // GrapesJS project data
    assets: [],
    styles: [],
    pages: [{
      id: String,
      name: String,
      frames: [{
        component: Object,
        styles: Object,
        id: String
      }]
    }],
    symbols: [],
    dataSources: [],
    variables: Object
  },
  settings: {
    general: {
      title: String,
      favicon: String,
      language: {
        type: String,
        default: 'fr'
      },
      analytics: {
        googleAnalytics: String,
        facebookPixel: String
      }
    },
    seo: {
      metaTitle: String,
      metaDescription: String,
      metaKeywords: [String],
      ogImage: String,
      robots: {
        type: String,
        default: 'index, follow'
      }
    },
    custom: {
      css: String,
      js: String,
      head: String
    }
  },
  preview: {
    thumbnail: String,
    lastUpdated: Date
  },
  status: {
    type: String,
    enum: ['draft', 'published', 'archived'],
    default: 'draft'
  },
  publishedUrl: String,
  collaborators: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    role: {
      type: String,
      enum: ['viewer', 'editor', 'admin'],
      default: 'viewer'
    },
    addedAt: {
      type: Date,
      default: Date.now
    }
  }],
  versions: [{
    version: String,
    data: Object,
    createdAt: {
      type: Date,
      default: Date.now
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    message: String
  }],
  stats: {
    views: {
      type: Number,
      default: 0
    },
    exports: {
      type: Number,
      default: 0
    },
    lastExported: Date,
    lastModified: Date
  },
  aiGenerated: {
    isAiGenerated: {
      type: Boolean,
      default: false
    },
    prompt: String,
    generatedAt: Date
  },
  isDeleted: {
    type: Boolean,
    default: false
  },
  deletedAt: Date
}, {
  timestamps: true
});

// Indexes for better query performance
projectSchema.index({ owner: 1, status: 1 });
projectSchema.index({ name: 'text', description: 'text' });
projectSchema.index({ createdAt: -1 });

// Virtual for checking if project is editable
projectSchema.virtual('isEditable').get(function() {
  return this.status !== 'archived' && !this.isDeleted;
});

// Method to add version
projectSchema.methods.addVersion = async function(userId, message) {
  const version = {
    version: `v${this.versions.length + 1}`,
    data: this.data,
    createdBy: userId,
    message: message || `Version ${this.versions.length + 1}`
  };
  
  this.versions.push(version);
  
  // Keep only last 10 versions
  if (this.versions.length > 10) {
    this.versions = this.versions.slice(-10);
  }
  
  await this.save();
  return version;
};

// Method to restore version
projectSchema.methods.restoreVersion = async function(versionId) {
  const version = this.versions.id(versionId);
  if (!version) {
    throw new Error('Version not found');
  }
  
  this.data = version.data;
  this.stats.lastModified = new Date();
  await this.save();
  
  return this;
};

// Method to soft delete
projectSchema.methods.softDelete = async function() {
  this.isDeleted = true;
  this.deletedAt = new Date();
  this.status = 'archived';
  await this.save();
  return this;
};

module.exports = mongoose.model('Project', projectSchema);