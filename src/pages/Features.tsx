import React from 'react';
import { motion } from 'framer-motion';
import { Check, X, Star, Users, BookOpen, GraduationCap, UserCheck, Settings, BarChart3, Heart, Zap, Shield, Cloud } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: Users,
      title: 'Student Management',
      description: 'Complete student lifecycle from enrollment to graduation',
      details: [
        'Student registration and enrollment',
        'Academic record management',
        'Attendance tracking and reporting',
        'Grade management and transcripts',
        'Student portal with self-service options'
      ]
    },
    {
      icon: BookOpen,
      title: 'Faculty Management',
      description: 'Comprehensive tools for faculty and course management',
      details: [
        'Course creation and management',
        'Grade entry and assessment tools',
        'Attendance marking system',
        'Student communication hub',
        'Performance analytics dashboard'
      ]
    },
    {
      icon: UserCheck,
      title: 'Staff Management',
      description: 'Administrative tools for non-teaching staff',
      details: [
        'HR management and payroll',
        'Finance tracking and budgeting',
        'Facility and resource management',
        'Communication and collaboration tools',
        'Task and workflow management'
      ]
    },
    {
      icon: GraduationCap,
      title: 'Alumni Engagement',
      description: 'Advanced alumni relationship management',
      details: [
        'Alumni directory and networking',
        'Fundraising campaign management',
        'Mentorship program coordination',
        'Event management and RSVP',
        'Impact tracking and reporting'
      ]
    },
    {
      icon: Settings,
      title: 'Administration',
      description: 'Centralized system administration and configuration',
      details: [
        'User role and permission management',
        'System configuration and customization',
        'Data backup and recovery',
        'Security and compliance controls',
        'Integration with external systems'
      ]
    },
    {
      icon: BarChart3,
      title: 'Analytics & Reporting',
      description: 'Real-time insights and predictive analytics',
      details: [
        'Interactive dashboards and KPIs',
        'Custom report generation',
        'Predictive analytics for student success',
        'Financial reporting and forecasting',
        'Data visualization and export options'
      ]
    }
  ];

  const uniqueDifferentiators = [
    {
      icon: Heart,
      title: 'Alumni Fundraising',
      description: 'Built-in fundraising tools with impact tracking',
      highlight: 'Unique in the market'
    },
    {
      icon: Zap,
      title: 'Lightweight MVP',
      description: 'Quick deployment with essential features',
      highlight: 'Fastest to market'
    },
    {
      icon: Shield,
      title: 'Open Source',
      description: 'Transparent, customizable, and community-driven',
      highlight: 'No vendor lock-in'
    },
    {
      icon: Cloud,
      title: 'Cloud-Ready',
      description: 'Modern architecture built for scalability',
      highlight: 'Future-proof design'
    }
  ];

  const comparisonData = [
    {
      feature: 'Student Management',
      ourSolution: true,
      erpnext: true,
      fedena: true,
      almabase: false
    },
    {
      feature: 'Faculty Management',
      ourSolution: true,
      erpnext: true,
      fedena: true,
      almabase: false
    },
    {
      feature: 'Staff Management',
      ourSolution: true,
      erpnext: true,
      fedena: true,
      almabase: false
    },
    {
      feature: 'Alumni Engagement',
      ourSolution: true,
      erpnext: false,
      fedena: false,
      almabase: true
    },
    {
      feature: 'Fundraising Tools',
      ourSolution: true,
      erpnext: false,
      fedena: false,
      almabase: true
    },
    {
      feature: 'Real-time Analytics',
      ourSolution: true,
      erpnext: false,
      fedena: false,
      almabase: false
    },
    {
      feature: 'Mobile Responsive',
      ourSolution: true,
      erpnext: false,
      fedena: false,
      almabase: true
    },
    {
      feature: 'Cloud Deployment',
      ourSolution: true,
      erpnext: true,
      fedena: false,
      almabase: true
    },
    {
      feature: 'Open Source',
      ourSolution: true,
      erpnext: true,
      fedena: false,
      almabase: false
    },
    {
      feature: 'Quick Setup',
      ourSolution: true,
      erpnext: false,
      fedena: false,
      almabase: true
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
              <Star className="h-8 w-8 text-yellow-300" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Comprehensive Features
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Everything you need to manage your educational institution efficiently, 
              with unique differentiators that set us apart from the competition.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Core Features Section */}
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
              Core System Features
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Six integrated modules working together to provide comprehensive institutional management.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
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
                      <feature.icon className="h-6 w-6 text-primary-600" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {feature.description}
                    </p>
                  </div>
                </div>
                <ul className="space-y-2">
                  {feature.details.map((detail, detailIndex) => (
                    <li key={detailIndex} className="flex items-center space-x-2">
                      <Check className="h-4 w-4 text-green-500 flex-shrink-0" />
                      <span className="text-sm text-gray-700">{detail}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Unique Differentiators */}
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
              Unique Differentiators
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              What makes our solution stand out from existing ERP systems in the market.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {uniqueDifferentiators.map((differentiator, index) => (
              <motion.div
                key={differentiator.title}
                className="card text-center hover:shadow-xl transition-shadow duration-300 border-2 border-primary-200"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full mb-4">
                  <differentiator.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {differentiator.title}
                </h3>
                <p className="text-gray-600 mb-3">
                  {differentiator.description}
                </p>
                <div className="inline-block bg-primary-100 text-primary-800 text-xs font-semibold px-3 py-1 rounded-full">
                  {differentiator.highlight}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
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
              Feature Comparison
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              See how our solution compares to existing ERP systems in the market.
            </p>
          </motion.div>

          <motion.div 
            className="overflow-x-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="min-w-full bg-white rounded-xl shadow-lg overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Feature
                    </th>
                    <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Our Solution
                    </th>
                    <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                      ERPNext
                    </th>
                    <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Fedena
                    </th>
                    <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Almabase
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {comparisonData.map((row, index) => (
                    <tr key={row.feature} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {row.feature}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-center">
                        {row.ourSolution ? (
                          <Check className="h-5 w-5 text-green-500 mx-auto" />
                        ) : (
                          <X className="h-5 w-5 text-red-500 mx-auto" />
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-center">
                        {row.erpnext ? (
                          <Check className="h-5 w-5 text-green-500 mx-auto" />
                        ) : (
                          <X className="h-5 w-5 text-red-500 mx-auto" />
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-center">
                        {row.fedena ? (
                          <Check className="h-5 w-5 text-green-500 mx-auto" />
                        ) : (
                          <X className="h-5 w-5 text-red-500 mx-auto" />
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-center">
                        {row.almabase ? (
                          <Check className="h-5 w-5 text-green-500 mx-auto" />
                        ) : (
                          <X className="h-5 w-5 text-red-500 mx-auto" />
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Key Benefits Summary */}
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
              Why Choose Our Solution?
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              The only comprehensive ERP solution designed specifically for educational institutions.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Complete Integration',
                description: 'All modules work together seamlessly',
                icon: '🔗'
              },
              {
                title: 'Modern Technology',
                description: 'Built with latest MERN stack',
                icon: '⚡'
              },
              {
                title: 'Educational Focus',
                description: 'Designed specifically for institutions',
                icon: '🎓'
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
                <div className="text-4xl mb-4">{benefit.icon}</div>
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
              Experience the Difference
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              See how our comprehensive feature set can transform your institution's operations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/demo" 
                className="btn-primary inline-flex items-center justify-center space-x-2"
              >
                <span>Try Demo</span>
              </a>
              <a 
                href="/architecture" 
                className="btn-secondary inline-flex items-center justify-center space-x-2"
              >
                <span>View Architecture</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Features;
