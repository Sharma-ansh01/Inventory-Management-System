import React from 'react';
import { Warehouse, Users, Target, Award, Mail, Phone, MapPin, Package } from 'lucide-react';

const teamMembers = [
  {
    name: 'Ansh Sharma',
    role: 'CEO & Founder',
    image: 'https://i.pinimg.com/736x/de/6a/63/de6a630de3fc2222e9b409cf6d61225f.jpg',
    bio: 'Visionary leader with 15+ years in supply chain management'
  },
  {
    name: 'Priyanshu',
    role: 'CTO',
    image: 'https://i.pinimg.com/1200x/52/7f/06/527f06aca25cfe1ff6100ff2990a1272.jpg',
    bio: 'Technology expert specializing in inventory optimization systems'
  },
  {
    name: 'Abhinav Sharma',
    role: 'Head of Operations',
    image: 'https://i.pinimg.com/736x/1f/94/3d/1f943d5be4c55149ef83b544fbe6274f.jpg',
    bio: 'Operations specialist focused on process improvement and efficiency'
  },
  {
    name: 'Vaibhav',
    role: 'Lead Developer',
    image: 'https://i.pinimg.com/736x/51/e4/97/51e4976e8dfe919b2fc9b780b960b0a9.jpg',
    bio: 'Full-stack developer passionate about creating intuitive user experiences'
  }
];

const features = [
  {
    icon: Package,
    title: 'Smart Inventory Tracking',
    description: 'Real-time monitoring of stock levels with automated alerts and predictive analytics.'
  },
  {
    icon: Users,
    title: 'Seller Management',
    description: 'Comprehensive vendor management system with performance tracking and ratings.'
  },
  {
    icon: Target,
    title: 'Advanced Analytics',
    description: 'Detailed insights and reports to optimize your inventory and reduce costs.'
  },
  {
    icon: Award,
    title: 'Quality Assurance',
    description: 'Built-in quality controls and audit trails for complete transparency.'
  }
];

export function AboutPage() {
  return (
    <div className="p-6">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-600 to-purple-700 rounded-2xl p-8 text-white mb-8">
        <div className="flex items-center space-x-4 mb-6">
          <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center">
            <Warehouse className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-4xl font-bold">InventoryPro</h1>
            <p className="text-xl opacity-90">Next-Generation Inventory Management</p>
          </div>
        </div>
        <p className="text-lg leading-relaxed opacity-90 max-w-3xl">
          Revolutionizing inventory management with intelligent automation, real-time analytics, 
          and seamless integration. Built for modern businesses that demand efficiency and precision.
        </p>
      </div>

      {/* Mission & Vision */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Our Mission</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            To empower businesses with intelligent inventory management solutions that reduce waste, 
            optimize costs, and drive sustainable growth through data-driven insights and automation.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Our Vision</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            To become the global standard for inventory management, helping businesses of all sizes 
            achieve operational excellence through innovative technology and exceptional user experience.
          </p>
        </div>
      </div>

      {/* Features */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 text-center">Why Choose InventoryPro?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-200 transform hover:-translate-y-1 border border-gray-100 dark:border-gray-700">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                  <feature.icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">{feature.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Team */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 text-center">Meet Our Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamMembers.map((member, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-200 transform hover:-translate-y-1 border border-gray-100 dark:border-gray-700 text-center">
              <img
                src={member.image}
                alt={member.name}
                className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="font-semibold text-gray-800 dark:text-white mb-1">{member.name}</h3>
              <p className="text-blue-600 dark:text-blue-400 text-sm mb-3">{member.role}</p>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Contact */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 text-center">Get in Touch</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="flex flex-col items-center space-y-3">
            <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
              <Mail className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-white">Email Us</h3>
              <p className="text-gray-600 dark:text-gray-400">anshhumpy1234@gmail.com</p>
            </div>
          </div>

          <div className="flex flex-col items-center space-y-3">
            <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-lg">
              <Phone className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-white">Call Us</h3>
              <p className="text-gray-600 dark:text-gray-400">+91 9410405540</p>
            </div>
          </div>

          <div className="flex flex-col items-center space-y-3">
            <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
              <MapPin className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-white">Visit Us</h3>
              <p className="text-gray-600 dark:text-gray-400">PUSSGRC, Hoshiarpur</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}