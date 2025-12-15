import React, { useState } from 'react';
import { Plus, User, Briefcase, Activity } from 'lucide-react';
import { ProjectStatus } from '../types';

interface ProjectFormProps {
  onAddProject: (name: string, owner: string, status: ProjectStatus) => void;
}

const ProjectForm: React.FC<ProjectFormProps> = ({ onAddProject }) => {
  const [name, setName] = useState('');
  const [owner, setOwner] = useState('');
  const [status, setStatus] = useState<ProjectStatus>(ProjectStatus.NotStarted);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && owner.trim()) {
      onAddProject(name, owner, status);
      setName('');
      setOwner('');
      setStatus(ProjectStatus.NotStarted);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
      <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <Plus className="w-5 h-5 text-indigo-600" />
        Add New Project
      </h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        
        {/* Project Name Input */}
        <div className="md:col-span-1">
          <label htmlFor="name" className="block text-xs font-medium text-gray-500 mb-1 ml-1 uppercase tracking-wider">
            Project Name
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Briefcase className="h-4 w-4 text-gray-400" />
            </div>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Q4 Marketing Plan"
              className="w-full pl-10 pr-4 py-2.5 bg-white text-gray-600 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all placeholder-gray-400"
              required
            />
          </div>
        </div>

        {/* Owner Input */}
        <div className="md:col-span-1">
          <label htmlFor="owner" className="block text-xs font-medium text-gray-500 mb-1 ml-1 uppercase tracking-wider">
            Owner
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <User className="h-4 w-4 text-gray-400" />
            </div>
            <input
              id="owner"
              type="text"
              value={owner}
              onChange={(e) => setOwner(e.target.value)}
              placeholder="e.g. Alice Smith"
              className="w-full pl-10 pr-4 py-2.5 bg-white text-gray-600 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all placeholder-gray-400"
              required
            />
          </div>
        </div>

        {/* Status Dropdown */}
        <div className="md:col-span-1">
          <label htmlFor="status" className="block text-xs font-medium text-gray-500 mb-1 ml-1 uppercase tracking-wider">
            Status
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Activity className="h-4 w-4 text-gray-400" />
            </div>
            <select
              id="status"
              value={status}
              onChange={(e) => setStatus(e.target.value as ProjectStatus)}
              className="w-full pl-10 pr-8 py-2.5 bg-white text-gray-600 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all appearance-none cursor-pointer"
            >
              <option value={ProjectStatus.NotStarted}>Not Started</option>
              <option value={ProjectStatus.InProgress}>In Progress</option>
              <option value={ProjectStatus.Done}>Done</option>
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="md:col-span-1">
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
          >
            Add Project
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProjectForm;