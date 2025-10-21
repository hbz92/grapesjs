// MongoDB initialization script
db = db.getSiblingDB('website-builder');

// Create collections
db.createCollection('users');
db.createCollection('projects');
db.createCollection('templates');

// Create indexes
db.users.createIndex({ email: 1 }, { unique: true });
db.users.createIndex({ createdAt: -1 });

db.projects.createIndex({ owner: 1, status: 1 });
db.projects.createIndex({ name: 'text', description: 'text' });
db.projects.createIndex({ createdAt: -1 });

db.templates.createIndex({ category: 1, isActive: 1 });
db.templates.createIndex({ name: 'text', displayName: 'text', description: 'text', tags: 'text' });
db.templates.createIndex({ 'usage.count': -1 });
db.templates.createIndex({ 'rating.average': -1 });

// Create admin user (optional)
db.users.insertOne({
  name: 'Admin',
  email: 'admin@websitebuilder.com',
  password: '$2a$10$YourHashedPasswordHere', // Change this
  role: 'admin',
  subscription: {
    plan: 'business',
    projectsLimit: 9999
  },
  isActive: true,
  createdAt: new Date(),
  updatedAt: new Date()
});

print('MongoDB initialized successfully!');