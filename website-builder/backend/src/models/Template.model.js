const mongoose = require('mongoose');

const templateSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Template name is required'],
    trim: true,
    unique: true
  },
  displayName: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['vitrine', 'blog', 'saas', 'ecommerce', 'landing', 'portfolio', 'other'],
    required: true
  },
  subcategory: String,
  thumbnail: {
    type: String,
    required: true
  },
  preview: {
    desktop: String,
    mobile: String,
    tablet: String
  },
  features: [String],
  tags: [String],
  data: {
    // GrapesJS template data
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
    blocks: [{
      id: String,
      label: String,
      category: String,
      content: Object,
      media: String,
      attributes: Object
    }]
  },
  config: {
    colors: {
      primary: String,
      secondary: String,
      accent: String,
      text: String,
      background: String
    },
    fonts: {
      heading: String,
      body: String
    },
    spacing: {
      small: String,
      medium: String,
      large: String
    },
    responsive: {
      breakpoints: {
        mobile: { type: Number, default: 576 },
        tablet: { type: Number, default: 768 },
        desktop: { type: Number, default: 1200 }
      }
    }
  },
  sections: [{
    id: String,
    name: String,
    type: String,
    order: Number,
    isRequired: {
      type: Boolean,
      default: false
    },
    content: Object
  }],
  isPremium: {
    type: Boolean,
    default: false
  },
  price: {
    type: Number,
    default: 0
  },
  usage: {
    count: {
      type: Number,
      default: 0
    },
    lastUsed: Date
  },
  rating: {
    average: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    count: {
      type: Number,
      default: 0
    }
  },
  author: {
    type: String,
    default: 'System'
  },
  version: {
    type: String,
    default: '1.0.0'
  },
  compatibility: {
    minVersion: {
      type: String,
      default: '1.0.0'
    }
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

// Indexes
templateSchema.index({ category: 1, isActive: 1 });
templateSchema.index({ name: 'text', displayName: 'text', description: 'text', tags: 'text' });
templateSchema.index({ 'usage.count': -1 });
templateSchema.index({ 'rating.average': -1 });

// Virtual for popularity score
templateSchema.virtual('popularityScore').get(function() {
  const usageWeight = 0.5;
  const ratingWeight = 0.3;
  const recencyWeight = 0.2;
  
  const daysSinceCreation = (Date.now() - this.createdAt) / (1000 * 60 * 60 * 24);
  const recencyScore = Math.max(0, 100 - daysSinceCreation);
  
  return (
    (this.usage.count * usageWeight) +
    (this.rating.average * 20 * ratingWeight) +
    (recencyScore * recencyWeight)
  );
});

// Method to increment usage
templateSchema.methods.incrementUsage = async function() {
  this.usage.count += 1;
  this.usage.lastUsed = new Date();
  await this.save();
  return this;
};

module.exports = mongoose.model('Template', templateSchema);