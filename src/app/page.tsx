import React from 'react';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import EducationSection from './components/EducationSection';
import CertificationsSection from './components/CertificationsSection';
import PublicationSection from './components/PublicationSection';
import ContactSection from './components/ContactSection';
import NavBar from '../components/Header';
import Footer from '../components/Footer';
import CustomCursor from './components/CustomCursor';
import LoadingScreen from './components/LoadingScreen';
import ScrollProgress from './components/ScrollProgress';

export default function HomePage() {
  return (
    <>
      <LoadingScreen />
      <CustomCursor />
      <ScrollProgress />
      <NavBar />
      <main className="relative overflow-x-hidden">
        {/* Global grid background */}
        <div className="fixed inset-0 grid-bg-pattern pointer-events-none z-0 opacity-40" />
        {/* Global noise overlay */}
        <div className="fixed inset-0 noise-overlay pointer-events-none z-0" />

        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <EducationSection />
        <CertificationsSection />
        <PublicationSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}