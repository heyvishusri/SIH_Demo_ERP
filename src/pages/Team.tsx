import React from 'react';
import { motion } from 'framer-motion';
import { Users, Award, Github, Linkedin, Mail, MapPin, Calendar, Code, Database, Cloud } from 'lucide-react';

const Team: React.FC = () => {
  const teamMembers = [
    {
      name: 'Janki Kansagra',
      role: 'Project Guide',
      specialization: 'Technical Mentor & Advisor',
      description: 'Experienced software architect and mentor guiding the development of this innovative ERP solution.',
      skills: ['System Architecture', 'MERN Stack', 'Project Management', 'Technical Leadership'],
      avatar: '👨‍🏫',
      isGuide: true
    },
    {
      name: 'Development Team',
      role: 'Full Stack Developers',
      specialization: 'MERN Stack Specialists',
      description: 'Passionate developers building the next generation of educational management systems.',
      skills: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'TypeScript', 'Tailwind CSS'],
      avatar: '👨‍💻',
      isGuide: false
    }
  ];

  const hackathonInfo = [
    {
      icon: Award,
      title: 'Smart India Hackathon 2025',
      description: 'Participating in the premier hackathon for innovative solutions',
      details: 'Problem Statement ID: SIH25103'
    },
    {
      icon: Code,
      title: 'Technology Stack',
      description: 'Modern MERN stack with cloud-native architecture',
      details: 'React, Node.js, MongoDB, Express.js, TypeScript'
    },
    {
      icon: Database,
      title: 'Innovation Focus',
      description: 'Integrated student management with alumni engagement',
      details: 'First-of-its-kind comprehensive educational ERP'
    },
    {
      icon: Cloud,
      title: 'Scalable Solution',
      description: 'Built for institutions of all sizes',
      details: 'From small schools to large universities'
    }
  ];

  const projectHighlights = [
    {
      title: 'Problem-Solution Fit',
      description: 'Directly addresses critical gaps in existing educational ERP systems',
      impact: 'High market need'
    },
    {
      title: 'Technical Innovation',
      description: 'Modern MERN stack with cloud-native architecture and real-time features',
      impact: 'Cutting-edge technology'
    },
    {
      title: 'User-Centric Design',
      description: 'Intuitive interface designed for maximum adoption and satisfaction',
      impact: 'Superior UX'
    },
    {
      title: 'Scalable Architecture',
      description: 'Built to grow with institutions from startup to enterprise scale',
      impact: 'Future-proof solution'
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
              <Users className="h-8 w-8 text-yellow-300" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Our Team
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Meet the passionate team behind this innovative ERP solution, 
              guided by experienced mentors and driven by the vision of transforming education.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Members */}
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
              Team & Credits
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Dedicated professionals working together to create the future of educational management.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                className={`card hover:shadow-xl transition-shadow duration-300 ${member.isGuide ? 'border-2 border-primary-300' : ''}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                {member.isGuide && (
                  <div className="absolute -top-3 -right-3 bg-primary-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                    GUIDE
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <div className="text-6xl mb-4">{member.avatar}</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {member.name}
                  </h3>
                  <p className="text-lg text-primary-600 font-semibold mb-1">
                    {member.role}
                  </p>
                  <p className="text-gray-600 mb-4">
                    {member.specialization}
                  </p>
                </div>

                <p className="text-gray-700 mb-6 text-center">
                  {member.description}
                </p>

                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wide">
                    Key Skills & Expertise
                  </h4>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {member.skills.map((skill, skillIndex) => (
                      <span 
                        key={skillIndex}
                        className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex justify-center space-x-4">
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary-600 transition-colors">
                    <Github className="h-5 w-5" />
                  </a>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary-600 transition-colors">
                    <Linkedin className="h-5 w-5" />
                  </a>
                  <a href="mailto:contact@erpstudent.com" className="text-gray-400 hover:text-primary-600 transition-colors">
                    <Mail className="h-5 w-5" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Hackathon Information */}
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
              Smart India Hackathon 2025
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Participating in India's premier hackathon to solve real-world problems with innovative technology solutions.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {hackathonInfo.map((info, index) => (
              <motion.div
                key={info.title}
                className="card text-center hover:shadow-xl transition-shadow duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                  <info.icon className="h-8 w-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {info.title}
                </h3>
                <p className="text-gray-600 mb-3">
                  {info.description}
                </p>
                <div className="bg-primary-50 text-primary-800 text-sm font-medium px-3 py-1 rounded-full">
                  {info.details}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Highlights */}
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
              Project Highlights
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              What makes our solution stand out in the competitive hackathon environment.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projectHighlights.map((highlight, index) => (
              <motion.div
                key={highlight.title}
                className="card hover:shadow-xl transition-shadow duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {highlight.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {highlight.description}
                </p>
                <div className="inline-block bg-secondary-100 text-secondary-800 text-sm font-semibold px-3 py-1 rounded-full">
                  {highlight.impact}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Our Mission
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              To revolutionize educational management by creating an integrated, user-friendly, 
              and scalable ERP solution that empowers institutions to focus on what matters most - 
              providing quality education and building lasting relationships with their community.
            </p>
            <div className="flex items-center justify-center space-x-8 text-sm text-gray-400">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>India</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4" />
                <span>2025</span>
              </div>
              <div className="flex items-center space-x-2">
                <Award className="h-4 w-4" />
                <span>SIH 2025</span>
              </div>
            </div>
          </motion.div>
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
              Join Our Journey
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Experience the future of educational management with our innovative ERP solution.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/demo" 
                className="btn-primary inline-flex items-center justify-center space-x-2"
              >
                <span>Try Demo</span>
              </a>
              <a 
                href="/contact" 
                className="btn-secondary inline-flex items-center justify-center space-x-2"
              >
                <span>Contact Us</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Team;
