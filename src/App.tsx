import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from './components/Header';
import Footer from './components/Footer';
import LandingPage from './pages/LandingPage';
import AboutProblem from './pages/AboutProblem';
import ProposedSolution from './pages/ProposedSolution';
import Features from './pages/Features';
import Architecture from './pages/Architecture';
import UseCases from './pages/UseCases';
import DemoForms from './pages/DemoForms';
import Impact from './pages/Impact';
import Team from './pages/Team';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        <motion.main 
          className="flex-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/about-problem" element={<AboutProblem />} />
            <Route path="/proposed-solution" element={<ProposedSolution />} />
            <Route path="/features" element={<Features />} />
            <Route path="/architecture" element={<Architecture />} />
            <Route path="/use-cases" element={<UseCases />} />
            <Route path="/demo" element={<DemoForms />} />
            <Route path="/impact" element={<Impact />} />
            <Route path="/team" element={<Team />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </motion.main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
