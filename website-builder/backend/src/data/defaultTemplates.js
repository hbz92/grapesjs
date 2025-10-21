// Default templates data for initial seeding
exports.getDefaultTemplates = () => {
  return [
    // Site Vitrine Templates
    {
      name: 'vitrine-corporate',
      displayName: 'Corporate Professional',
      description: 'Template professionnel pour entreprises avec sections hero, services, équipe et contact',
      category: 'vitrine',
      thumbnail: '/templates/vitrine-corporate-thumb.jpg',
      features: ['Responsive', 'SEO Optimized', 'Contact Form', 'Team Section'],
      tags: ['corporate', 'professional', 'business', 'services'],
      isPremium: false,
      data: {
        assets: [],
        styles: [],
        pages: [{
          id: 'page-home',
          name: 'Accueil',
          frames: [{
            component: {
              type: 'wrapper',
              components: [
                // Hero Section
                {
                  type: 'section',
                  attributes: { class: 'hero-section bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20' },
                  components: [
                    {
                      type: 'container',
                      attributes: { class: 'container mx-auto px-4' },
                      components: [
                        {
                          type: 'text',
                          attributes: { class: 'text-5xl font-bold mb-4' },
                          components: [{ type: 'textnode', content: 'Bienvenue chez VotreEntreprise' }]
                        },
                        {
                          type: 'text',
                          attributes: { class: 'text-xl mb-8' },
                          components: [{ type: 'textnode', content: 'Solutions innovantes pour votre succès' }]
                        },
                        {
                          type: 'link',
                          attributes: { 
                            class: 'inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100',
                            href: '#contact'
                          },
                          components: [{ type: 'textnode', content: 'Nous Contacter' }]
                        }
                      ]
                    }
                  ]
                },
                // Services Section
                {
                  type: 'section',
                  attributes: { class: 'services-section py-16' },
                  components: [
                    {
                      type: 'container',
                      attributes: { class: 'container mx-auto px-4' },
                      components: [
                        {
                          type: 'text',
                          attributes: { class: 'text-3xl font-bold text-center mb-12' },
                          components: [{ type: 'textnode', content: 'Nos Services' }]
                        },
                        {
                          type: 'div',
                          attributes: { class: 'grid grid-cols-1 md:grid-cols-3 gap-8' },
                          components: [
                            // Service Card 1
                            {
                              type: 'div',
                              attributes: { class: 'service-card bg-white rounded-lg shadow-lg p-6' },
                              components: [
                                {
                                  type: 'text',
                                  attributes: { class: 'text-xl font-semibold mb-3' },
                                  components: [{ type: 'textnode', content: 'Conseil' }]
                                },
                                {
                                  type: 'text',
                                  attributes: { class: 'text-gray-600' },
                                  components: [{ type: 'textnode', content: 'Expertise et accompagnement personnalisé pour vos projets.' }]
                                }
                              ]
                            },
                            // Service Card 2
                            {
                              type: 'div',
                              attributes: { class: 'service-card bg-white rounded-lg shadow-lg p-6' },
                              components: [
                                {
                                  type: 'text',
                                  attributes: { class: 'text-xl font-semibold mb-3' },
                                  components: [{ type: 'textnode', content: 'Développement' }]
                                },
                                {
                                  type: 'text',
                                  attributes: { class: 'text-gray-600' },
                                  components: [{ type: 'textnode', content: 'Solutions sur mesure adaptées à vos besoins spécifiques.' }]
                                }
                              ]
                            },
                            // Service Card 3
                            {
                              type: 'div',
                              attributes: { class: 'service-card bg-white rounded-lg shadow-lg p-6' },
                              components: [
                                {
                                  type: 'text',
                                  attributes: { class: 'text-xl font-semibold mb-3' },
                                  components: [{ type: 'textnode', content: 'Support' }]
                                },
                                {
                                  type: 'text',
                                  attributes: { class: 'text-gray-600' },
                                  components: [{ type: 'textnode', content: 'Assistance continue et maintenance de vos solutions.' }]
                                }
                              ]
                            }
                          ]
                        }
                      ]
                    }
                  ]
                }
              ]
            },
            id: 'frame-home'
          }]
        }],
        blocks: []
      }
    },
    
    // Blog Template
    {
      name: 'blog-modern',
      displayName: 'Blog Moderne',
      description: 'Template de blog moderne avec grille d\'articles et sidebar',
      category: 'blog',
      thumbnail: '/templates/blog-modern-thumb.jpg',
      features: ['Article Grid', 'Sidebar', 'Categories', 'Search'],
      tags: ['blog', 'articles', 'news', 'content'],
      isPremium: false,
      data: {
        assets: [],
        styles: [],
        pages: [{
          id: 'page-blog',
          name: 'Blog',
          frames: [{
            component: {
              type: 'wrapper',
              components: [
                // Blog Header
                {
                  type: 'header',
                  attributes: { class: 'blog-header bg-gray-100 py-12' },
                  components: [
                    {
                      type: 'container',
                      attributes: { class: 'container mx-auto px-4' },
                      components: [
                        {
                          type: 'text',
                          attributes: { class: 'text-4xl font-bold text-center' },
                          components: [{ type: 'textnode', content: 'Notre Blog' }]
                        },
                        {
                          type: 'text',
                          attributes: { class: 'text-center text-gray-600 mt-2' },
                          components: [{ type: 'textnode', content: 'Découvrez nos derniers articles et actualités' }]
                        }
                      ]
                    }
                  ]
                },
                // Blog Content
                {
                  type: 'section',
                  attributes: { class: 'blog-content py-12' },
                  components: [
                    {
                      type: 'container',
                      attributes: { class: 'container mx-auto px-4' },
                      components: [
                        {
                          type: 'div',
                          attributes: { class: 'flex flex-wrap -mx-4' },
                          components: [
                            // Main Content
                            {
                              type: 'div',
                              attributes: { class: 'w-full lg:w-2/3 px-4' },
                              components: [
                                {
                                  type: 'div',
                                  attributes: { class: 'grid gap-6' },
                                  components: [
                                    // Article Card
                                    {
                                      type: 'article',
                                      attributes: { class: 'bg-white rounded-lg shadow-md overflow-hidden' },
                                      components: [
                                        {
                                          type: 'image',
                                          attributes: { 
                                            class: 'w-full h-48 object-cover',
                                            src: 'https://via.placeholder.com/800x400',
                                            alt: 'Article Image'
                                          }
                                        },
                                        {
                                          type: 'div',
                                          attributes: { class: 'p-6' },
                                          components: [
                                            {
                                              type: 'text',
                                              attributes: { class: 'text-2xl font-semibold mb-2' },
                                              components: [{ type: 'textnode', content: 'Titre de l\'Article' }]
                                            },
                                            {
                                              type: 'text',
                                              attributes: { class: 'text-gray-600 mb-4' },
                                              components: [{ type: 'textnode', content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.' }]
                                            },
                                            {
                                              type: 'link',
                                              attributes: { 
                                                class: 'text-blue-600 hover:underline',
                                                href: '#'
                                              },
                                              components: [{ type: 'textnode', content: 'Lire la suite →' }]
                                            }
                                          ]
                                        }
                                      ]
                                    }
                                  ]
                                }
                              ]
                            },
                            // Sidebar
                            {
                              type: 'aside',
                              attributes: { class: 'w-full lg:w-1/3 px-4 mt-8 lg:mt-0' },
                              components: [
                                {
                                  type: 'div',
                                  attributes: { class: 'bg-white rounded-lg shadow-md p-6' },
                                  components: [
                                    {
                                      type: 'text',
                                      attributes: { class: 'text-xl font-semibold mb-4' },
                                      components: [{ type: 'textnode', content: 'Catégories' }]
                                    },
                                    {
                                      type: 'ul',
                                      attributes: { class: 'space-y-2' },
                                      components: [
                                        {
                                          type: 'li',
                                          components: [
                                            {
                                              type: 'link',
                                              attributes: { class: 'text-gray-700 hover:text-blue-600', href: '#' },
                                              components: [{ type: 'textnode', content: 'Technologie' }]
                                            }
                                          ]
                                        },
                                        {
                                          type: 'li',
                                          components: [
                                            {
                                              type: 'link',
                                              attributes: { class: 'text-gray-700 hover:text-blue-600', href: '#' },
                                              components: [{ type: 'textnode', content: 'Business' }]
                                            }
                                          ]
                                        }
                                      ]
                                    }
                                  ]
                                }
                              ]
                            }
                          ]
                        }
                      ]
                    }
                  ]
                }
              ]
            },
            id: 'frame-blog'
          }]
        }],
        blocks: []
      }
    },

    // SaaS Landing Template
    {
      name: 'saas-startup',
      displayName: 'SaaS Startup',
      description: 'Landing page moderne pour startups SaaS avec pricing et features',
      category: 'saas',
      thumbnail: '/templates/saas-startup-thumb.jpg',
      features: ['Hero', 'Features', 'Pricing Table', 'CTA', 'Testimonials'],
      tags: ['saas', 'startup', 'landing', 'pricing'],
      isPremium: false,
      data: {
        assets: [],
        styles: [],
        pages: [{
          id: 'page-landing',
          name: 'Landing',
          frames: [{
            component: {
              type: 'wrapper',
              components: [
                // Hero Section
                {
                  type: 'section',
                  attributes: { class: 'hero bg-gradient-to-br from-purple-600 to-indigo-700 text-white py-20' },
                  components: [
                    {
                      type: 'container',
                      attributes: { class: 'container mx-auto px-4 text-center' },
                      components: [
                        {
                          type: 'text',
                          attributes: { class: 'text-5xl font-bold mb-4' },
                          components: [{ type: 'textnode', content: 'Votre Solution SaaS Innovante' }]
                        },
                        {
                          type: 'text',
                          attributes: { class: 'text-xl mb-8 opacity-90' },
                          components: [{ type: 'textnode', content: 'Automatisez, optimisez et développez votre entreprise' }]
                        },
                        {
                          type: 'div',
                          attributes: { class: 'flex justify-center gap-4' },
                          components: [
                            {
                              type: 'link',
                              attributes: { 
                                class: 'bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100',
                                href: '#'
                              },
                              components: [{ type: 'textnode', content: 'Essai Gratuit' }]
                            },
                            {
                              type: 'link',
                              attributes: { 
                                class: 'border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-purple-600',
                                href: '#'
                              },
                              components: [{ type: 'textnode', content: 'Voir la Démo' }]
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
                  attributes: { class: 'features py-16 bg-gray-50' },
                  components: [
                    {
                      type: 'container',
                      attributes: { class: 'container mx-auto px-4' },
                      components: [
                        {
                          type: 'text',
                          attributes: { class: 'text-3xl font-bold text-center mb-12' },
                          components: [{ type: 'textnode', content: 'Fonctionnalités Principales' }]
                        },
                        {
                          type: 'div',
                          attributes: { class: 'grid grid-cols-1 md:grid-cols-3 gap-8' },
                          components: [
                            {
                              type: 'div',
                              attributes: { class: 'text-center' },
                              components: [
                                {
                                  type: 'div',
                                  attributes: { class: 'w-16 h-16 bg-purple-100 rounded-full mx-auto mb-4 flex items-center justify-center' },
                                  components: [
                                    {
                                      type: 'text',
                                      attributes: { class: 'text-2xl' },
                                      components: [{ type: 'textnode', content: '🚀' }]
                                    }
                                  ]
                                },
                                {
                                  type: 'text',
                                  attributes: { class: 'text-xl font-semibold mb-2' },
                                  components: [{ type: 'textnode', content: 'Rapide' }]
                                },
                                {
                                  type: 'text',
                                  attributes: { class: 'text-gray-600' },
                                  components: [{ type: 'textnode', content: 'Performance optimale pour une expérience fluide' }]
                                }
                              ]
                            },
                            {
                              type: 'div',
                              attributes: { class: 'text-center' },
                              components: [
                                {
                                  type: 'div',
                                  attributes: { class: 'w-16 h-16 bg-purple-100 rounded-full mx-auto mb-4 flex items-center justify-center' },
                                  components: [
                                    {
                                      type: 'text',
                                      attributes: { class: 'text-2xl' },
                                      components: [{ type: 'textnode', content: '🔒' }]
                                    }
                                  ]
                                },
                                {
                                  type: 'text',
                                  attributes: { class: 'text-xl font-semibold mb-2' },
                                  components: [{ type: 'textnode', content: 'Sécurisé' }]
                                },
                                {
                                  type: 'text',
                                  attributes: { class: 'text-gray-600' },
                                  components: [{ type: 'textnode', content: 'Protection maximale de vos données' }]
                                }
                              ]
                            },
                            {
                              type: 'div',
                              attributes: { class: 'text-center' },
                              components: [
                                {
                                  type: 'div',
                                  attributes: { class: 'w-16 h-16 bg-purple-100 rounded-full mx-auto mb-4 flex items-center justify-center' },
                                  components: [
                                    {
                                      type: 'text',
                                      attributes: { class: 'text-2xl' },
                                      components: [{ type: 'textnode', content: '📈' }]
                                    }
                                  ]
                                },
                                {
                                  type: 'text',
                                  attributes: { class: 'text-xl font-semibold mb-2' },
                                  components: [{ type: 'textnode', content: 'Scalable' }]
                                },
                                {
                                  type: 'text',
                                  attributes: { class: 'text-gray-600' },
                                  components: [{ type: 'textnode', content: 'Évoluez avec vos besoins' }]
                                }
                              ]
                            }
                          ]
                        }
                      ]
                    }
                  ]
                },
                // Pricing Section
                {
                  type: 'section',
                  attributes: { class: 'pricing py-16' },
                  components: [
                    {
                      type: 'container',
                      attributes: { class: 'container mx-auto px-4' },
                      components: [
                        {
                          type: 'text',
                          attributes: { class: 'text-3xl font-bold text-center mb-12' },
                          components: [{ type: 'textnode', content: 'Tarifs Simples et Transparents' }]
                        },
                        {
                          type: 'div',
                          attributes: { class: 'grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto' },
                          components: [
                            // Starter Plan
                            {
                              type: 'div',
                              attributes: { class: 'bg-white rounded-lg shadow-lg p-8' },
                              components: [
                                {
                                  type: 'text',
                                  attributes: { class: 'text-xl font-semibold mb-4' },
                                  components: [{ type: 'textnode', content: 'Starter' }]
                                },
                                {
                                  type: 'text',
                                  attributes: { class: 'text-3xl font-bold mb-4' },
                                  components: [
                                    { type: 'textnode', content: '9€' },
                                    {
                                      type: 'span',
                                      attributes: { class: 'text-base font-normal text-gray-600' },
                                      components: [{ type: 'textnode', content: '/mois' }]
                                    }
                                  ]
                                },
                                {
                                  type: 'ul',
                                  attributes: { class: 'space-y-3 mb-6' },
                                  components: [
                                    {
                                      type: 'li',
                                      attributes: { class: 'flex items-center' },
                                      components: [
                                        {
                                          type: 'text',
                                          attributes: { class: 'text-green-500 mr-2' },
                                          components: [{ type: 'textnode', content: '✓' }]
                                        },
                                        { type: 'textnode', content: '3 projets' }
                                      ]
                                    },
                                    {
                                      type: 'li',
                                      attributes: { class: 'flex items-center' },
                                      components: [
                                        {
                                          type: 'text',
                                          attributes: { class: 'text-green-500 mr-2' },
                                          components: [{ type: 'textnode', content: '✓' }]
                                        },
                                        { type: 'textnode', content: 'Templates de base' }
                                      ]
                                    }
                                  ]
                                },
                                {
                                  type: 'link',
                                  attributes: { 
                                    class: 'block text-center bg-gray-100 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200',
                                    href: '#'
                                  },
                                  components: [{ type: 'textnode', content: 'Commencer' }]
                                }
                              ]
                            },
                            // Pro Plan (Featured)
                            {
                              type: 'div',
                              attributes: { class: 'bg-purple-600 text-white rounded-lg shadow-xl p-8 transform scale-105' },
                              components: [
                                {
                                  type: 'text',
                                  attributes: { class: 'text-xl font-semibold mb-4' },
                                  components: [{ type: 'textnode', content: 'Pro' }]
                                },
                                {
                                  type: 'text',
                                  attributes: { class: 'text-3xl font-bold mb-4' },
                                  components: [
                                    { type: 'textnode', content: '29€' },
                                    {
                                      type: 'span',
                                      attributes: { class: 'text-base font-normal opacity-90' },
                                      components: [{ type: 'textnode', content: '/mois' }]
                                    }
                                  ]
                                },
                                {
                                  type: 'ul',
                                  attributes: { class: 'space-y-3 mb-6' },
                                  components: [
                                    {
                                      type: 'li',
                                      attributes: { class: 'flex items-center' },
                                      components: [
                                        {
                                          type: 'text',
                                          attributes: { class: 'mr-2' },
                                          components: [{ type: 'textnode', content: '✓' }]
                                        },
                                        { type: 'textnode', content: 'Projets illimités' }
                                      ]
                                    },
                                    {
                                      type: 'li',
                                      attributes: { class: 'flex items-center' },
                                      components: [
                                        {
                                          type: 'text',
                                          attributes: { class: 'mr-2' },
                                          components: [{ type: 'textnode', content: '✓' }]
                                        },
                                        { type: 'textnode', content: 'Tous les templates' }
                                      ]
                                    },
                                    {
                                      type: 'li',
                                      attributes: { class: 'flex items-center' },
                                      components: [
                                        {
                                          type: 'text',
                                          attributes: { class: 'mr-2' },
                                          components: [{ type: 'textnode', content: '✓' }]
                                        },
                                        { type: 'textnode', content: 'Support prioritaire' }
                                      ]
                                    }
                                  ]
                                },
                                {
                                  type: 'link',
                                  attributes: { 
                                    class: 'block text-center bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100',
                                    href: '#'
                                  },
                                  components: [{ type: 'textnode', content: 'Essai Gratuit' }]
                                }
                              ]
                            },
                            // Business Plan
                            {
                              type: 'div',
                              attributes: { class: 'bg-white rounded-lg shadow-lg p-8' },
                              components: [
                                {
                                  type: 'text',
                                  attributes: { class: 'text-xl font-semibold mb-4' },
                                  components: [{ type: 'textnode', content: 'Business' }]
                                },
                                {
                                  type: 'text',
                                  attributes: { class: 'text-3xl font-bold mb-4' },
                                  components: [
                                    { type: 'textnode', content: '99€' },
                                    {
                                      type: 'span',
                                      attributes: { class: 'text-base font-normal text-gray-600' },
                                      components: [{ type: 'textnode', content: '/mois' }]
                                    }
                                  ]
                                },
                                {
                                  type: 'ul',
                                  attributes: { class: 'space-y-3 mb-6' },
                                  components: [
                                    {
                                      type: 'li',
                                      attributes: { class: 'flex items-center' },
                                      components: [
                                        {
                                          type: 'text',
                                          attributes: { class: 'text-green-500 mr-2' },
                                          components: [{ type: 'textnode', content: '✓' }]
                                        },
                                        { type: 'textnode', content: 'Tout du Pro' }
                                      ]
                                    },
                                    {
                                      type: 'li',
                                      attributes: { class: 'flex items-center' },
                                      components: [
                                        {
                                          type: 'text',
                                          attributes: { class: 'text-green-500 mr-2' },
                                          components: [{ type: 'textnode', content: '✓' }]
                                        },
                                        { type: 'textnode', content: 'API Access' }
                                      ]
                                    }
                                  ]
                                },
                                {
                                  type: 'link',
                                  attributes: { 
                                    class: 'block text-center bg-gray-100 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200',
                                    href: '#'
                                  },
                                  components: [{ type: 'textnode', content: 'Contact' }]
                                }
                              ]
                            }
                          ]
                        }
                      ]
                    }
                  ]
                }
              ]
            },
            id: 'frame-landing'
          }]
        }],
        blocks: []
      }
    },

    // E-commerce Template
    {
      name: 'ecommerce-fashion',
      displayName: 'E-commerce Fashion',
      description: 'Template e-commerce moderne pour boutique de mode',
      category: 'ecommerce',
      thumbnail: '/templates/ecommerce-fashion-thumb.jpg',
      features: ['Product Grid', 'Cart Preview', 'Categories', 'Filters'],
      tags: ['ecommerce', 'shop', 'fashion', 'products'],
      isPremium: true,
      price: 19,
      data: {
        assets: [],
        styles: [],
        pages: [{
          id: 'page-shop',
          name: 'Boutique',
          frames: [{
            component: {
              type: 'wrapper',
              components: [
                // Shop Header
                {
                  type: 'header',
                  attributes: { class: 'shop-header bg-black text-white py-4' },
                  components: [
                    {
                      type: 'container',
                      attributes: { class: 'container mx-auto px-4' },
                      components: [
                        {
                          type: 'div',
                          attributes: { class: 'flex justify-between items-center' },
                          components: [
                            {
                              type: 'text',
                              attributes: { class: 'text-2xl font-bold' },
                              components: [{ type: 'textnode', content: 'Fashion Store' }]
                            },
                            {
                              type: 'nav',
                              attributes: { class: 'flex space-x-6' },
                              components: [
                                {
                                  type: 'link',
                                  attributes: { class: 'hover:text-gray-300', href: '#' },
                                  components: [{ type: 'textnode', content: 'Femmes' }]
                                },
                                {
                                  type: 'link',
                                  attributes: { class: 'hover:text-gray-300', href: '#' },
                                  components: [{ type: 'textnode', content: 'Hommes' }]
                                },
                                {
                                  type: 'link',
                                  attributes: { class: 'hover:text-gray-300', href: '#' },
                                  components: [{ type: 'textnode', content: 'Accessoires' }]
                                }
                              ]
                            },
                            {
                              type: 'div',
                              attributes: { class: 'flex items-center space-x-4' },
                              components: [
                                {
                                  type: 'link',
                                  attributes: { class: 'hover:text-gray-300', href: '#' },
                                  components: [{ type: 'textnode', content: '🔍' }]
                                },
                                {
                                  type: 'link',
                                  attributes: { class: 'hover:text-gray-300', href: '#' },
                                  components: [{ type: 'textnode', content: '🛒 (0)' }]
                                }
                              ]
                            }
                          ]
                        }
                      ]
                    }
                  ]
                },
                // Hero Banner
                {
                  type: 'section',
                  attributes: { class: 'hero-banner relative h-96 bg-gray-200' },
                  components: [
                    {
                      type: 'image',
                      attributes: { 
                        class: 'w-full h-full object-cover',
                        src: 'https://via.placeholder.com/1920x400',
                        alt: 'Collection Banner'
                      }
                    },
                    {
                      type: 'div',
                      attributes: { class: 'absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center' },
                      components: [
                        {
                          type: 'div',
                          attributes: { class: 'text-center text-white' },
                          components: [
                            {
                              type: 'text',
                              attributes: { class: 'text-4xl font-bold mb-4' },
                              components: [{ type: 'textnode', content: 'Nouvelle Collection' }]
                            },
                            {
                              type: 'link',
                              attributes: { 
                                class: 'inline-block bg-white text-black px-8 py-3 rounded font-semibold hover:bg-gray-100',
                                href: '#'
                              },
                              components: [{ type: 'textnode', content: 'Découvrir' }]
                            }
                          ]
                        }
                      ]
                    }
                  ]
                },
                // Products Grid
                {
                  type: 'section',
                  attributes: { class: 'products py-12' },
                  components: [
                    {
                      type: 'container',
                      attributes: { class: 'container mx-auto px-4' },
                      components: [
                        {
                          type: 'div',
                          attributes: { class: 'flex flex-wrap -mx-4' },
                          components: [
                            // Filters Sidebar
                            {
                              type: 'aside',
                              attributes: { class: 'w-full md:w-1/4 px-4' },
                              components: [
                                {
                                  type: 'div',
                                  attributes: { class: 'bg-gray-100 rounded p-6' },
                                  components: [
                                    {
                                      type: 'text',
                                      attributes: { class: 'text-xl font-semibold mb-4' },
                                      components: [{ type: 'textnode', content: 'Filtres' }]
                                    },
                                    {
                                      type: 'div',
                                      attributes: { class: 'space-y-4' },
                                      components: [
                                        {
                                          type: 'div',
                                          components: [
                                            {
                                              type: 'text',
                                              attributes: { class: 'font-medium mb-2' },
                                              components: [{ type: 'textnode', content: 'Catégorie' }]
                                            },
                                            {
                                              type: 'select',
                                              attributes: { class: 'w-full p-2 border rounded' },
                                              components: [
                                                {
                                                  type: 'option',
                                                  components: [{ type: 'textnode', content: 'Toutes' }]
                                                },
                                                {
                                                  type: 'option',
                                                  components: [{ type: 'textnode', content: 'Robes' }]
                                                },
                                                {
                                                  type: 'option',
                                                  components: [{ type: 'textnode', content: 'Pantalons' }]
                                                }
                                              ]
                                            }
                                          ]
                                        }
                                      ]
                                    }
                                  ]
                                }
                              ]
                            },
                            // Products Grid
                            {
                              type: 'div',
                              attributes: { class: 'w-full md:w-3/4 px-4' },
                              components: [
                                {
                                  type: 'div',
                                  attributes: { class: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6' },
                                  components: [
                                    // Product Card
                                    {
                                      type: 'div',
                                      attributes: { class: 'product-card bg-white rounded-lg shadow hover:shadow-lg transition-shadow' },
                                      components: [
                                        {
                                          type: 'image',
                                          attributes: { 
                                            class: 'w-full h-64 object-cover rounded-t-lg',
                                            src: 'https://via.placeholder.com/300x400',
                                            alt: 'Product'
                                          }
                                        },
                                        {
                                          type: 'div',
                                          attributes: { class: 'p-4' },
                                          components: [
                                            {
                                              type: 'text',
                                              attributes: { class: 'font-semibold mb-2' },
                                              components: [{ type: 'textnode', content: 'Nom du Produit' }]
                                            },
                                            {
                                              type: 'text',
                                              attributes: { class: 'text-gray-600 mb-2' },
                                              components: [{ type: 'textnode', content: '29,99€' }]
                                            },
                                            {
                                              type: 'button',
                                              attributes: { class: 'w-full bg-black text-white py-2 rounded hover:bg-gray-800' },
                                              components: [{ type: 'textnode', content: 'Ajouter au panier' }]
                                            }
                                          ]
                                        }
                                      ]
                                    }
                                  ]
                                }
                              ]
                            }
                          ]
                        }
                      ]
                    }
                  ]
                }
              ]
            },
            id: 'frame-shop'
          }]
        }],
        blocks: []
      }
    }
  ];
};