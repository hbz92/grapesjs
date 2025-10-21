const Project = require('../models/Project.model');
const archiver = require('archiver');
const fs = require('fs').promises;
const path = require('path');
const crypto = require('crypto');

// Helper function to generate HTML from project data
function generateHTML(project, options = {}) {
  const { minify = false, inline = false } = options;
  
  // Extract components and styles from GrapesJS data
  const pages = project.data.pages || [];
  const styles = project.data.styles || [];
  
  // Build HTML structure
  let html = `<!DOCTYPE html>
<html lang="${project.settings?.general?.language || 'fr'}">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${project.settings?.seo?.metaTitle || project.name}</title>
    <meta name="description" content="${project.settings?.seo?.metaDescription || ''}">
    ${project.settings?.seo?.metaKeywords?.length ? `<meta name="keywords" content="${project.settings.seo.metaKeywords.join(', ')}">` : ''}
    <meta property="og:title" content="${project.settings?.seo?.metaTitle || project.name}">
    <meta property="og:description" content="${project.settings?.seo?.metaDescription || ''}">
    ${project.settings?.seo?.ogImage ? `<meta property="og:image" content="${project.settings.seo.ogImage}">` : ''}
    <meta name="robots" content="${project.settings?.seo?.robots || 'index, follow'}">
    
    <!-- Tailwind CSS -->
    <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet">
    
    ${project.settings?.general?.favicon ? `<link rel="icon" type="image/x-icon" href="${project.settings.general.favicon}">` : ''}
    
    <style>
        ${styles.map(style => style.style).join('\n')}
        ${project.settings?.custom?.css || ''}
    </style>
    
    ${project.settings?.custom?.head || ''}
</head>
<body>
    ${generateHTMLFromComponents(pages[0]?.frames?.[0]?.component)}
    
    ${project.settings?.custom?.js ? `<script>${project.settings.custom.js}</script>` : ''}
    
    ${project.settings?.general?.analytics?.googleAnalytics ? `
    <!-- Google Analytics -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=${project.settings.general.analytics.googleAnalytics}"></script>
    <script>
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', '${project.settings.general.analytics.googleAnalytics}');
    </script>` : ''}
    
    ${project.settings?.general?.analytics?.facebookPixel ? `
    <!-- Facebook Pixel -->
    <script>
        !function(f,b,e,v,n,t,s)
        {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
        n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s)}(window, document,'script',
        'https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', '${project.settings.general.analytics.facebookPixel}');
        fbq('track', 'PageView');
    </script>` : ''}
</body>
</html>`;

  if (minify) {
    // Basic minification (remove extra spaces and line breaks)
    html = html.replace(/\s+/g, ' ').replace(/>\s+</g, '><').trim();
  }

  return html;
}

// Helper function to generate HTML from GrapesJS components
function generateHTMLFromComponents(component) {
  if (!component) return '';
  
  if (component.type === 'textnode') {
    return component.content || '';
  }
  
  const tag = component.tagName || component.type || 'div';
  const attributes = component.attributes || {};
  const attributeString = Object.entries(attributes)
    .map(([key, value]) => `${key}="${value}"`)
    .join(' ');
  
  const children = component.components || [];
  const childrenHTML = children.map(child => generateHTMLFromComponents(child)).join('');
  
  if (['img', 'input', 'br', 'hr', 'meta', 'link'].includes(tag)) {
    return `<${tag} ${attributeString} />`;
  }
  
  return `<${tag} ${attributeString}>${childrenHTML}</${tag}>`;
}

// @desc    Export project as HTML/CSS files
// @route   POST /api/export/:projectId/html
// @access  Private
exports.exportHTML = async (req, res) => {
  try {
    const project = req.project;
    const { options = {} } = req.body;
    
    const html = generateHTML(project, options);
    
    // Update export stats
    await Project.findByIdAndUpdate(project._id, {
      'stats.exports': (project.stats.exports || 0) + 1,
      'stats.lastExported': new Date()
    });
    
    res.setHeader('Content-Type', 'text/html');
    res.setHeader('Content-Disposition', `attachment; filename="${project.name}.html"`);
    res.send(html);
  } catch (error) {
    console.error('Export HTML error:', error);
    res.status(500).json({
      success: false,
      message: 'Error exporting HTML'
    });
  }
};

