import React from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Users, BookOpen, GraduationCap, UserCheck, Settings, BarChart3, Cloud, Shield, Zap } from 'lucide-react';

const ProposedSolution: React.FC = () => {
  const coreModules = [
    {
      icon: Users,
      title: 'Student Module',
      description: 'Complete student lifecycle management from enrollment to graduation',
      features: ['Registration & Enrollment', 'Academic Records', 'Attendance Tracking', 'Grade Management']
    },
    {
      icon: BookOpen,
      title: 'Faculty Module',
      description: 'Comprehensive tools for faculty to manage courses and students',
      features: ['Course Management', 'Grade Entry', 'Attendance Marking', 'Student Communication']
    },
    {
      icon: UserCheck,
      title: 'Staff Module',
      description: 'Administrative tools for non-teaching staff operations',
      features: ['HR Management', 'Finance Tracking', 'Facility Management', 'Communication Hub']
    },
    {
      icon: GraduationCap,
      title: 'Alumni Module',
      description: 'Advanced alumni engagement and fundraising capabilities',
      features: ['Alumni Directory', 'Fundraising Campaigns', 'Mentorship Programs', 'Event Management']
    },
    {
      icon: Settings,
      title: 'Admin Module',
      description: 'Centralized administration and system configuration',
      features: ['User Management', 'System Configuration', 'Reports & Analytics', 'Security Controls']
    },
    {
      icon: BarChart3,
      title: 'Analytics Module',
      description: 'Real-time insights and predictive analytics for decision making',
      features: ['Performance Dashboards', 'Predictive Analytics', 'Custom Reports', 'Data Visualization']
    }
  ];

  const uniqueApproach = [
    {
      icon: Cloud,
      title: 'Cloud-First Architecture',
      description: 'Built for scalability and accessibility from day one'
    },
    {
      icon: Shield,
      title: 'Security by Design',
      description: 'Enterprise-grade security with educational data protection compliance'
    },
    {
      icon: Zap,
      title: 'Lightweight MVP',
      description: 'Quick deployment with essential features, expandable as needed'
    },
    {
      icon: Lightbulb,
      title: 'Open Source Foundation',
      description: 'Community-driven development with transparent, customizable code'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="gradient-bg text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 backdrop-blur-sm rounded-full mb-6">
              <Lightbulb className="h-8 w-8 text-yellow-300" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Our Proposed Solution
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
              A modern, integrated ERP system specifically designed for educational institutions, 
              built with the latest MERN stack technology and user-centric design principles.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Unique Approach Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Unique Approach
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              What sets our solution apart from existing ERP systems in the market.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {uniqueApproach.map((approach, index) => (
              <motion.div
                key={approach.title}
                className="card text-center hover:shadow-xl transition-shadow duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                  <approach.icon className="h-8 w-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {approach.title}
                </h3>
                <p className="text-gray-600">
                  {approach.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Modules Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Core System Modules
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Six integrated modules working together to provide comprehensive institutional management.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreModules.map((module, index) => (
              <motion.div
                key={module.title}
                className="card hover:shadow-xl transition-shadow duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <div className="flex items-center space-x-4 mb-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                      <module.icon className="h-6 w-6 text-primary-600" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    {module.title}
                  </h3>
                </div>
                <p className="text-gray-600 mb-4">
                  {module.description}
                </p>
                <ul className="space-y-2">
                  {module.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                      <span className="text-sm text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture Diagram Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              System Architecture Overview
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A modern, scalable architecture built on the MERN stack with cloud-native principles.
            </p>
          </motion.div>

          <motion.div 
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-2xl p-8 border-2 border-primary-200">
              <div className="space-y-6">
                {/* Frontend Layer */}
                <div className="text-center">
                  <div className="inline-block bg-white rounded-lg px-6 py-4 shadow-lg border-2 border-primary-300">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold text-sm">UI</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">React Frontend</h3>
                        <p className="text-sm text-gray-600">Responsive Web Application</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Arrow */}
                <div className="flex justify-center">
                  <div className="w-1 h-8 bg-primary-400 rounded"></div>
                </div>

                {/* API Layer */}
                <div className="text-center">
                  <div className="inline-block bg-white rounded-lg px-6 py-4 shadow-lg border-2 border-primary-300">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-secondary-600 rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold text-sm">API</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">Node.js Backend</h3>
                        <p className="text-sm text-gray-600">RESTful API & Authentication</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Arrow */}
                <div className="flex justify-center">
                  <div className="w-1 h-8 bg-primary-400 rounded"></div>
                </div>

                {/* Database Layer */}
                <div className="text-center">
                  <div className="inline-block bg-white rounded-lg px-6 py-4 shadow-lg border-2 border-primary-300">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold text-sm">DB</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">MongoDB Database</h3>
                        <p className="text-sm text-gray-600">Scalable NoSQL Storage</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Arrow */}
                <div className="flex justify-center">
                  <div className="w-1 h-8 bg-primary-400 rounded"></div>
                </div>

                {/* Cloud Layer */}
                <div className="text-center">
                  <div className="inline-block bg-white rounded-lg px-6 py-4 shadow-lg border-2 border-primary-300">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                        <Cloud className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">Cloud Infrastructure</h3>
                        <p className="text-sm text-gray-600">AWS/Azure Deployment Ready</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Key Benefits Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Our Solution Works
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Built with modern technology and educational best practices in mind.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Rapid Deployment',
                description: 'Get up and running in weeks, not months',
                stat: '75% faster implementation'
              },
              {
                title: 'Cost Effective',
                description: 'Significantly lower total cost of ownership',
                stat: '60% cost reduction'
              },
              {
                title: 'User Adoption',
                description: 'Intuitive design reduces training time',
                stat: '90% user satisfaction'
              }
            ].map((benefit, index) => (
              <motion.div
                key={benefit.title}
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="text-3xl md:text-4xl font-bold text-primary-400 mb-2">
                  {benefit.stat}
                </div>
                <h3 className="text-xl font-semibold mb-2">
                  {benefit.title}
                </h3>
                <p className="text-gray-300">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Ready to See It in Action?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Explore our interactive demo and see how our solution can transform your institution.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/demo" 
                className="btn-primary inline-flex items-center justify-center space-x-2"
              >
                <span>Try Demo</span>
              </a>
              <a 
                href="/features" 
                className="btn-secondary inline-flex items-center justify-center space-x-2"
              >
                <span>View Features</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ProposedSolution;
