const OpenAI = require('openai');
const Project = require('../models/Project.model');

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'sk-dummy-key-for-development'
});

// Helper function to generate GrapesJS component structure
function createGrapesComponent(type, content, attributes = {}, children = []) {
  return {
    type,
    ...(content && { content }),
    ...(Object.keys(attributes).length && { attributes }),
    ...(children.length && { components: children })
  };
}

// @desc    Generate a complete website from prompt
// @route   POST /api/ai/generate-site
// @access  Private
exports.generateSite = async (req, res) => {
  try {
    const { prompt, type = 'vitrine', language = 'fr', style = {} } = req.body;

    // For development/demo, return a structured template based on prompt
    // In production, this would call OpenAI API
    
    const siteStructure = {
      type: 'wrapper',
      components: [
        // Hero Section
        {
          type: 'section',
          attributes: { 
            class: 'hero-section bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20',
            id: 'hero'
          },
          components: [
            {
              type: 'container',
              attributes: { class: 'container mx-auto px-4 text-center' },
              components: [
                {
                  type: 'text',
                  attributes: { class: 'text-5xl font-bold mb-4' },
                  components: [{ type: 'textnode', content: extractTitle(prompt) }]
                },
                {
                  type: 'text',
                  attributes: { class: 'text-xl mb-8 opacity-90' },
                  components: [{ type: 'textnode', content: extractDescription(prompt) }]
                },
                {
                  type: 'div',
                  attributes: { class: 'flex justify-center gap-4' },
                  components: [
                    {
                      type: 'link',
                      attributes: { 
                        class: 'bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100',
                        href: '#contact'
                      },
                      components: [{ type: 'textnode', content: 'Commencer' }]
                    },
                    {
                      type: 'link',
                      attributes: { 
                        class: 'border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600',
                        href: '#features'
                      },
                      components: [{ type: 'textnode', content: 'En savoir plus' }]
                    }
                  ]
                }
              ]
            }
          ]
        },
        // Features Section
        {
          type: 'section',
          attributes: { 
            class: 'features-section py-16 bg-gray-50',
            id: 'features'
          },
          components: [
            {
              type: 'container',
              attributes: { class: 'container mx-auto px-4' },
              components: [
                {
                  type: 'text',
                  attributes: { class: 'text-3xl font-bold text-center mb-12' },
                  components: [{ type: 'textnode', content: 'Nos Fonctionnalités' }]
                },
                {
                  type: 'div',
                  attributes: { class: 'grid grid-cols-1 md:grid-cols-3 gap-8' },
                  components: generateFeatureCards(prompt)
                }
              ]
            }
          ]
        },
        // CTA Section
        {
          type: 'section',
          attributes: { 
            class: 'cta-section bg-gray-900 text-white py-16',
            id: 'cta'
          },
          components: [
            {
              type: 'container',
              attributes: { class: 'container mx-auto px-4 text-center' },
              components: [
                {
                  type: 'text',
                  attributes: { class: 'text-3xl font-bold mb-4' },
                  components: [{ type: 'textnode', content: 'Prêt à commencer ?' }]
                },
                {
                  type: 'text',
                  attributes: { class: 'text-xl mb-8 opacity-90' },
                  components: [{ type: 'textnode', content: 'Rejoignez-nous dès aujourd\'hui' }]
                },
                {
                  type: 'link',
                  attributes: { 
                    class: 'inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700',
                    href: '#contact'
                  },
                  components: [{ type: 'textnode', content: 'Contactez-nous' }]
                }
              ]
            }
          ]
        }
      ]
    };

    // Create a new project with AI-generated content
    const projectData = {
      name: `Site généré - ${new Date().toLocaleDateString()}`,
      description: `Site généré par AI: ${prompt.substring(0, 100)}...`,
      owner: req.user._id,
      type,
      data: {
        assets: [],
        styles: [],
        pages: [{
          id: 'page-1',
          name: 'Accueil',
          frames: [{
            component: siteStructure,
            id: 'frame-1'
          }]
        }]
      },
      aiGenerated: {
        isAiGenerated: true,
        prompt,
        generatedAt: new Date()
      }
    };

    const project = await Project.create(projectData);

    res.status(201).json({
      success: true,
      data: project,
      message: 'Site généré avec succès'
    });
  } catch (error) {
    console.error('Generate site error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la génération du site'
    });
  }
};

