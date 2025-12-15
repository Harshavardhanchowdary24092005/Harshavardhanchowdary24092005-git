import React from 'react';
import { Trash2, Circle } from 'lucide-react';
import { Project, ProjectStatus } from '../types';

interface ProjectTableProps {
  projects: Project[];
  onDelete: (id: string) => void;
}

const ProjectTable: React.FC<ProjectTableProps> = ({ projects, onDelete }) => {
  const getStatusColor = (status: ProjectStatus) => {
    switch (status) {
      case ProjectStatus.Done:
        return 'bg-emerald-100 text-emerald-700 ring-emerald-600/20';
      case ProjectStatus.InProgress:
        return 'bg-amber-100 text-amber-700 ring-amber-600/20';
      case ProjectStatus.NotStarted:
        return 'bg-slate-100 text-slate-600 ring-slate-500/10';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  const getStatusIconColor = (status: ProjectStatus) => {
     switch (status) {
      case ProjectStatus.Done: return 'fill-emerald-500 text-emerald-500';
      case ProjectStatus.InProgress: return 'fill-amber-500 text-amber-500';
      default: return 'text-slate-400';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Project Name
              </th>
              <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Owner
              </th>
              <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th scope="col" className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {projects.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-6 py-12 text-center text-gray-400">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <Circle className="w-8 h-8 opacity-20" />
                    <p className="text-sm">No projects yet. Add one above!</p>
                  </div>
                </td>
              </tr>
            ) : (
              projects.map((project) => (
                <tr key={project.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{project.name}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-6 w-6 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-bold mr-2">
                        {project.owner.charAt(0).toUpperCase()}
                      </div>
                      <div className="text-sm text-gray-600">{project.owner}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ring-1 ring-inset ${getStatusColor(project.status)}`}>
                      <Circle className={`w-1.5 h-1.5 mr-1.5 ${getStatusIconColor(project.status)}`} />
                      {project.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button
                      onClick={() => onDelete(project.id)}
                      className="text-gray-400 hover:text-red-600 transition-colors p-1 rounded-md hover:bg-red-50"
                      title="Delete Project"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProjectTable;