import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Users, Database, DollarSign, Clock, Shield, BarChart3 } from 'lucide-react';

const AboutProblem: React.FC = () => {
  const painPoints = [
    {
      icon: Users,
      title: 'Fragmented User Experience',
      description: 'Students, faculty, and staff use multiple disconnected systems, leading to confusion and inefficiency.',
      impact: 'High user frustration and training costs'
    },
    {
      icon: Database,
      title: 'Data Silos',
      description: 'Critical information is scattered across different platforms, making it difficult to get a complete picture.',
      impact: 'Poor decision-making and missed opportunities'
    },
    {
      icon: DollarSign,
      title: 'High Implementation Costs',
      description: 'Existing ERP solutions require significant upfront investment and ongoing maintenance fees.',
      impact: 'Budget constraints for smaller institutions'
    },
    {
      icon: Clock,
      title: 'Complex Setup & Maintenance',
      description: 'Current systems require extensive IT expertise and long implementation timelines.',
      impact: 'Delayed deployment and increased operational costs'
    },
    {
      icon: Shield,
      title: 'Security Concerns',
      description: 'Many solutions lack modern security features and compliance with educational data protection standards.',
      impact: 'Risk of data breaches and regulatory violations'
    },
    {
      icon: BarChart3,
      title: 'Limited Analytics',
      description: 'Insufficient reporting and analytics capabilities for data-driven decision making.',
      impact: 'Missed insights for institutional improvement'
    }
  ];

  const currentSystems = [
    {
      name: 'ERPNext',
      issues: [
        'Generic ERP not tailored for education',
        'Complex setup and configuration',
        'Limited student lifecycle management',
        'No built-in alumni engagement'
      ]
    },
    {
      name: 'Fedena',
      issues: [
        'Outdated technology stack',
        'Limited customization options',
        'Poor mobile experience',
        'Inadequate reporting capabilities'
      ]
    },
    {
      name: 'Almabase',
      issues: [
        'Focuses only on alumni management',
        'No integration with academic systems',
        'Expensive for comprehensive use',
        'Limited scalability options'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-6">
              <AlertTriangle className="h-8 w-8 text-red-600" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              The Problem We're Solving
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Educational institutions face significant challenges with current ERP solutions. 
              Our research reveals critical gaps that hinder effective student management and institutional growth.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pain Points Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Critical Pain Points
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              These challenges affect institutions of all sizes and impact their ability to serve students effectively.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {painPoints.map((point, index) => (
              <motion.div
                key={point.title}
                className="card hover:shadow-xl transition-shadow duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <div className="flex items-center space-x-4 mb-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                      <point.icon className="h-6 w-6 text-red-600" />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {point.title}
                  </h3>
                </div>
                <p className="text-gray-600 mb-4">
                  {point.description}
                </p>
                <div className="bg-red-50 border-l-4 border-red-400 p-3 rounded">
                  <p className="text-sm text-red-700 font-medium">
                    Impact: {point.impact}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Current Systems Analysis */}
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
              Why Current Solutions Fall Short
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A detailed analysis of existing ERP systems reveals significant limitations for educational institutions.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {currentSystems.map((system, index) => (
              <motion.div
                key={system.name}
                className="card border-2 border-gray-200 hover:border-red-300 transition-colors duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {system.name}
                  </h3>
                  <div className="w-16 h-1 bg-red-500 mx-auto rounded"></div>
                </div>
                
                <ul className="space-y-3">
                  {system.issues.map((issue, issueIndex) => (
                    <li key={issueIndex} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700 text-sm">{issue}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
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
              The Impact of These Problems
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              These challenges have real consequences for educational institutions and their stakeholders.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { number: '73%', label: 'of institutions report data integration issues' },
              { number: '45%', label: 'higher implementation costs than budgeted' },
              { number: '8+ months', label: 'average time to full deployment' },
              { number: '60%', label: 'of users require extensive training' }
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
              Ready for a Better Solution?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Our integrated approach addresses all these challenges with a modern, 
              user-friendly platform designed specifically for educational institutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/proposed-solution" 
                className="btn-primary inline-flex items-center justify-center space-x-2"
              >
                <span>See Our Solution</span>
              </a>
              <a 
                href="/demo" 
                className="btn-secondary inline-flex items-center justify-center space-x-2"
              >
                <span>Try Demo</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AboutProblem;