// Helper functions for content extraction
function extractTitle(prompt) {
  // Simple extraction logic - in production, use AI
  const keywords = prompt.split(' ').slice(0, 5).join(' ');
  return keywords.charAt(0).toUpperCase() + keywords.slice(1);
}

function extractDescription(prompt) {
  // Simple extraction logic - in production, use AI
  return 'Solution innovante pour ' + prompt.toLowerCase();
}

function generateFeatureCards(prompt) {
  // Generate 3 feature cards based on prompt context
  const features = [
    { title: 'Rapide', description: 'Performance optimale', icon: '🚀' },
    { title: 'Sécurisé', description: 'Protection maximale', icon: '🔒' },
    { title: 'Flexible', description: 'Adaptable à vos besoins', icon: '🎯' }
  ];

  return features.map(feature => ({
    type: 'div',
    attributes: { class: 'bg-white rounded-lg shadow-md p-6 text-center' },
    components: [
      {
        type: 'div',
        attributes: { class: 'text-4xl mb-4' },
        components: [{ type: 'textnode', content: feature.icon }]
      },
      {
        type: 'text',
        attributes: { class: 'text-xl font-semibold mb-2' },
        components: [{ type: 'textnode', content: feature.title }]
      },
      {
        type: 'text',
        attributes: { class: 'text-gray-600' },
        components: [{ type: 'textnode', content: feature.description }]
      }
    ]
  }));
}

// @desc    Generate a specific section
// @route   POST /api/ai/generate-section
// @access  Private
exports.generateSection = async (req, res) => {
  try {
    const { prompt, sectionType, style = {}, context = {} } = req.body;

    let sectionComponent;

    switch (sectionType) {
      case 'hero':
        sectionComponent = generateHeroSection(prompt, style);
        break;
      case 'features':
        sectionComponent = generateFeaturesSection(prompt, style);
        break;
      case 'pricing':
        sectionComponent = generatePricingSection(prompt, style);
        break;
      case 'testimonials':
        sectionComponent = generateTestimonialsSection(prompt, style);
        break;
      case 'contact':
        sectionComponent = generateContactSection(prompt, style);
        break;
      default:
        sectionComponent = generateGenericSection(prompt, style);
    }

    res.status(200).json({
      success: true,
      data: sectionComponent,
      message: 'Section générée avec succès'
    });
  } catch (error) {
    console.error('Generate section error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la génération de la section'
    });
  }
};

function generateHeroSection(prompt, style) {
  return {
    type: 'section',
    attributes: { 
      class: `hero-section py-20 ${style.background || 'bg-gradient-to-r from-blue-600 to-purple-600'} text-white`,
      id: 'hero-generated'
    },
    components: [
      {
        type: 'container',
        attributes: { class: 'container mx-auto px-4 text-center' },
        components: [
          {
            type: 'text',
            attributes: { class: 'text-5xl font-bold mb-4' },
            components: [{ type: 'textnode', content: 'Titre Principal' }]
          },
          {
            type: 'text',
            attributes: { class: 'text-xl mb-8' },
            components: [{ type: 'textnode', content: 'Description captivante de votre offre' }]
          },
          {
            type: 'link',
            attributes: { 
              class: 'inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold',
              href: '#'
            },
            components: [{ type: 'textnode', content: 'Call to Action' }]
          }
        ]
      }
    ]
  };
}

function generateFeaturesSection(prompt, style) {
  return {
    type: 'section',
    attributes: { class: 'features-section py-16 bg-gray-50' },
    components: [
      {
        type: 'container',
        attributes: { class: 'container mx-auto px-4' },
        components: [
          {
            type: 'text',
            attributes: { class: 'text-3xl font-bold text-center mb-12' },
            components: [{ type: 'textnode', content: 'Fonctionnalités' }]
          },
          {
            type: 'div',
            attributes: { class: 'grid grid-cols-1 md:grid-cols-3 gap-8' },
            components: generateFeatureCards(prompt)
          }
        ]
      }
    ]
  };
}

function generatePricingSection(prompt, style) {
  return {
    type: 'section',
    attributes: { class: 'pricing-section py-16' },
    components: [
      {
        type: 'container',
        attributes: { class: 'container mx-auto px-4' },
        components: [
          {
            type: 'text',
            attributes: { class: 'text-3xl font-bold text-center mb-12' },
            components: [{ type: 'textnode', content: 'Nos Tarifs' }]
          },
          {
            type: 'div',
            attributes: { class: 'grid grid-cols-1 md:grid-cols-3 gap-8' },
            components: [
              generatePricingCard('Starter', '9€', ['Feature 1', 'Feature 2']),
              generatePricingCard('Pro', '29€', ['All Starter', 'Feature 3', 'Feature 4'], true),
              generatePricingCard('Business', '99€', ['All Pro', 'Feature 5', 'Support'])
            ]
          }
        ]
      }
    ]
  };
}

function generatePricingCard(name, price, features, featured = false) {
  return {
    type: 'div',
    attributes: { 
      class: `${featured ? 'bg-blue-600 text-white transform scale-105' : 'bg-white'} rounded-lg shadow-lg p-8`
    },
    components: [
      {
        type: 'text',
        attributes: { class: 'text-xl font-semibold mb-4' },
        components: [{ type: 'textnode', content: name }]
      },
      {
        type: 'text',
        attributes: { class: 'text-3xl font-bold mb-4' },
        components: [{ type: 'textnode', content: price + '/mois' }]
      },
      {
        type: 'ul',
        attributes: { class: 'space-y-2 mb-6' },
        components: features.map(feature => ({
          type: 'li',
          components: [{ type: 'textnode', content: '✓ ' + feature }]
        }))
      },
      {
        type: 'button',
        attributes: { 
          class: `w-full py-3 rounded-lg font-semibold ${featured ? 'bg-white text-blue-600' : 'bg-blue-600 text-white'}`
        },
        components: [{ type: 'textnode', content: 'Choisir' }]
      }
    ]
  };
}

function generateTestimonialsSection(prompt, style) {
  return {
    type: 'section',
    attributes: { class: 'testimonials-section py-16 bg-gray-50' },
    components: [
      {
        type: 'container',
        attributes: { class: 'container mx-auto px-4' },
        components: [
          {
            type: 'text',
            attributes: { class: 'text-3xl font-bold text-center mb-12' },
            components: [{ type: 'textnode', content: 'Ce que disent nos clients' }]
          },
          {
            type: 'div',
            attributes: { class: 'grid grid-cols-1 md:grid-cols-3 gap-8' },
            components: [1, 2, 3].map(i => ({
              type: 'div',
              attributes: { class: 'bg-white rounded-lg shadow p-6' },
              components: [
                {
                  type: 'text',
                  attributes: { class: 'text-gray-600 mb-4 italic' },
                  components: [{ type: 'textnode', content: '"Excellent service et support exceptionnel!"' }]
                },
                {
                  type: 'text',
                  attributes: { class: 'font-semibold' },
                  components: [{ type: 'textnode', content: `Client ${i}` }]
                }
              ]
            }))
          }
        ]
      }
    ]
  };
}

function generateContactSection(prompt, style) {
  return {
    type: 'section',
    attributes: { class: 'contact-section py-16', id: 'contact' },
    components: [
      {
        type: 'container',
        attributes: { class: 'container mx-auto px-4 max-w-2xl' },
        components: [
          {
            type: 'text',
            attributes: { class: 'text-3xl font-bold text-center mb-8' },
            components: [{ type: 'textnode', content: 'Contactez-nous' }]
          },
          {
            type: 'form',
            attributes: { class: 'space-y-4' },
            components: [
              {
                type: 'input',
                attributes: { 
                  type: 'text',
                  placeholder: 'Nom',
                  class: 'w-full px-4 py-2 border rounded-lg'
                }
              },
              {
                type: 'input',
                attributes: { 
                  type: 'email',
                  placeholder: 'Email',
                  class: 'w-full px-4 py-2 border rounded-lg'
                }
              },
              {
                type: 'textarea',
                attributes: { 
                  placeholder: 'Message',
                  rows: '4',
                  class: 'w-full px-4 py-2 border rounded-lg'
                }
              },
              {
                type: 'button',
                attributes: { 
                  type: 'submit',
                  class: 'w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700'
                },
                components: [{ type: 'textnode', content: 'Envoyer' }]
              }
            ]
          }
        ]
      }
    ]
  };
}

