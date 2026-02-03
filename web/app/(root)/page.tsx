import Client from '@/components/share/Client';
import Hero from '@/components/share/Hero';

import ProjectsSection from '@/components/share/ProjectList';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
     <Hero />
     <ProjectsSection />

     <Client />
    
    </div>
  );
}