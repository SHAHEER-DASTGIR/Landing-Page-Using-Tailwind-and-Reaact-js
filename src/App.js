import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Code, 
  Smartphone, 
  Search, 
  MessageSquare, 
  Headphones, 
  CreditCard,
  User,
  HelpCircle,
  Settings,
  LogOut,
  Star,
  Clock,
  ChevronDown,
  Sun,
  BarChart3,
  ShoppingCart,
  Briefcase,
  FileText,
  Newspaper,
  ShoppingBag
} from 'lucide-react';

export default function App() {
  const [selectedService, setSelectedService] = useState('Business Website');

  const services = [
    {
      id: 'landing-page',
      name: 'Landing Page',
      category: 'Web Development',
      delivery: '3-4 Business Days',
      price: '30,000 PKR',
      icon: <BarChart3 className="w-8 h-8 text-blue-500" />,
      bgColor: 'bg-blue-50'
    },
    {
      id: 'ecommerce',
      name: 'E-commerce Store (WooCommerce)',
      category: 'Web Development',
      delivery: '10-14 Business Days',
      price: '90,000 PKR',
      icon: <ShoppingCart className="w-8 h-8 text-green-500" />,
      bgColor: 'bg-green-50'
    },
    {
      id: 'business-website',
      name: 'Business Website',
      category: 'Web Development',
      delivery: '10-14 Business Days',
      price: '60,000 PKR',
      icon: <Briefcase className="w-8 h-8 text-purple-500" />,
      bgColor: 'bg-purple-50'
    },
    {
      id: 'portfolio',
      name: 'Professional Portfolio',
      category: 'Web Development',
      delivery: '7-10 Business Days',
      price: '35,000 PKR',
      icon: <FileText className="w-8 h-8 text-orange-500" />,
      bgColor: 'bg-orange-50'
    },
    {
      id: 'blog',
      name: 'Blog or News Website',
      category: 'Web Development',
      delivery: '7-10 Business Days',
      price: '45,000 PKR',
      icon: <Newspaper className="w-8 h-8 text-red-500" />,
      bgColor: 'bg-red-50'
    },
    {
      id: 'shopify',
      name: 'Shopify Store',
      category: 'Web Development',
      delivery: '7-10 Business Days',
      price: '100,000 PKR',
      icon: <ShoppingBag className="w-8 h-8 text-cyan-500" />,
      bgColor: 'bg-cyan-50'
    }
  ];

  const sidebarItems = [
    { icon: <LayoutDashboard className="w-5 h-5" />, label: 'Dashboard', active: false },
    { icon: <Code className="w-5 h-5" />, label: 'Web Development', active: true },
    { icon: <Smartphone className="w-5 h-5" />, label: 'App Development', active: false },
    { icon: <Search className="w-5 h-5" />, label: 'SEO Services', active: false },
    { icon: <MessageSquare className="w-5 h-5" />, label: 'SMM Services', active: false },
    { icon: <Headphones className="w-5 h-5" />, label: 'Technical Support', active: false },
    { icon: <CreditCard className="w-5 h-5" />, label: 'CRM', active: false }
  ];

  const bottomSidebarItems = [
    { icon: <User className="w-5 h-5" />, label: 'Profile' },
    { icon: <HelpCircle className="w-5 h-5" />, label: 'Help & Support' },
    { icon: <Settings className="w-5 h-5" />, label: 'Settings' },
    { icon: <LogOut className="w-5 h-5" />, label: 'Log Out' }
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b">
          <h1 className="text-2xl font-bold text-gray-800">VOREA</h1>
        </div>

        {/* Main Navigation */}
        <div className="flex-1 py-4">
          {sidebarItems.map((item, index) => (
            <div
              key={index}
              className={`flex items-center px-6 py-3 text-sm cursor-pointer transition-colors ${
                item.active 
                  ? 'bg-blue-50 text-blue-600 border-r-2 border-blue-600' 
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              {item.icon}
              <span className="ml-3">{item.label}</span>
            </div>
          ))}
        </div>

        {/* Bottom Navigation */}
        <div className="border-t py-4">
          {bottomSidebarItems.map((item, index) => (
            <div
              key={index}
              className="flex items-center px-6 py-3 text-sm text-gray-600 hover:bg-gray-50 cursor-pointer transition-colors"
            >
              {item.icon}
              <span className="ml-3">{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white shadow-sm p-6 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <span className="text-gray-500">Services</span>
            <span className="text-gray-300">/</span>
            <span className="text-gray-800 font-medium">Web Development</span>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">Sort by</span>
              <div className="flex items-center space-x-1 bg-teal-500 text-white px-3 py-1 rounded text-sm">
                <span>Recommendation</span>
                <ChevronDown className="w-4 h-4" />
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <div className="w-5 h-5 bg-red-500 rounded-sm flex items-center justify-center">
                <span className="text-white text-xs">🇺🇸</span>
              </div>
              <span className="text-sm">Eng (US)</span>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </div>
            
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
                M
              </div>
              <div>
                <div className="text-sm font-medium">Musfiq</div>
                <div className="text-xs text-gray-500">Admin</div>
              </div>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 p-6 flex gap-6">
          {/* Services List */}
          <div className="flex-1">
            <div className="grid gap-4">
              {services.map((service) => (
                <div
                  key={service.id}
                  className="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => setSelectedService(service.name)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className={`p-3 rounded-lg ${service.bgColor}`}>
                        {service.icon}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800 text-lg">{service.name}</h3>
                        <p className="text-gray-600 text-sm">{service.category}</p>
                        <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                          <div className="flex items-center space-x-1">
                            <Clock className="w-4 h-4" />
                            <span>Delivery in {service.delivery}</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-1 mt-1 text-sm text-gray-500">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span>{service.price} / Year</span>
                        </div>
                      </div>
                    </div>
                    <button className="bg-teal-500 hover:bg-teal-600 text-white px-6 py-2 rounded-lg font-medium transition-colors">
                      PLACE ORDER
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Service Details Panel */}
          <div className="w-80 bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-3 bg-yellow-100 rounded-lg">
                <Sun className="w-8 h-8 text-yellow-500" />
              </div>
              <div>
                <h2 className="font-bold text-xl text-gray-800">{selectedService}</h2>
                <p className="text-gray-600">Web Development</p>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex items-center justify-between">
                <span className="font-medium text-gray-800">60,000 PKR</span>
                <span className="text-gray-500">/ Year</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Clock className="w-4 h-4" />
                <span>Delivery in 10-14 Business Days</span>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="font-semibold text-gray-800 mb-3">Description</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Includes Hosting + Basic Domain + Ongoing Support Perfect for Small to Medium Businesses Establish your online presence with a professionally designed website that reflects your brand and engages with your audience. Ideal for businesses looking to showcase their services, engage customers and generate leads—all at one place.
              </p>
            </div>

            <div className="mb-6">
              <h3 className="font-semibold text-gray-800 mb-3">What's Included</h3>
              <div className="space-y-2">
                {[
                  'Design & Development',
                  'Contact & Engagement',
                  'SEO & Tracking',
                  'Hosting & Domain',
                  'Ongoing Support (for 12 months)'
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between text-sm">
                    <span className="text-gray-700">{item}</span>
                    <span className="text-green-500">+</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <h3 className="font-semibold text-gray-800 mb-3">Ideal For:</h3>
              <div className="space-y-1 text-sm text-gray-600">
                {[
                  'Small to Medium Businesses',
                  'Agencies',
                  'Clinics',
                  'Real Estate',
                  'Consultants',
                  'Freelancers'
                ].map((item, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <button className="w-full bg-teal-500 hover:bg-teal-600 text-white py-3 rounded-lg font-medium transition-colors">
              PLACE ORDER
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}