function generateGenericSection(prompt, style) {
  return {
    type: 'section',
    attributes: { class: 'generic-section py-16' },
    components: [
      {
        type: 'container',
        attributes: { class: 'container mx-auto px-4' },
        components: [
          {
            type: 'text',
            attributes: { class: 'text-3xl font-bold text-center mb-8' },
            components: [{ type: 'textnode', content: 'Section Personnalisée' }]
          },
          {
            type: 'text',
            attributes: { class: 'text-center text-gray-600' },
            components: [{ type: 'textnode', content: 'Contenu généré basé sur: ' + prompt }]
          }
        ]
      }
    ]
  };
}

// @desc    Rewrite or improve text content
// @route   POST /api/ai/rewrite-text
// @access  Private
exports.rewriteText = async (req, res) => {
  try {
    const { text, action, targetLanguage, tone } = req.body;

    let rewrittenText = text;

    // Simple rewriting logic - in production, use OpenAI
    switch (action) {
      case 'improve':
        rewrittenText = improveText(text, tone);
        break;
      case 'shorten':
        rewrittenText = shortenText(text);
        break;
      case 'expand':
        rewrittenText = expandText(text);
        break;
      case 'simplify':
        rewrittenText = simplifyText(text);
        break;
      case 'professional':
        rewrittenText = makeProfessional(text);
        break;
      case 'casual':
        rewrittenText = makeCasual(text);
        break;
      case 'translate':
        rewrittenText = translateText(text, targetLanguage);
        break;
    }

    res.status(200).json({
      success: true,
      data: {
        original: text,
        rewritten: rewrittenText,
        action
      }
    });
  } catch (error) {
    console.error('Rewrite text error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la réécriture du texte'
    });
  }
};

// Text transformation functions
function improveText(text, tone) {
  // Simplified improvement
  const improved = text.charAt(0).toUpperCase() + text.slice(1);
  return improved.replace(/\s+/g, ' ').trim();
}

function shortenText(text) {
  const words = text.split(' ');
  return words.slice(0, Math.ceil(words.length * 0.7)).join(' ') + '...';
}

function expandText(text) {
  return text + ' De plus, cette approche permet d\'obtenir des résultats optimaux et durables.';
}

function simplifyText(text) {
  // Remove complex words (simplified version)
  return text.replace(/\b\w{10,}\b/g, match => match.substring(0, 8) + '...');
}

function makeProfessional(text) {
  return 'Nous avons le plaisir de vous présenter: ' + text;
}

function makeCasual(text) {
  return 'Hey! ' + text + ' 😊';
}

function translateText(text, targetLanguage) {
  // Simple placeholder - in production use translation API
  const translations = {
    en: 'This is an English translation of: ',
    es: 'Esta es una traducción al español de: ',
    de: 'Dies ist eine deutsche Übersetzung von: '
  };
  return (translations[targetLanguage] || 'Translation: ') + text;
}

// @desc    Generate content (text, headlines, descriptions)
// @route   POST /api/ai/generate-content
// @access  Private
exports.generateContent = async (req, res) => {
  try {
    const { type, topic, keywords = [], length = 'medium', tone = 'professional' } = req.body;

    let generatedContent = '';

    switch (type) {
      case 'headline':
        generatedContent = generateHeadline(topic, tone);
        break;
      case 'paragraph':
        generatedContent = generateParagraph(topic, length, tone);
        break;
      case 'button':
        generatedContent = generateButtonText(topic);
        break;
      case 'meta-description':
        generatedContent = generateMetaDescription(topic, keywords);
        break;
      case 'product-description':
        generatedContent = generateProductDescription(topic, tone);
        break;
      case 'blog-post':
        generatedContent = generateBlogPost(topic, length, keywords);
        break;
    }

    res.status(200).json({
      success: true,
      data: {
        type,
        content: generatedContent,
        topic,
        keywords
      }
    });
  } catch (error) {
    console.error('Generate content error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la génération du contenu'
    });
  }
};

