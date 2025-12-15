import React, { useState } from 'react';
import { Layout } from 'lucide-react';
import ProjectForm from './components/ProjectForm';
import ProjectTable from './components/ProjectTable';
import DashboardStats from './components/DashboardStats';
import { Project, ProjectStatus } from './types';

const App: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([
    // Initial dummy data for visualization
    { id: '1', name: 'Website Redesign', owner: 'Emma Wilson', status: ProjectStatus.InProgress, createdAt: Date.now() },
    { id: '2', name: 'Q4 Budget Planning', owner: 'Mark Davis', status: ProjectStatus.NotStarted, createdAt: Date.now() },
    { id: '3', name: 'Mobile App Launch', owner: 'Sarah Chen', status: ProjectStatus.Done, createdAt: Date.now() },
  ]);

  const handleAddProject = (name: string, owner: string, status: ProjectStatus) => {
    const newProject: Project = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      owner,
      status,
      createdAt: Date.now(),
    };
    setProjects([newProject, ...projects]);
  };

  const handleDeleteProject = (id: string) => {
    setProjects(projects.filter(p => p.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50/50 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-1.5 rounded-lg">
              <Layout className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">TeamPulse</h1>
          </div>
          <div className="text-sm text-gray-500">
            {projects.length} Active Projects
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Dashboard Section */}
        <DashboardStats projects={projects} />

        {/* Form Section */}
        <ProjectForm onAddProject={handleAddProject} />

        {/* Table Section */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-gray-800 ml-1">Project List</h2>
          <ProjectTable projects={projects} onDelete={handleDeleteProject} />
        </div>

      </main>
    </div>
  );
};

export default App;