// @desc    Export project as ZIP archive
// @route   POST /api/export/:projectId/zip
// @access  Private
exports.exportZIP = async (req, res) => {
  try {
    const project = req.project;
    const { options = {} } = req.body;
    const { includeAssets = true, structure = 'organized' } = options;
    
    // Create a ZIP archive
    const archive = archiver('zip', {
      zlib: { level: 9 } // Maximum compression
    });
    
    // Set response headers
    res.setHeader('Content-Type', 'application/zip');
    res.setHeader('Content-Disposition', `attachment; filename="${project.name}.zip"`);
    
    // Pipe archive to response
    archive.pipe(res);
    
    // Generate HTML
    const html = generateHTML(project, { minify: false });
    
    if (structure === 'organized') {
      // Organized structure with folders
      archive.append(html, { name: 'index.html' });
      
      // Extract and save CSS
      const styles = project.data.styles || [];
      if (styles.length > 0) {
        const css = styles.map(style => style.style).join('\n');
        archive.append(css, { name: 'css/styles.css' });
      }
      
      // Extract and save JS if exists
      if (project.settings?.custom?.js) {
        archive.append(project.settings.custom.js, { name: 'js/script.js' });
      }
      
      // Add assets if requested
      if (includeAssets && project.data.assets && project.data.assets.length > 0) {
        // Create assets folder structure
        const assetsInfo = `Assets List:\n${project.data.assets.map(a => `- ${a.src}`).join('\n')}`;
        archive.append(assetsInfo, { name: 'assets/assets-info.txt' });
      }
      
      // Add README
      const readme = `# ${project.name}

## Description
${project.description || 'No description provided'}

## Structure
- index.html - Main HTML file
- css/ - Stylesheets
- js/ - JavaScript files
- assets/ - Images and other assets

## Created with
Website Builder Pro

## Date
${new Date().toLocaleDateString()}
`;
      archive.append(readme, { name: 'README.md' });
      
    } else {
      // Flat structure - everything in root
      archive.append(html, { name: `${project.name}.html` });
    }
    
    // Finalize the archive
    await archive.finalize();
    
    // Update export stats
    await Project.findByIdAndUpdate(project._id, {
      'stats.exports': (project.stats.exports || 0) + 1,
      'stats.lastExported': new Date()
    });
    
  } catch (error) {
    console.error('Export ZIP error:', error);
    res.status(500).json({
      success: false,
      message: 'Error exporting ZIP'
    });
  }
};

// @desc    Export project data as JSON
// @route   POST /api/export/:projectId/json
// @access  Private
exports.exportJSON = async (req, res) => {
  try {
    const project = req.project.toObject();
    const { includeSettings = true, includeVersions = false } = req.body;
    
    // Prepare export data
    const exportData = {
      name: project.name,
      description: project.description,
      type: project.type,
      data: project.data,
      createdAt: project.createdAt,
      updatedAt: project.updatedAt
    };
    
    if (includeSettings) {
      exportData.settings = project.settings;
    }
    
    if (includeVersions) {
      exportData.versions = project.versions;
    }
    
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Content-Disposition', `attachment; filename="${project.name}.json"`);
    res.json({
      success: true,
      data: exportData
    });
  } catch (error) {
    console.error('Export JSON error:', error);
    res.status(500).json({
      success: false,
      message: 'Error exporting JSON'
    });
  }
};

// @desc    Generate preview link
// @route   POST /api/export/:projectId/preview
// @access  Private
exports.generatePreview = async (req, res) => {
  try {
    const project = req.project;
    const { expiresIn = 24 } = req.body; // hours
    
    // Generate a unique preview token
    const token = crypto.randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + expiresIn * 60 * 60 * 1000);
    
    // Store preview token (in production, store in Redis or database)
    // For now, we'll just return the URL
    const previewUrl = `${process.env.FRONTEND_URL}/preview/${token}`;
    
    res.status(200).json({
      success: true,
      data: {
        url: previewUrl,
        token,
        expiresAt,
        projectId: project._id
      }
    });
  } catch (error) {
    console.error('Generate preview error:', error);
    res.status(500).json({
      success: false,
      message: 'Error generating preview'
    });
  }
};

// @desc    Access preview by token
// @route   GET /api/export/preview/:token
// @access  Public
exports.getPreview = async (req, res) => {
  try {
    // In production, validate token from Redis or database
    // For now, we'll just return a basic response
    res.status(200).send(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Preview</title>
      </head>
      <body>
        <h1>Preview Mode</h1>
        <p>This is a preview of your website.</p>
      </body>
      </html>
    `);
  } catch (error) {
    console.error('Get preview error:', error);
    res.status(404).json({
      success: false,
      message: 'Preview not found or expired'
    });
  }
};

// @desc    Import project from JSON
// @route   POST /api/export/import
// @access  Private
exports.importProject = async (req, res) => {
  try {
    const { data, name } = req.body;
    
    // Create new project from imported data
    const projectData = {
      name: name || data.name || 'Imported Project',
      description: data.description || 'Imported from JSON',
      owner: req.user._id,
      type: data.type || 'custom',
      data: data.data || {},
      settings: data.settings || {}
    };
    
    const project = await Project.create(projectData);
    
    res.status(201).json({
      success: true,
      data: project,
      message: 'Project imported successfully'
    });
  } catch (error) {
    console.error('Import project error:', error);
    res.status(500).json({
      success: false,
      message: 'Error importing project'
    });
  }
};

// Future export formats (placeholders)

// @desc    Export as WordPress theme
// @route   POST /api/export/:projectId/wordpress
// @access  Private
exports.exportWordPress = async (req, res) => {
  res.status(501).json({
    success: false,
    message: 'WordPress export coming soon in V2'
  });
};

// @desc    Export as React components
// @route   POST /api/export/:projectId/react
// @access  Private
exports.exportReact = async (req, res) => {
  res.status(501).json({
    success: false,
    message: 'React export coming soon in V2'
  });
};

// @desc    Export as Vue components
// @route   POST /api/export/:projectId/vue
// @access  Private
exports.exportVue = async (req, res) => {
  res.status(501).json({
    success: false,
    message: 'Vue export coming soon in V2'
  });
};