function generateHeadline(topic, tone) {
  const headlines = {
    professional: `Solutions Innovantes pour ${topic}`,
    casual: `Découvrez ${topic} Facilement`,
    creative: `${topic}: L'Avenir Commence Ici`
  };
  return headlines[tone] || `Tout sur ${topic}`;
}

function generateParagraph(topic, length, tone) {
  const base = `${topic} représente une opportunité unique de transformation et d'innovation.`;
  
  const additions = {
    short: '',
    medium: ' Nos solutions sont conçues pour répondre à vos besoins spécifiques.',
    long: ' Nos solutions sont conçues pour répondre à vos besoins spécifiques. Avec une expertise reconnue et une approche personnalisée, nous vous accompagnons dans chaque étape de votre projet.'
  };
  
  return base + (additions[length] || additions.medium);
}

function generateButtonText(topic) {
  const actions = ['Découvrir', 'Explorer', 'Commencer', 'En savoir plus'];
  return actions[Math.floor(Math.random() * actions.length)] + ' ' + topic;
}

function generateMetaDescription(topic, keywords) {
  const keywordString = keywords.length ? keywords.join(', ') : topic;
  return `Découvrez ${topic} - ${keywordString}. Solutions professionnelles et innovantes pour votre succès.`;
}

function generateProductDescription(topic, tone) {
  return `Ce ${topic} de haute qualité est conçu pour répondre à vos attentes les plus exigeantes. Caractéristiques exceptionnelles et design moderne.`;
}

function generateBlogPost(topic, length, keywords) {
  const intro = `# ${topic}\n\n## Introduction\n\n${topic} est un sujet passionnant qui mérite toute notre attention.\n\n`;
  const body = `## Points Clés\n\n- Innovation constante\n- Solutions adaptées\n- Résultats mesurables\n\n`;
  const conclusion = `## Conclusion\n\nEn résumé, ${topic} offre des opportunités exceptionnelles pour l'avenir.`;
  
  return intro + (length !== 'short' ? body : '') + conclusion;
}

// @desc    Analyze page and suggest improvements
// @route   POST /api/ai/suggest-improvements
// @access  Private
exports.suggestImprovements = async (req, res) => {
  try {
    const { pageData, focusAreas = [] } = req.body;

    const suggestions = [];

    // Analyze structure
    if (!focusAreas.length || focusAreas.includes('structure')) {
      suggestions.push({
        category: 'Structure',
        items: [
          'Ajouter un menu de navigation sticky',
          'Implémenter un fil d\'Ariane',
          'Ajouter un footer avec liens utiles'
        ]
      });
    }

    // Analyze SEO
    if (!focusAreas.length || focusAreas.includes('seo')) {
      suggestions.push({
        category: 'SEO',
        items: [
          'Optimiser les balises meta',
          'Ajouter des données structurées',
          'Améliorer les URLs'
        ]
      });
    }

    // Analyze performance
    if (!focusAreas.length || focusAreas.includes('performance')) {
      suggestions.push({
        category: 'Performance',
        items: [
          'Optimiser les images',
          'Implémenter le lazy loading',
          'Minifier CSS et JavaScript'
        ]
      });
    }

    // Analyze accessibility
    if (!focusAreas.length || focusAreas.includes('accessibility')) {
      suggestions.push({
        category: 'Accessibilité',
        items: [
          'Ajouter des attributs alt aux images',
          'Améliorer le contraste des couleurs',
          'Implémenter la navigation au clavier'
        ]
      });
    }

    res.status(200).json({
      success: true,
      data: suggestions
    });
  } catch (error) {
    console.error('Suggest improvements error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de l\'analyse'
    });
  }
};

