import React, { useRef, useState } from 'react';
import Sidebar from './components/Sidebar.jsx';
import ProjectsTab from './components/ProjectsTab.jsx';
import PlansTab from './components/PlansTab.jsx';
import FaqTab from './components/FaqTab.jsx';
import ProjectDrawer from './components/ProjectDrawer.jsx';

export default function App() {
  const [activeTab, setActiveTab] = useState('projects');
  const [selectedProject, setSelectedProject] = useState(null);
  const mainRef = useRef(null);

  const handleChangeTab = (tab) => {
    setActiveTab(tab);
    if (mainRef.current) {
      mainRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-[#FAFAFA] lg:flex lg:h-screen lg:overflow-hidden">
      <Sidebar activeTab={activeTab} onChangeTab={handleChangeTab} />

      <main
        ref={mainRef}
        className="workspace-scroll flex-1 bg-[#09090B] px-4 py-5 sm:px-6 lg:h-screen lg:overflow-y-auto lg:px-8 lg:py-7"
      >
        <div className="mx-auto max-w-6xl">
          {activeTab === 'projects' && (
            <ProjectsTab onSelectProject={setSelectedProject} />
          )}
          {activeTab === 'plans' && <PlansTab />}
          {activeTab === 'faq' && <FaqTab />}
        </div>
      </main>

      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
