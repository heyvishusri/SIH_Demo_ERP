import React from 'react';
import { motion } from 'framer-motion';
import { Users, Monitor, Server, Database, Cloud, Shield, Zap, Globe } from 'lucide-react';

const Architecture: React.FC = () => {
  const architectureLayers = [
    {
      icon: Users,
      title: 'Users',
      description: 'Students, Faculty, Staff, Alumni, Admin',
      color: 'bg-blue-500',
      details: [
        'Role-based access control',
        'Multi-device compatibility',
        'Intuitive user interface',
        'Real-time notifications'
      ]
    },
    {
      icon: Monitor,
      title: 'Client Layer',
      description: 'React Frontend Application',
      color: 'bg-green-500',
      details: [
        'Responsive web design',
        'Progressive Web App (PWA)',
        'State management with Redux',
        'Component-based architecture'
      ]
    },
    {
      icon: Server,
      title: 'Backend Services',
      description: 'Node.js API Server',
      color: 'bg-purple-500',
      details: [
        'RESTful API endpoints',
        'Authentication & authorization',
        'Business logic processing',
        'Microservices architecture'
      ]
    },
    {
      icon: Database,
      title: 'Database Layer',
      description: 'MongoDB with Redis Cache',
      color: 'bg-orange-500',
      details: [
        'NoSQL document storage',
        'In-memory caching',
        'Data replication',
        'Backup & recovery'
      ]
    },
    {
      icon: Cloud,
      title: 'Cloud Infrastructure',
      description: 'AWS/Azure Deployment',
      color: 'bg-indigo-500',
      details: [
        'Auto-scaling capabilities',
        'Load balancing',
        'CDN integration',
        'Monitoring & logging'
      ]
    }
  ];

  const techStack = [
    {
      category: 'Frontend',
      technologies: ['React 18', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'React Router']
    },
    {
      category: 'Backend',
      technologies: ['Node.js', 'Express.js', 'JWT Authentication', 'Socket.io', 'REST APIs']
    },
    {
      category: 'Database',
      technologies: ['MongoDB', 'Redis', 'Mongoose ODM', 'Data Validation', 'Indexing']
    },
    {
      category: 'Infrastructure',
      technologies: ['AWS/Azure', 'Docker', 'Kubernetes', 'CI/CD Pipeline', 'Monitoring']
    }
  ];

  const securityFeatures = [
    {
      icon: Shield,
      title: 'Data Encryption',
      description: 'End-to-end encryption for all sensitive data'
    },
    {
      icon: Zap,
      title: 'Authentication',
      description: 'Multi-factor authentication and JWT tokens'
    },
    {
      icon: Globe,
      title: 'Compliance',
      description: 'GDPR and FERPA compliance for educational data'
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
              <Server className="h-8 w-8 text-yellow-300" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              System Architecture
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
              A modern, scalable architecture built on the MERN stack with cloud-native principles 
              and enterprise-grade security.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Architecture Diagram */}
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
              Vertical Architecture Overview
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Clean, layered architecture designed for scalability, maintainability, and performance.
            </p>
          </motion.div>

          <motion.div 
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="space-y-6">
              {architectureLayers.map((layer, index) => (
                <motion.div
                  key={layer.title}
                  className="relative"
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  {/* Connection Line */}
                  {index < architectureLayers.length - 1 && (
                    <div className="absolute left-8 top-20 w-1 h-16 bg-gray-300 z-0"></div>
                  )}
                  
                  {/* Layer Card */}
                  <div className="relative bg-white rounded-xl shadow-lg border-2 border-gray-200 p-6 hover:shadow-xl transition-shadow duration-300">
                    <div className="flex items-center space-x-6">
                      <div className={`w-16 h-16 ${layer.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                        <layer.icon className="h-8 w-8 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">
                          {layer.title}
                        </h3>
                        <p className="text-lg text-gray-600 mb-4">
                          {layer.description}
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {layer.details.map((detail, detailIndex) => (
                            <div key={detailIndex} className="flex items-center space-x-2">
                              <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                              <span className="text-sm text-gray-700">{detail}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Technology Stack */}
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
              Technology Stack
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Modern, proven technologies chosen for performance, scalability, and developer experience.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {techStack.map((stack, index) => (
              <motion.div
                key={stack.category}
                className="card text-center hover:shadow-xl transition-shadow duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {stack.category}
                </h3>
                <div className="space-y-2">
                  {stack.technologies.map((tech, techIndex) => (
                    <div 
                      key={techIndex}
                      className="bg-gray-100 text-gray-700 px-3 py-2 rounded-lg text-sm font-medium"
                    >
                      {tech}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Security Features */}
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
              Security & Compliance
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Enterprise-grade security features to protect sensitive educational data.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {securityFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                className="card text-center hover:shadow-xl transition-shadow duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
                  <feature.icon className="h-8 w-8 text-red-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Scalability Features */}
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
              Scalability & Performance
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Built to handle growth from small institutions to large universities.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { number: '10K+', label: 'Concurrent Users' },
              { number: '99.9%', label: 'Uptime Guarantee' },
              { number: '<100ms', label: 'Response Time' },
              { number: 'Auto', label: 'Scaling' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="text-4xl md:text-5xl font-bold text-primary-400 mb-2">
                  {stat.number}
                </div>
                <p className="text-gray-300 text-sm">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Deployment Options */}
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
              Flexible Deployment Options
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Choose the deployment model that best fits your institution's needs and requirements.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Cloud Hosted',
                description: 'Fully managed cloud deployment with automatic updates and maintenance',
                features: ['AWS/Azure hosting', 'Automatic backups', '24/7 monitoring', 'Scalable infrastructure']
              },
              {
                title: 'On-Premise',
                description: 'Deploy on your own infrastructure with full control and customization',
                features: ['Full data control', 'Custom configurations', 'Internal security', 'Offline capabilities']
              },
              {
                title: 'Hybrid',
                description: 'Best of both worlds with cloud and on-premise components',
                features: ['Flexible architecture', 'Data sovereignty', 'Cloud scalability', 'Local processing']
              }
            ].map((option, index) => (
              <motion.div
                key={option.title}
                className="card hover:shadow-xl transition-shadow duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {option.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {option.description}
                </p>
                <ul className="space-y-2">
                  {option.features.map((feature, featureIndex) => (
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

      {/* Call to Action */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Ready to Experience Modern Architecture?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              See how our scalable, secure architecture can support your institution's growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/demo" 
                className="btn-primary inline-flex items-center justify-center space-x-2"
              >
                <span>Try Demo</span>
              </a>
              <a 
                href="/use-cases" 
                className="btn-secondary inline-flex items-center justify-center space-x-2"
              >
                <span>View Use Cases</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Architecture;