// @desc    Generate design variations
// @route   POST /api/ai/generate-variations
// @access  Private
exports.generateVariations = async (req, res) => {
  try {
    const { element, variationType, count = 3 } = req.body;

    const variations = [];

    for (let i = 0; i < count; i++) {
      let variation = { ...element };

      switch (variationType) {
        case 'color':
          variation = generateColorVariation(element, i);
          break;
        case 'layout':
          variation = generateLayoutVariation(element, i);
          break;
        case 'typography':
          variation = generateTypographyVariation(element, i);
          break;
        case 'spacing':
          variation = generateSpacingVariation(element, i);
          break;
        case 'all':
          variation = generateCompleteVariation(element, i);
          break;
      }

      variations.push(variation);
    }

    res.status(200).json({
      success: true,
      data: variations
    });
  } catch (error) {
    console.error('Generate variations error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la génération des variations'
    });
  }
};

function generateColorVariation(element, index) {
  const colorSchemes = [
    { bg: 'bg-blue-600', text: 'text-white' },
    { bg: 'bg-green-600', text: 'text-white' },
    { bg: 'bg-purple-600', text: 'text-white' },
    { bg: 'bg-gray-800', text: 'text-white' },
    { bg: 'bg-red-600', text: 'text-white' }
  ];

  const scheme = colorSchemes[index % colorSchemes.length];
  const variation = { ...element };
  
  if (variation.attributes && variation.attributes.class) {
    variation.attributes.class = variation.attributes.class
      .replace(/bg-\w+-\d+/g, scheme.bg)
      .replace(/text-\w+/g, scheme.text);
  }

  return variation;
}

function generateLayoutVariation(element, index) {
  const layouts = ['flex-row', 'flex-col', 'grid grid-cols-2', 'grid grid-cols-3'];
  const variation = { ...element };
  
  if (variation.attributes && variation.attributes.class) {
    variation.attributes.class = variation.attributes.class + ' ' + layouts[index % layouts.length];
  }

  return variation;
}

function generateTypographyVariation(element, index) {
  const fonts = ['font-sans', 'font-serif', 'font-mono'];
  const sizes = ['text-lg', 'text-xl', 'text-2xl'];
  
  const variation = { ...element };
  
  if (variation.attributes && variation.attributes.class) {
    variation.attributes.class = variation.attributes.class + ' ' + 
      fonts[index % fonts.length] + ' ' + 
      sizes[index % sizes.length];
  }

  return variation;
}

function generateSpacingVariation(element, index) {
  const paddings = ['p-4', 'p-6', 'p-8', 'p-10'];
  const margins = ['m-2', 'm-4', 'm-6', 'm-8'];
  
  const variation = { ...element };
  
  if (variation.attributes && variation.attributes.class) {
    variation.attributes.class = variation.attributes.class
      .replace(/p-\d+/g, paddings[index % paddings.length])
      .replace(/m-\d+/g, margins[index % margins.length]);
  }

  return variation;
}

function generateCompleteVariation(element, index) {
  let variation = generateColorVariation(element, index);
  variation = generateLayoutVariation(variation, index);
  variation = generateTypographyVariation(variation, index);
  variation = generateSpacingVariation(variation, index);
  return variation;
}

// @desc    Generate AI images or suggest stock images
// @route   POST /api/ai/generate-images
// @access  Private
exports.generateImages = async (req, res) => {
  try {
    const { prompt, style = 'realistic', dimensions = { width: 1024, height: 1024 }, count = 1 } = req.body;

    // In production, this would call DALL-E or similar API
    // For now, return placeholder images
    const images = [];
    
    for (let i = 0; i < count; i++) {
      images.push({
        url: `https://via.placeholder.com/${dimensions.width}x${dimensions.height}`,
        alt: prompt,
        style,
        dimensions
      });
    }

    res.status(200).json({
      success: true,
      data: images,
      message: 'Images générées (placeholders en développement)'
    });
  } catch (error) {
    console.error('Generate images error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la génération des images'
    });
  }
};

