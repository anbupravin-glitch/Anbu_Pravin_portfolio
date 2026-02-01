import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useInView } from 'framer-motion';
import { 
  Menu, X, Github, Linkedin, Mail, Phone, Download, ChevronRight, 
  Code, Briefcase, GraduationCap, Trophy, ExternalLink, 
  Sparkles, ArrowUpRight, Clock, Calendar
} from 'lucide-react';

// Spotlight Card Component - Subtle mouse-follow gradient effect
const SpotlightCard = ({ children, className = "" }) => {
  const divRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`spotlight-card ${className}`}
    >
      <div
        className="spotlight-gradient"
        style={{
          opacity,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(100, 200, 255, 0.06), transparent 40%)`,
        }}
      />
      {children}
    </div>
  );
};

// Animated Number Counter
const AnimatedNumber = ({ value, suffix = "" }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (inView) {
      let start = 0;
      const end = parseInt(value);
      const duration = 2000;
      const increment = end / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [inView, value]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Update active section and scroll state
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const sections = ['home', 'about', 'skills', 'projects', 'education', 'achievements', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 150 && rect.bottom >= 150;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'achievements', label: 'Awards' },
    { id: 'contact', label: 'Contact' }
  ];

  const skills = {
    languages: [
      { name: 'HTML & CSS', level: 95 },
      { name: 'JavaScript', level: 85 },
      { name: 'React', level: 90 },
      { name: 'Python', level: 80 },
      { name: 'C', level: 70 },
    ],
    tools: ['VS Code', 'Cursor', 'Git', 'Figma', 'Tailwind CSS'],
    soft: ['Communication', 'Teamwork', 'Problem Solving', 'Creativity']
  };

  const projects = [
    {
      title: 'Samathuva Kalvi',
      subtitle: 'Inclusive E-Learning Platform',
      description: 'A comprehensive learning management system designed specifically for Tamil Nadu students. Features include a personalized AI chatbot for motivation and guidance, smooth single-page design with intuitive navigation, and an expanded curriculum covering Commerce and Social Science subjects. Built with a strong focus on accessibility and user experience.',
      link: 'https://samathuva-kalvi.vercel.app',
      github: 'https://github.com/AnbuPravin7/Samathuva_Kalvi',
      tags: ['React', 'AI Integration', 'Education', 'Accessibility'],
      featured: true
    },
    {
      title: 'Storify',
      subtitle: 'Smart Inventory Management',
      description: 'A comprehensive Progressive Web App designed to revolutionize inventory management for departmental stores. Track stock levels in real-time, monitor sales patterns, manage operational expenses, and analyze profit margins with powerful AI-driven analytics. The application provides actionable insights to optimize business operations.',
      link: 'https://storify-smartinventory.lovable.app',
      github: 'https://github.com/anbupravin-glitch/storify-smartinventory',
      tags: ['PWA', 'Business Intelligence', 'React', 'AI Analytics'],
      featured: true
    },
    {
      title: 'Water Quality Monitor',
      subtitle: 'IoT Environmental Solution',
      description: 'An intelligent IoT-based system that monitors water quality parameters in real-time using advanced sensors. The system provides automated alerts when quality thresholds are exceeded, includes data visualization dashboards for trend analysis, and uses predictive analytics to ensure safe water distribution and efficient resource management.',
      tags: ['IoT', 'Python', 'Data Analytics', 'Hardware Integration'],
      featured: false
    }
  ];

  const education = [
    { 
      year: '2025-2029', 
      institution: 'Thiagarajar College of Engineering', 
      degree: 'B.E. Computer Science', 
      grade: '1st Semester CGPA: 7.94',
      current: true
    },
    { 
      year: '2024-25', 
      institution: 'Noble Matric Higher Secondary School', 
      degree: 'Higher Secondary (Grade 12)', 
      grade: '580/600 (96.67%)',
      current: false
    },
    { 
      year: '2023-24', 
      institution: 'Noble Matric Higher Secondary School', 
      degree: 'Secondary (Grade 11)', 
      grade: '556/600 (92.67%)',
      current: false
    },
    { 
      year: '2022-23', 
      institution: 'Linga Matriculation School', 
      degree: 'Secondary Education (Grade 10)', 
      grade: '458/500 (91.6%)',
      current: false
    }
  ];

  const achievements = [
    {
      title: '3rd Prize - College Ideathon',
      description: 'Secured third place in a competitive college-level ideathon competition, presenting innovative solutions to real-world problems.',
      icon: <Trophy size={24} />
    },
    {
      title: 'Google Python Certification',
      description: 'Successfully completed the Google Crash Course in Python on Coursera, demonstrating proficiency in Python programming fundamentals.',
      icon: <Code size={24} />
    }
  ];

  const blogPosts = [
    {
      title: 'Building Modern Web Applications with React',
      excerpt: 'Exploring best practices and architectural patterns for creating scalable, maintainable React applications that stand the test of time.',
      date: 'January 2025',
      readTime: '5 min read',
      category: 'Development'
    },
    {
      title: 'The Future of AI in Education',
      excerpt: 'How artificial intelligence is revolutionizing the learning experience and creating more personalized, accessible education for students worldwide.',
      date: 'December 2024',
      readTime: '7 min read',
      category: 'AI & Education'
    },
    {
      title: 'Progressive Web Apps: Complete Guide',
      excerpt: 'A comprehensive walkthrough of building Progressive Web Apps that deliver native-like experiences across all devices and platforms.',
      date: 'November 2024',
      readTime: '10 min read',
      category: 'Web Development'
    }
  ];

  const testimonials = [
    {
      name: 'Dr. Rajesh Kumar',
      role: 'Professor, Thiagarajar College of Engineering',
      text: 'Anbu demonstrates exceptional problem-solving abilities and shows a genuine passion for web development. His projects showcase both strong technical skills and creative thinking that sets him apart.'
    },
    {
      name: 'Priya Sharma',
      role: 'Project Mentor',
      text: 'Working with Anbu on the Samathuva Kalvi project was a fantastic experience. His dedication to creating inclusive educational solutions and attention to user experience is truly commendable.'
    }
  ];

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="portfolio">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Fira+Code:wght@400;500&display=swap');
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        :root {
          --primary: #3b82f6;
          --primary-light: #60a5fa;
          --primary-dark: #2563eb;
          --accent: #06b6d4;
          --bg-dark: #0f172a;
          --bg-darker: #020617;
          --bg-card: #1e293b;
          --text-primary: #f8fafc;
          --text-secondary: #cbd5e1;
          --text-muted: #64748b;
          --border: #334155;
          --border-light: #475569;
          --success: #10b981;
        }

        body {
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
          background: var(--bg-dark);
          color: var(--text-primary);
          line-height: 1.6;
          overflow-x: hidden;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        .portfolio {
          position: relative;
          min-height: 100vh;
        }

        /* Subtle background grid */
        .portfolio::before {
          content: '';
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-image: 
            linear-gradient(to right, rgba(59, 130, 246, 0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(59, 130, 246, 0.03) 1px, transparent 1px);
          background-size: 60px 60px;
          pointer-events: none;
          z-index: 0;
        }

        /* Gradient orbs */
        .gradient-orb {
          position: fixed;
          border-radius: 50%;
          filter: blur(120px);
          opacity: 0.15;
          pointer-events: none;
          z-index: 0;
        }

        .orb-1 {
          width: 500px;
          height: 500px;
          background: var(--primary);
          top: -200px;
          left: -200px;
        }

        .orb-2 {
          width: 600px;
          height: 600px;
          background: var(--accent);
          bottom: -250px;
          right: -250px;
        }

        /* Progress bar */
        .progress-bar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: var(--primary);
          transform-origin: 0%;
          z-index: 1000;
        }

        /* Navigation */
        nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 999;
          transition: all 0.3s ease;
        }

        nav.scrolled {
          background: rgba(15, 23, 42, 0.8);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--border);
        }

        .nav-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 1.5rem 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          font-size: 1.5rem;
          font-weight: 800;
          letter-spacing: -0.05em;
          background: linear-gradient(135deg, var(--primary), var(--accent));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .nav-links {
          display: flex;
          gap: 2.5rem;
          list-style: none;
        }

        .nav-link {
          color: var(--text-secondary);
          text-decoration: none;
          font-weight: 500;
          font-size: 0.95rem;
          transition: color 0.3s ease;
          position: relative;
        }

        .nav-link:hover,
        .nav-link.active {
          color: var(--primary);
        }

        .nav-link.active::after {
          content: '';
          position: absolute;
          bottom: -0.5rem;
          left: 0;
          right: 0;
          height: 2px;
          background: var(--primary);
        }

        .mobile-menu-btn {
          display: none;
          background: none;
          border: none;
          color: var(--text-primary);
          cursor: pointer;
          padding: 0.5rem;
        }

        /* Sections */
        section {
          position: relative;
          z-index: 1;
          padding: 6rem 2rem;
          max-width: 1280px;
          margin: 0 auto;
        }

        /* Hero Section */
        .hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding-top: 80px;
        }

        .hero h1 {
          font-size: clamp(2.5rem, 6vw, 4.5rem);
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 1.5rem;
          letter-spacing: -0.02em;
        }

        .hero h2 {
          font-size: clamp(1.5rem, 3vw, 2rem);
          font-weight: 300;
          color: var(--text-secondary);
          margin-bottom: 0.5rem;
        }

        .gradient-text {
          background: linear-gradient(135deg, var(--primary-light), var(--accent));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .tagline {
          font-size: clamp(1rem, 2vw, 1.25rem);
          color: var(--text-muted);
          max-width: 600px;
          margin-bottom: 3rem;
          line-height: 1.8;
        }

        .status-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          background: rgba(59, 130, 246, 0.1);
          border: 1px solid rgba(59, 130, 246, 0.2);
          border-radius: 50px;
          font-size: 0.875rem;
          margin-bottom: 2rem;
          color: var(--primary-light);
        }

        .status-dot {
          width: 8px;
          height: 8px;
          background: var(--success);
          border-radius: 50%;
          animation: pulse 2s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }

        /* Buttons */
        .cta-buttons {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .btn {
          padding: 1rem 2rem;
          border-radius: 12px;
          font-weight: 600;
          font-size: 0.95rem;
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          text-decoration: none;
        }

        .btn-primary {
          background: var(--primary);
          color: white;
        }

        .btn-primary:hover {
          background: var(--primary-dark);
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(59, 130, 246, 0.3);
        }

        .btn-secondary {
          background: transparent;
          color: var(--text-primary);
          border: 2px solid var(--border);
        }

        .btn-secondary:hover {
          border-color: var(--primary);
          background: rgba(59, 130, 246, 0.05);
        }

        /* Section Titles */
        .section-title {
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 800;
          margin-bottom: 1rem;
          letter-spacing: -0.02em;
        }

        .section-subtitle {
          color: var(--text-muted);
          font-size: 1.125rem;
          margin-bottom: 4rem;
          max-width: 600px;
        }

        /* About Section */
        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }

        .about-content p {
          color: var(--text-secondary);
          font-size: 1.125rem;
          line-height: 1.8;
          margin-bottom: 1.5rem;
        }

        .interests {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
          margin-top: 2rem;
        }

        .interest-tag {
          padding: 0.5rem 1rem;
          background: rgba(59, 130, 246, 0.1);
          border: 1px solid rgba(59, 130, 246, 0.2);
          border-radius: 8px;
          color: var(--primary-light);
          font-size: 0.875rem;
          font-weight: 500;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
        }

        .stat-card {
          padding: 2rem;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 16px;
          text-align: center;
        }

        .stat-number {
          font-size: 3rem;
          font-weight: 800;
          color: var(--primary-light);
          line-height: 1;
          margin-bottom: 0.5rem;
        }

        .stat-label {
          color: var(--text-muted);
          font-size: 0.875rem;
        }

        /* Skills Section */
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }

        .spotlight-card {
          position: relative;
          padding: 2rem;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 16px;
          overflow: hidden;
          transition: all 0.3s ease;
        }

        .spotlight-card:hover {
          border-color: var(--border-light);
          transform: translateY(-4px);
        }

        .spotlight-gradient {
          position: absolute;
          inset: 0;
          pointer-events: none;
          transition: opacity 0.3s ease;
        }

        .skill-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
          position: relative;
          z-index: 1;
        }

        .skill-icon {
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(59, 130, 246, 0.1);
          border-radius: 10px;
          color: var(--primary-light);
        }

        .skill-header h3 {
          font-size: 1.25rem;
          font-weight: 700;
        }

        .skill-list {
          position: relative;
          z-index: 1;
        }

        .skill-item {
          margin-bottom: 1.5rem;
        }

        .skill-name {
          display: flex;
          justify-content: space-between;
          margin-bottom: 0.5rem;
          font-weight: 500;
          color: var(--text-secondary);
        }

        .skill-bar {
          height: 6px;
          background: rgba(59, 130, 246, 0.1);
          border-radius: 3px;
          overflow: hidden;
        }

        .skill-progress {
          height: 100%;
          background: linear-gradient(90deg, var(--primary), var(--accent));
          border-radius: 3px;
          transition: width 1s ease;
        }

        .tool-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
          position: relative;
          z-index: 1;
        }

        .tool-tag {
          padding: 0.5rem 1rem;
          background: rgba(59, 130, 246, 0.05);
          border: 1px solid rgba(59, 130, 246, 0.2);
          border-radius: 8px;
          color: var(--text-secondary);
          font-size: 0.875rem;
        }

        /* Projects Section */
        .projects-grid {
          display: grid;
          gap: 2rem;
        }

        .project-card {
          padding: 2.5rem;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 20px;
          transition: all 0.3s ease;
        }

        .project-card:hover {
          border-color: var(--border-light);
          transform: translateY(-4px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
        }

        .project-header {
          display: flex;
          justify-content: space-between;
          align-items: start;
          margin-bottom: 1.5rem;
        }

        .project-title-group h3 {
          font-size: 1.75rem;
          font-weight: 700;
          margin-bottom: 0.25rem;
        }

        .project-subtitle {
          color: var(--primary-light);
          font-size: 0.95rem;
          font-weight: 500;
        }

        .project-description {
          color: var(--text-secondary);
          line-height: 1.8;
          margin-bottom: 1.5rem;
        }

        .project-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 1.5rem;
        }

        .project-tag {
          padding: 0.4rem 0.875rem;
          background: rgba(6, 182, 212, 0.1);
          border: 1px solid rgba(6, 182, 212, 0.2);
          border-radius: 6px;
          color: var(--accent);
          font-size: 0.8rem;
          font-weight: 500;
        }

        .project-links {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .project-link {
          padding: 0.75rem 1.5rem;
          background: rgba(59, 130, 246, 0.1);
          border: 1px solid rgba(59, 130, 246, 0.2);
          border-radius: 10px;
          color: var(--primary-light);
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 500;
          font-size: 0.9rem;
          transition: all 0.3s ease;
        }

        .project-link:hover {
          background: rgba(59, 130, 246, 0.2);
          transform: translateX(4px);
        }

        /* Education Timeline */
        .timeline {
          position: relative;
          padding-left: 3rem;
        }

        .timeline::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 2px;
          background: linear-gradient(to bottom, var(--primary), var(--accent));
        }

        .timeline-item {
          position: relative;
          padding: 2rem;
          margin-bottom: 2rem;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 16px;
          transition: all 0.3s ease;
        }

        .timeline-item:hover {
          border-color: var(--border-light);
          transform: translateX(8px);
        }

        .timeline-item::before {
          content: '';
          position: absolute;
          left: -3.5rem;
          top: 2rem;
          width: 14px;
          height: 14px;
          background: var(--primary);
          border: 3px solid var(--bg-dark);
          border-radius: 50%;
        }

        .timeline-item.current::before {
          background: var(--success);
          box-shadow: 0 0 20px rgba(16, 185, 129, 0.5);
        }

        .timeline-year {
          color: var(--primary-light);
          font-weight: 700;
          font-size: 1rem;
          margin-bottom: 0.5rem;
          font-family: 'Fira Code', monospace;
        }

        .timeline-institution {
          font-size: 1.25rem;
          font-weight: 700;
          margin-bottom: 0.25rem;
        }

        .timeline-degree {
          color: var(--text-secondary);
          margin-bottom: 0.5rem;
        }

        .timeline-grade {
          color: var(--text-muted);
          font-size: 0.95rem;
        }

        /* Achievements */
        .achievements-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }

        .achievement-card {
          padding: 2rem;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 16px;
          transition: all 0.3s ease;
        }

        .achievement-card:hover {
          border-color: var(--border-light);
          transform: translateY(-4px);
        }

        .achievement-icon {
          width: 60px;
          height: 60px;
          margin-bottom: 1.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(59, 130, 246, 0.1);
          border-radius: 16px;
          color: var(--primary-light);
        }

        .achievement-card h3 {
          font-size: 1.25rem;
          font-weight: 700;
          margin-bottom: 0.75rem;
        }

        .achievement-card p {
          color: var(--text-secondary);
          line-height: 1.6;
        }

        /* Blog Section */
        .blog-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 2rem;
        }

        .blog-card {
          padding: 2rem;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 16px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .blog-card:hover {
          border-color: var(--border-light);
          transform: translateY(-4px);
        }

        .blog-meta {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1rem;
          font-size: 0.875rem;
          color: var(--text-muted);
        }

        .blog-category {
          padding: 0.25rem 0.75rem;
          background: rgba(59, 130, 246, 0.1);
          border-radius: 6px;
          color: var(--primary-light);
          font-weight: 500;
        }

        .blog-card h3 {
          font-size: 1.25rem;
          font-weight: 700;
          margin-bottom: 0.75rem;
          line-height: 1.4;
        }

        .blog-card p {
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 1rem;
        }

        .read-more {
          color: var(--primary-light);
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.9rem;
        }

        /* Testimonials */
        .testimonials-container {
          max-width: 900px;
          margin: 0 auto;
        }

        .testimonial-card {
          padding: 2.5rem;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 20px;
          margin-bottom: 2rem;
        }

        .testimonial-text {
          font-size: 1.125rem;
          line-height: 1.8;
          color: var(--text-secondary);
          margin-bottom: 2rem;
          font-style: italic;
        }

        .testimonial-author {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .author-avatar {
          width: 50px;
          height: 50px;
          background: linear-gradient(135deg, var(--primary), var(--accent));
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 1.25rem;
        }

        .author-info h4 {
          font-weight: 700;
          margin-bottom: 0.25rem;
        }

        .author-info p {
          color: var(--text-muted);
          font-size: 0.9rem;
        }

        /* Contact Section */
        .contact-content {
          max-width: 700px;
          margin: 0 auto;
          text-align: center;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
          margin-top: 3rem;
        }

        .contact-item {
          padding: 2rem;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 16px;
          transition: all 0.3s ease;
        }

        .contact-item:hover {
          border-color: var(--border-light);
          transform: translateY(-4px);
        }

        .contact-icon {
          width: 50px;
          height: 50px;
          margin: 0 auto 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(59, 130, 246, 0.1);
          border-radius: 12px;
          color: var(--primary-light);
        }

        .contact-item a {
          color: var(--text-secondary);
          text-decoration: none;
          font-weight: 500;
          transition: color 0.3s ease;
          display: block;
          word-break: break-word;
        }

        .contact-item:hover a {
          color: var(--primary-light);
        }

        /* Footer */
        footer {
          padding: 3rem 2rem;
          text-align: center;
          border-top: 1px solid var(--border);
          color: var(--text-muted);
        }

        /* Mobile Responsive */
        @media (max-width: 768px) {
          .nav-links {
            display: none;
          }

          .mobile-menu-btn {
            display: block;
          }

          .about-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }

          .stats-grid {
            grid-template-columns: 1fr;
          }

          .timeline {
            padding-left: 2rem;
          }

          .timeline-item::before {
            left: -2.5rem;
          }

          section {
            padding: 4rem 1.5rem;
          }

          .hero {
            padding-top: 100px;
          }
        }

        /* Mobile Menu */
        .mobile-menu {
          position: fixed;
          top: 0;
          right: 0;
          bottom: 0;
          width: 300px;
          background: rgba(15, 23, 42, 0.98);
          backdrop-filter: blur(20px);
          border-left: 1px solid var(--border);
          padding: 2rem;
          transform: translateX(100%);
          transition: transform 0.3s ease;
          z-index: 1000;
        }

        .mobile-menu.open {
          transform: translateX(0);
        }

        .mobile-menu-close {
          position: absolute;
          top: 1.5rem;
          right: 1.5rem;
          background: none;
          border: none;
          color: var(--text-primary);
          cursor: pointer;
          padding: 0.5rem;
        }

        .mobile-nav-links {
          list-style: none;
          margin-top: 4rem;
        }

        .mobile-nav-links li {
          margin-bottom: 1.5rem;
        }

        .mobile-nav-links a {
          color: var(--text-secondary);
          text-decoration: none;
          font-weight: 600;
          font-size: 1.125rem;
          transition: color 0.3s ease;
        }

        .mobile-nav-links a.active,
        .mobile-nav-links a:hover {
          color: var(--primary-light);
        }
      `}</style>

      {/* Background Elements */}
      <div className="gradient-orb orb-1" />
      <div className="gradient-orb orb-2" />
      
      {/* Progress Bar */}
      <motion.div className="progress-bar" style={{ scaleX }} />

      {/* Navigation */}
      <nav className={scrolled ? 'scrolled' : ''}>
        <div className="nav-container">
          <motion.div 
            className="logo"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            Anbu.dev
          </motion.div>

          <ul className="nav-links">
            {navItems.map((item, i) => (
              <motion.li 
                key={item.id}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i }}
              >
                <a 
                  href={`#${item.id}`}
                  onClick={(e) => { e.preventDefault(); scrollToSection(item.id); }}
                  className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                >
                  {item.label}
                </a>
              </motion.li>
            ))}
          </ul>

          <button className="mobile-menu-btn" onClick={() => setIsMenuOpen(true)}>
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
        <button className="mobile-menu-close" onClick={() => setIsMenuOpen(false)}>
          <X size={24} />
        </button>
        <ul className="mobile-nav-links">
          {navItems.map((item) => (
            <li key={item.id}>
              <a 
                href={`#${item.id}`}
                className={activeSection === item.id ? 'active' : ''}
                onClick={(e) => { e.preventDefault(); scrollToSection(item.id); }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="status-badge"
          >
            <div className="status-dot" />
            Available for Internships
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Hi, I'm Anbu Pravin
          </motion.h2>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Front-End Developer <br/>
            <span className="gradient-text">Building Digital Experiences</span>
          </motion.h1>

          <motion.p 
            className="tagline"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            A passionate computer science student crafting accessible, high-performance web applications with modern technologies. Focused on creating meaningful solutions that make a real difference.
          </motion.p>

          <motion.div 
            className="cta-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <button 
              className="btn btn-primary"
              onClick={() => scrollToSection('projects')}
            >
              View Projects <ChevronRight size={18} />
            </button>
            <button className="btn btn-secondary">
              <Download size={18} /> Download Resume
            </button>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">About <span className="gradient-text">Me</span></h2>
          <p className="section-subtitle">
            Get to know more about my journey in technology and what drives my passion for development.
          </p>
        </motion.div>

        <div className="about-grid">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="about-content"
          >
            <p>
              I am a computer science student at Thiagarajar College of Engineering with a deep passion for front-end development and user experience design. My journey in technology is driven by curiosity and the desire to create digital solutions that are both beautiful and functional.
            </p>
            <p>
              From building inclusive e-learning platforms to developing smart inventory management systems, I combine technical expertise with creative problem-solving to deliver projects that make a real impact. I believe in writing clean, maintainable code and creating experiences that users love.
            </p>
            <div className="interests">
              <span className="interest-tag">Web Development</span>
              <span className="interest-tag">UI/UX Design</span>
              <span className="interest-tag">App Development</span>
              <span className="interest-tag">Learning New Skills</span>
              <span className="interest-tag">Cricket</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="stats-grid"
          >
            <div className="stat-card">
              <div className="stat-number"><AnimatedNumber value="7.94" /></div>
              <div className="stat-label">Current CGPA</div>
            </div>
            <div className="stat-card">
              <div className="stat-number"><AnimatedNumber value="3" suffix="+" /></div>
              <div className="stat-label">Projects Completed</div>
            </div>
            <div className="stat-card">
              <div className="stat-number"><AnimatedNumber value="6" suffix="+" /></div>
              <div className="stat-label">Technologies</div>
            </div>
            <div className="stat-card">
              <div className="stat-number"><AnimatedNumber value="2" /></div>
              <div className="stat-label">Certifications</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Skills & <span className="gradient-text">Expertise</span></h2>
          <p className="section-subtitle">
            My technical toolkit for building modern, scalable web applications.
          </p>
        </motion.div>

        <div className="skills-grid">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <SpotlightCard>
              <div className="skill-header">
                <div className="skill-icon">
                  <Code size={20} />
                </div>
                <h3>Languages & Frameworks</h3>
              </div>
              <div className="skill-list">
                {skills.languages.map((skill, i) => (
                  <div key={i} className="skill-item">
                    <div className="skill-name">
                      <span>{skill.name}</span>
                      <span>{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <motion.div 
                        className="skill-progress"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: i * 0.1 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <SpotlightCard>
              <div className="skill-header">
                <div className="skill-icon">
                  <Briefcase size={20} />
                </div>
                <h3>Tools & Technologies</h3>
              </div>
              <div className="tool-tags">
                {skills.tools.map((tool, i) => (
                  <motion.span 
                    key={i} 
                    className="tool-tag"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                  >
                    {tool}
                  </motion.span>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <SpotlightCard>
              <div className="skill-header">
                <div className="skill-icon">
                  <Sparkles size={20} />
                </div>
                <h3>Soft Skills</h3>
              </div>
              <div className="tool-tags">
                {skills.soft.map((soft, i) => (
                  <motion.span 
                    key={i} 
                    className="tool-tag"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                  >
                    {soft}
                  </motion.span>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Featured <span className="gradient-text">Projects</span></h2>
          <p className="section-subtitle">
            A selection of projects that showcase my skills and problem-solving approach.
          </p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="project-card"
            >
              <div className="project-header">
                <div className="project-title-group">
                  <h3>{project.title}</h3>
                  <p className="project-subtitle">{project.subtitle}</p>
                </div>
              </div>
              
              <p className="project-description">{project.description}</p>
              
              <div className="project-tags">
                {project.tags.map((tag, i) => (
                  <span key={i} className="project-tag">{tag}</span>
                ))}
              </div>
              
              <div className="project-links">
                {project.link && (
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link">
                    <ExternalLink size={16} /> Live Demo
                  </a>
                )}
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
                    <Github size={16} /> View Code
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Education Section */}
      <section id="education">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Education <span className="gradient-text">Timeline</span></h2>
          <p className="section-subtitle">
            My academic journey and continuous pursuit of knowledge.
          </p>
        </motion.div>

        <div className="timeline">
          {education.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`timeline-item ${item.current ? 'current' : ''}`}
            >
              <div className="timeline-year">{item.year}</div>
              <div className="timeline-institution">{item.institution}</div>
              <div className="timeline-degree">{item.degree}</div>
              <div className="timeline-grade">{item.grade}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Achievements & <span className="gradient-text">Recognition</span></h2>
          <p className="section-subtitle">
            Milestones and certifications that mark my journey.
          </p>
        </motion.div>

        <div className="achievements-grid">
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="achievement-card"
            >
              <div className="achievement-icon">{achievement.icon}</div>
              <h3>{achievement.title}</h3>
              <p>{achievement.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" style={{ background: 'rgba(30, 41, 59, 0.3)', marginLeft: '-2rem', marginRight: '-2rem', padding: '6rem 2rem' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">Latest <span className="gradient-text">Blog Posts</span></h2>
            <p className="section-subtitle">
              Sharing my learnings and insights about technology and development.
            </p>
          </motion.div>

          <div className="blog-grid">
            {blogPosts.map((post, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="blog-card"
              >
                <div className="blog-meta">
                  <span className="blog-category">{post.category}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Calendar size={14} /> {post.date}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Clock size={14} /> {post.readTime}
                  </span>
                </div>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <span className="read-more">
                  Read More <ArrowUpRight size={16} />
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">What Others <span className="gradient-text">Say</span></h2>
          <p className="section-subtitle">
            Kind words from mentors and collaborators.
          </p>
        </motion.div>

        <div className="testimonials-container">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="testimonial-card"
            >
              <p className="testimonial-text">"{testimonial.text}"</p>
              <div className="testimonial-author">
                <div className="author-avatar">
                  {testimonial.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="author-info">
                  <h4>{testimonial.name}</h4>
                  <p>{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="contact-content"
        >
          <h2 className="section-title">Let's <span className="gradient-text">Connect</span></h2>
          <p className="section-subtitle" style={{ margin: '0 auto 3rem' }}>
            I'm always open to new opportunities, collaborations, and interesting conversations. Feel free to reach out!
          </p>

          <div className="contact-grid">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="contact-item"
            >
              <div className="contact-icon">
                <Mail size={24} />
              </div>
              <a href="mailto:anbupravin@student.tce.edu">
                anbupravin@student.tce.edu
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="contact-item"
            >
              <div className="contact-icon">
                <Phone size={24} />
              </div>
              <a href="tel:8807571445">
                +91 8807571445
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="contact-item"
            >
              <div className="contact-icon">
                <Github size={24} />
              </div>
              <a href="https://github.com/anbupravin-glitch" target="_blank" rel="noopener noreferrer">
                GitHub Profile
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="contact-item"
            >
              <div className="contact-icon">
                <Linkedin size={24} />
              </div>
              <a href="https://www.linkedin.com/in/r-r-anbu-pravin-b53a2835a" target="_blank" rel="noopener noreferrer">
                LinkedIn Profile
              </a>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2025 R.R. Anbu Pravin. Designed and built with passion.</p>
      </footer>
    </div>
  );
};

export default Portfolio;