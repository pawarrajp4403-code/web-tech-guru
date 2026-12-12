import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { CustomCursor } from './components/CustomCursor';
import { ServiceModal } from './components/ServiceModal';
import { ProjectModal } from './components/ProjectModal';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { ServicesSection } from './sections/ServicesSection';
import { TeamSection } from './sections/TeamSection';
import { PortfolioSection } from './sections/PortfolioSection';
import { WhyChooseUsSection } from './sections/WhyChooseUsSection';
import { ProcessSection } from './sections/ProcessSection';
import { ContactSection } from './sections/ContactSection';
import { FooterSection } from './sections/FooterSection';
import { SERVICE_OPTIONS, type PortfolioProject, type ServiceItem } from './data/agencyData';

function mapServiceTitleToOption(title: string): string {
  const lower = title.toLowerCase();
  if (lower.includes('wedding')) return SERVICE_OPTIONS[1];
  if (lower.includes('creative')) return SERVICE_OPTIONS[2];
  if (lower.includes('website')) return SERVICE_OPTIONS[0];
  return SERVICE_OPTIONS[3];
}

export function App() {
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);
  const [enquiryPrefill, setEnquiryPrefill] = useState<{
    service?: string;
    description?: string;
    nonce: number;
  }>({ nonce: 0 });

  const scrollToContact = () => {
    const target = document.getElementById('contact');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleEnquireService = (serviceTitle: string) => {
    setEnquiryPrefill((prev) => ({
      service: mapServiceTitleToOption(serviceTitle),
      nonce: prev.nonce + 1,
    }));
    setActiveService(null);
    setTimeout(scrollToContact, 120);
  };

  const handleRequestSimilarProject = (project: PortfolioProject) => {
    const mapped =
      project.relatedServiceId === 'digital-wedding-invitations'
        ? SERVICE_OPTIONS[1]
        : project.relatedServiceId === 'creative-digital-solutions'
          ? SERVICE_OPTIONS[2]
          : SERVICE_OPTIONS[0];
    setEnquiryPrefill((prev) => ({
      service: mapped,
      description: `Hi Web Tech Solutions, I would like to build a project inspired by the "${project.title}" (${project.category}) demo.`,
      nonce: prev.nonce + 1,
    }));
    setActiveProject(null);
    setTimeout(scrollToContact, 120);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#050816] text-white selection:bg-[#2563EB]/40 selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-xl focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <CustomCursor />
        <Navbar />

        <main id="main-content">
          <HeroSection />
          <AboutSection />
          <ServicesSection onSelectService={setActiveService} />
          <TeamSection />
          <PortfolioSection onSelectProject={setActiveProject} />
          <WhyChooseUsSection />
          <ProcessSection />
          <ContactSection prefill={enquiryPrefill} />
        </main>

        <FooterSection />

        <ServiceModal
          service={activeService}
          onClose={() => setActiveService(null)}
          onEnquire={handleEnquireService}
        />

        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
          onRequestSimilar={handleRequestSimilarProject}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
