import React from "react";
import { Link } from "react-router-dom";
import { GraduationCap, Github, Mail, Phone } from "lucide-react";

const Footer: React.FC = () => {
  return (
    <footer className="text-white bg-gray-900">
      <div className="px-4 py-12 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4 space-x-2">
              <GraduationCap className="w-8 h-8 text-primary-400" />
              <span className="text-xl font-bold">ERP Student Management</span>
            </div>
            <p className="max-w-md mb-4 text-gray-300">
              A modern, integrated student management system built for
              educational institutions. Streamlining operations from student
              enrollment to alumni engagement.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://github.com/heyvishusri"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 transition-colors hover:text-white"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="mailto:vkumar080@rku.ac.in.com"
                className="text-gray-400 transition-colors hover:text-white"
              >
                <Mail className="w-5 h-5" />
              </a>
              <a
                href="tel:+91 9546741465"
                className="text-gray-400 transition-colors hover:text-white"
              >
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/about-problem"
                  className="text-gray-300 transition-colors hover:text-white"
                >
                  About Problem
                </Link>
              </li>
              <li>
                <Link
                  to="/proposed-solution"
                  className="text-gray-300 transition-colors hover:text-white"
                >
                  Our Solution
                </Link>
              </li>
              <li>
                <Link
                  to="/features"
                  className="text-gray-300 transition-colors hover:text-white"
                >
                  Features
                </Link>
              </li>
              <li>
                <Link
                  to="/demo"
                  className="text-gray-300 transition-colors hover:text-white"
                >
                  Demo
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Contact</h3>
            <ul className="space-y-2 text-gray-300">
              <li>SIH Hackathon 2025</li>
              <li>Problem ID: SIH25103</li>
              <li>Guide: Janki Kansagra</li>
              <li>Assistant Prof. of RKU</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 mt-8 text-center text-gray-400 border-t border-gray-800">
          <p>
            &copy; 2025 ERP Student Management System. Built for SIH Hackathon
            2025.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
