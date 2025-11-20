'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function HomePage() {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  if (!isClient) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-sm z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">W</span>
                </div>
                <span className="ml-2 text-xl font-bold text-gray-900">WOMS</span>
              </div>
            </div>

            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <a href="#features" className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors">Features</a>
                <a href="#pricing" className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors">Pricing</a>
                <a href="#testimonials" className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors">Testimonials</a>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Link 
                href="/auth/login" 
                className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors"
              >
                Sign In
              </Link>
              <Link 
                href="/auth/login" 
                className="bg-indigo-600 text-white hover:bg-indigo-700 px-4 py-2 rounded-md text-sm font-medium transition-colors shadow-sm hover:shadow-md"
              >
                Get Started Free
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-indigo-50 via-white to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Manage Orders Directly Through
              <span className="text-indigo-600 block mt-2"> WhatsApp</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Transform your WhatsApp conversations into organized orders. Streamline order processing, 
              inventory management, and customer communication all in one platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-4">
              <Link 
                href="/auth/login"
                className="bg-indigo-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-indigo-700 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Start Free Trial - 14 Days
              </Link>
              <button className="border border-gray-300 text-gray-700 px-8 py-4 rounded-lg text-lg font-semibold hover:border-gray-400 transition-colors hover:shadow-md">
                Watch Demo Video
              </button>
            </div>
            <p className="text-gray-500 text-sm">No credit card required • Setup in 5 minutes</p>
          </div>

          {/* Hero Dashboard Preview */}
          <div className="mt-16 max-w-6xl mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl p-2 border border-gray-100 transform hover:scale-[1.01] transition-transform">
              <div className="bg-gray-800 rounded-lg p-4 flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                <div className="w-3 h-3 bg-green-400 rounded-full"></div>
              </div>
              <div className="bg-gray-50 rounded-b-lg p-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Orders Widget */}
                  <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-gray-900">Recent Orders</h3>
                      <span className="text-sm text-green-600 bg-green-50 px-2 py-1 rounded">+12%</span>
                    </div>
                    <div className="space-y-3">
                      {[
                        { id: '#1234', amount: '$45.99' },
                        { id: '#1235', amount: '$32.50' },
                        { id: '#1236', amount: '$67.25' }
                      ].map((order, idx) => (
                        <div key={idx} className="flex items-center justify-between text-sm">
                          <span className="flex items-center">
                            <span className="mr-2">📦</span>
                            Order {order.id}
                          </span>
                          <span className="text-gray-500 font-medium">{order.amount}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Chat Widget */}
                  <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-gray-900">Active Chats</h3>
                      <span className="text-sm text-blue-600 bg-blue-50 px-2 py-1 rounded">3 new</span>
                    </div>
                    <div className="space-y-3">
                      {[
                        { phone: '+1 234-567-890', time: '2m ago' },
                        { phone: '+1 234-567-891', time: '5m ago' },
                        { phone: '+1 234-567-892', time: '8m ago' }
                      ].map((chat, idx) => (
                        <div key={idx} className="flex items-center justify-between text-sm">
                          <span className="flex items-center">
                            <span className="mr-2">💬</span>
                            {chat.phone}
                          </span>
                          <span className="text-gray-400 text-xs">{chat.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Analytics Widget */}
                  <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-gray-900">Today&apos;s Stats</h3>
                    </div>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center pb-2 border-b border-gray-100">
                        <span className="text-sm text-gray-600">Orders</span>
                        <span className="font-semibold text-gray-900">8</span>
                      </div>
                      <div className="flex justify-between items-center pb-2 border-b border-gray-100">
                        <span className="text-sm text-gray-600">Revenue</span>
                        <span className="font-semibold text-green-600">$367.92</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Customers</span>
                        <span className="font-semibold text-gray-900">12</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything You Need to Manage Orders
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From receiving orders on WhatsApp to shipping products - we handle it all
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-100">
                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl">{feature.icon}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600">Get started in just 3 simple steps</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-indigo-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  {index + 1}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Trusted by Businesses Worldwide
            </h2>
            <p className="text-xl text-gray-600">See what our customers have to say</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 border border-gray-200 hover:shadow-md transition-shadow">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
                    <span className="text-lg">{testimonial.emoji}</span>
                  </div>
                  <div className="ml-4">
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-gray-600 italic">&ldquo;{testimonial.quote}&rdquo;</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-xl text-gray-600">Start free, upgrade as you grow</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <div key={index} className={`rounded-2xl p-8 border-2 transition-all duration-300 hover:scale-105 ${
                plan.popular 
                  ? 'border-indigo-600 bg-white shadow-xl relative' 
                  : 'border-gray-200 bg-white shadow-md'
              }`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-indigo-600 text-white px-4 py-1 rounded-full text-sm font-medium shadow-lg">
                      Most Popular
                    </span>
                  </div>
                )}
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <p className="text-gray-600 mb-6">{plan.description}</p>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-gray-900">${plan.price}</span>
                  <span className="text-gray-600">/month</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center">
                      <span className="text-green-500 mr-2">✓</span>
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link 
                  href="/auth/login"
                  className={`w-full block text-center py-3 px-6 rounded-lg font-semibold transition-colors ${
                    plan.popular
                      ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md hover:shadow-lg'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  {plan.buttonText}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-indigo-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
            Join hundreds of businesses already managing orders through WhatsApp and growing their sales
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/auth/login"
              className="bg-white text-indigo-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Start Free Trial
            </Link>
            <button className="border border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-indigo-700 transition-colors hover:shadow-lg">
              Schedule a Demo
            </button>
          </div>
          <p className="text-indigo-200 mt-4 text-sm">14-day free trial • No credit card required</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">W</span>
                </div>
                <span className="ml-2 text-xl font-bold">WOMS</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Transform WhatsApp conversations into organized orders and grow your business efficiently.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-white">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Integrations</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-white">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-white">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Community</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Status</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 WOMS. All rights reserved. Built for modern businesses.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

// Data
const features = [
  {
    icon: '💬',
    title: 'WhatsApp Integration',
    description: 'Connect your WhatsApp Business account and start receiving orders directly from customer conversations in real-time.'
  },
  {
    icon: '📦',
    title: 'Order Management',
    description: 'Automatically convert messages into orders, track status, and manage fulfillment from one centralized dashboard.'
  },
  {
    icon: '📊',
    title: 'Real-time Analytics',
    description: 'Monitor sales performance, customer behavior, and business growth with comprehensive, easy-to-understand analytics.'
  },
  {
    icon: '🛍️',
    title: 'Product Catalog',
    description: 'Manage your inventory, update product information, and share catalogs directly through WhatsApp with customers.'
  },
  {
    icon: '🚚',
    title: 'Shipping Integration',
    description: 'Connect with popular shipping providers and automatically generate shipping labels and tracking information.'
  },
  {
    icon: '💳',
    title: 'Payment Processing',
    description: 'Accept payments directly through WhatsApp with integrated payment gateway support for seamless transactions.'
  }
]

const steps = [
  {
    title: 'Connect WhatsApp',
    description: 'Link your WhatsApp Business account in just a few clicks. No technical skills or coding required.'
  },
  {
    title: 'Set Up Your Products',
    description: 'Import your product catalog or create new products directly in our intuitive dashboard interface.'
  },
  {
    title: 'Start Receiving Orders',
    description: 'Share your business number and start converting conversations into orders automatically within minutes.'
  }
]

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Owner, Boutique Store',
    emoji: '👗',
    quote: 'WOMS tripled our order processing speed. We went from chaotic WhatsApp messages to organized orders overnight!'
  },
  {
    name: 'Mike Rodriguez',
    role: 'CEO, Food Delivery',
    emoji: '🍕',
    quote: 'The automation features saved us 20 hours per week. Our team can now focus on customer service instead of manual data entry.'
  },
  {
    name: 'Priya Patel',
    role: 'Founder, Handmade Crafts',
    emoji: '🎨',
    quote: 'As a small business, WOMS gave us the tools of a large enterprise at an affordable price. Game changer!'
  }
]

const pricingPlans = [
  {
    name: 'Starter',
    description: 'Perfect for small businesses and startups',
    price: '29',
    popular: false,
    features: [
      'Up to 100 orders/month',
      'Basic WhatsApp integration',
      'Order management dashboard',
      'Email support',
      'Basic analytics reports',
      '1 user account'
    ],
    buttonText: 'Get Started'
  },
  {
    name: 'Professional',
    description: 'Everything you need to grow your business',
    price: '79',
    popular: true,
    features: [
      'Up to 1000 orders/month',
      'Advanced WhatsApp features',
      'Product catalog management',
      'Priority email & chat support',
      'Advanced analytics dashboard',
      'Payment integration',
      'Up to 5 user accounts'
    ],
    buttonText: 'Start Free Trial'
  },
  {
    name: 'Enterprise',
    description: 'For scaling businesses and teams',
    price: '199',
    popular: false,
    features: [
      'Unlimited orders',
      'Custom integrations',
      'Dedicated account manager',
      '24/7 phone support',
      'Custom reporting & analytics',
      'Full API access',
      'Unlimited user accounts',
      'White-label options'
    ],
    buttonText: 'Contact Sales'
  }
]