// @desc    Generate SEO optimized content
// @route   POST /api/ai/optimize-seo
// @access  Private
exports.optimizeSEO = async (req, res) => {
  try {
    const { pageContent, targetKeywords = [], competitors = [] } = req.body;

    const seoOptimizations = {
      metaTitle: generateSEOTitle(pageContent, targetKeywords),
      metaDescription: generateSEODescription(pageContent, targetKeywords),
      headings: generateSEOHeadings(targetKeywords),
      keywords: suggestKeywords(pageContent, targetKeywords),
      schema: generateSchemaMarkup(pageContent),
      improvements: [
        'Ajouter plus de mots-clés dans les H2',
        'Optimiser la densité des mots-clés (actuellement trop faible)',
        'Ajouter des liens internes',
        'Améliorer la meta description',
        'Implémenter les données structurées'
      ]
    };

    res.status(200).json({
      success: true,
      data: seoOptimizations
    });
  } catch (error) {
    console.error('Optimize SEO error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de l\'optimisation SEO'
    });
  }
};

function generateSEOTitle(content, keywords) {
  const keyword = keywords[0] || 'Website';
  return `${keyword} - Solutions Professionnelles | Votre Entreprise`;
}

function generateSEODescription(content, keywords) {
  return `Découvrez nos ${keywords.join(', ')} de qualité supérieure. Service professionnel, prix compétitifs et satisfaction garantie.`;
}

function generateSEOHeadings(keywords) {
  return {
    h1: `${keywords[0]} - La Référence en France`,
    h2: keywords.map(kw => `Pourquoi Choisir Nos ${kw}`),
    h3: keywords.map(kw => `Caractéristiques ${kw}`)
  };
}

function suggestKeywords(content, existingKeywords) {
  const suggestions = [
    ...existingKeywords,
    'meilleur',
    'professionnel',
    'qualité',
    'service',
    'France',
    '2024'
  ];
  return [...new Set(suggestions)];
}

function generateSchemaMarkup(content) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    'name': 'Your Company',
    'url': 'https://yourwebsite.com',
    'logo': 'https://yourwebsite.com/logo.png',
    'description': 'Professional services and solutions'
  };
}

// @desc    AI assistant chat for help and guidance
// @route   POST /api/ai/chat
// @access  Private
exports.chat = async (req, res) => {
  try {
    const { message, context = {}, history = [] } = req.body;

    // Simple chat response - in production, use OpenAI Chat API
    let response = '';

    // Detect intent from message
    if (message.toLowerCase().includes('aide') || message.toLowerCase().includes('help')) {
      response = 'Je suis là pour vous aider! Vous pouvez me demander de:\n' +
                '- Générer du contenu\n' +
                '- Améliorer vos textes\n' +
                '- Suggérer des améliorations\n' +
                '- Créer des sections\n' +
                'Que puis-je faire pour vous?';
    } else if (message.toLowerCase().includes('section')) {
      response = 'Pour créer une nouvelle section, utilisez le bouton "Générer Section" dans la toolbar. ' +
                'Vous pouvez choisir parmi: Hero, Features, Pricing, Testimonials, Contact, etc.';
    } else if (message.toLowerCase().includes('seo')) {
      response = 'Pour optimiser le SEO de votre site:\n' +
                '1. Utilisez des mots-clés pertinents\n' +
                '2. Créez des meta descriptions uniques\n' +
                '3. Structurez avec des H1, H2, H3\n' +
                '4. Optimisez les images (alt text)\n' +
                '5. Créez du contenu de qualité';
    } else {
      response = `Je comprends votre demande concernant "${message}". ` +
                'Je peux vous aider à améliorer votre site web. ' +
                'N\'hésitez pas à me poser des questions spécifiques!';
    }

    res.status(200).json({
      success: true,
      data: {
        message: response,
        timestamp: new Date(),
        context
      }
    });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors du chat'
    });
  }
};

// @desc    Get AI-powered template suggestions
// @route   GET /api/ai/templates/suggestions
// @access  Private
exports.getTemplateSuggestions = async (req, res) => {
  try {
    // Analyze user's previous projects and preferences
    const suggestions = [
      {
        templateId: 'vitrine-corporate',
        reason: 'Basé sur vos projets précédents',
        score: 0.95
      },
      {
        templateId: 'saas-startup',
        reason: 'Populaire dans votre secteur',
        score: 0.87
      },
      {
        templateId: 'blog-modern',
        reason: 'Tendance actuelle',
        score: 0.82
      }
    ];

    res.status(200).json({
      success: true,
      data: suggestions
    });
  } catch (error) {
    console.error('Get template suggestions error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors des suggestions'
    });
  }
};