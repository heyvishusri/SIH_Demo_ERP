import React from 'react';
import { motion } from 'framer-motion';
import { UserPlus, BookOpen, Heart, ArrowRight, Users, GraduationCap, DollarSign, BarChart3 } from 'lucide-react';

const UseCases: React.FC = () => {
  const useCases = [
    {
      title: 'Student Registration & Course Enrollment',
      icon: UserPlus,
      color: 'bg-blue-500',
      steps: [
        {
          step: 1,
          title: 'Student Registration',
          description: 'New student fills out online registration form with personal and academic details',
          mockup: '📝 Registration Form'
        },
        {
          step: 2,
          title: 'Document Verification',
          description: 'System automatically validates documents and creates student profile',
          mockup: '✅ Auto Verification'
        },
        {
          step: 3,
          title: 'Course Selection',
          description: 'Student browses available courses and selects their program',
          mockup: '📚 Course Catalog'
        },
        {
          step: 4,
          title: 'Enrollment Confirmation',
          description: 'System generates enrollment confirmation and student ID',
          mockup: '🎓 Student Portal'
        }
      ]
    },
    {
      title: 'Alumni Donation & Impact Tracking',
      icon: Heart,
      color: 'bg-red-500',
      steps: [
        {
          step: 1,
          title: 'Alumni Login',
          description: 'Alumni accesses their personalized portal with donation history',
          mockup: '👤 Alumni Dashboard'
        },
        {
          step: 2,
          title: 'Campaign Selection',
          description: 'Browse current fundraising campaigns and select cause to support',
          mockup: '💝 Campaign Gallery'
        },
        {
          step: 3,
          title: 'Donation Process',
          description: 'Secure payment processing with multiple payment options',
          mockup: '💳 Payment Gateway'
        },
        {
          step: 4,
          title: 'Impact Tracking',
          description: 'Real-time updates on how donations are being used and their impact',
          mockup: '📊 Impact Dashboard'
        }
      ]
    },
    {
      title: 'Faculty Result Entry & Analytics',
      icon: BookOpen,
      color: 'bg-green-500',
      steps: [
        {
          step: 1,
          title: 'Faculty Login',
          description: 'Faculty accesses their dashboard with assigned courses and students',
          mockup: '👨‍🏫 Faculty Portal'
        },
        {
          step: 2,
          title: 'Grade Entry',
          description: 'Enter student grades and feedback for assignments and exams',
          mockup: '📝 Grade Entry Form'
        },
        {
          step: 3,
          title: 'Analytics Review',
          description: 'View class performance analytics and student progress trends',
          mockup: '📈 Performance Analytics'
        },
        {
          step: 4,
          title: 'Report Generation',
          description: 'Generate comprehensive reports for administration and parents',
          mockup: '📋 Automated Reports'
        }
      ]
    }
  ];

  const benefits = [
    {
      icon: Users,
      title: 'Improved User Experience',
      description: 'Streamlined workflows reduce time and effort for all stakeholders'
    },
    {
      icon: BarChart3,
      title: 'Data-Driven Decisions',
      description: 'Real-time analytics enable informed decision making'
    },
    {
      icon: DollarSign,
      title: 'Cost Efficiency',
      description: 'Automated processes reduce administrative overhead'
    },
    {
      icon: GraduationCap,
      title: 'Enhanced Engagement',
      description: 'Better communication and engagement across all user groups'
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
              <BookOpen className="h-8 w-8 text-yellow-300" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Use Case Scenarios
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Real-world scenarios showing how our system transforms daily operations 
              for students, faculty, staff, and alumni.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Use Case Scenarios */}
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
              Storyboard Scenarios
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Interactive workflows that demonstrate the system's capabilities in real-world situations.
            </p>
          </motion.div>

          {useCases.map((useCase, useCaseIndex) => (
            <motion.div
              key={useCase.title}
              className="mb-20"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: useCaseIndex * 0.2 }}
              viewport={{ once: true }}
            >
              {/* Use Case Header */}
              <div className="text-center mb-12">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full shadow-lg mb-4">
                  <useCase.icon className={`h-8 w-8 ${useCase.color.replace('bg-', 'text-')}`} />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                  {useCase.title}
                </h3>
                <div className="w-24 h-1 bg-primary-500 mx-auto rounded"></div>
              </div>

              {/* Steps Flow */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {useCase.steps.map((step, stepIndex) => (
                  <motion.div
                    key={step.step}
                    className="relative"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: stepIndex * 0.1 }}
                    viewport={{ once: true }}
                  >
                    {/* Connection Arrow */}
                    {stepIndex < useCase.steps.length - 1 && (
                      <div className="hidden lg:block absolute top-8 left-full w-6 h-0.5 bg-primary-300 z-10">
                        <ArrowRight className="absolute -right-1 -top-2 h-4 w-4 text-primary-300" />
                      </div>
                    )}

                    {/* Step Card */}
                    <div className="card hover:shadow-xl transition-shadow duration-300 text-center">
                      {/* Step Number */}
                      <div className={`inline-flex items-center justify-center w-12 h-12 ${useCase.color} rounded-full text-white font-bold text-lg mb-4`}>
                        {step.step}
                      </div>

                      {/* Mockup Placeholder */}
                      <div className="bg-gray-100 rounded-lg p-4 mb-4 min-h-[80px] flex items-center justify-center">
                        <span className="text-2xl">{step.mockup}</span>
                      </div>

                      <h4 className="text-lg font-semibold text-gray-900 mb-2">
                        {step.title}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Benefits Section */}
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
              Key Benefits
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              How these use cases translate into real value for your institution.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                className="card text-center hover:shadow-xl transition-shadow duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                  <benefit.icon className="h-8 w-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-gray-600">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Demo Section */}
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
              Experience It Yourself
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Try our interactive demo to see these use cases in action.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Student Portal',
                description: 'Experience the student registration and course enrollment process',
                button: 'Try Student Demo',
                link: '/demo#student'
              },
              {
                title: 'Faculty Dashboard',
                description: 'Explore grade entry and analytics features',
                button: 'Try Faculty Demo',
                link: '/demo#faculty'
              },
              {
                title: 'Alumni Portal',
                description: 'See how alumni engagement and donations work',
                button: 'Try Alumni Demo',
                link: '/demo#alumni'
              }
            ].map((demo, index) => (
              <motion.div
                key={demo.title}
                className="card text-center hover:shadow-xl transition-shadow duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {demo.title}
                </h3>
                <p className="text-gray-600 mb-6">
                  {demo.description}
                </p>
                <a 
                  href={demo.link}
                  className="btn-primary inline-flex items-center space-x-2"
                >
                  <span>{demo.button}</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 gradient-bg text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Transform Your Workflows?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              See how our system can streamline your institution's daily operations 
              and improve the experience for everyone.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/demo" 
                className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors duration-200"
              >
                Try Interactive Demo
              </a>
              <a 
                href="/impact" 
                className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-colors duration-200"
              >
                View Impact
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default UseCases;
