import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Sparkles, Loader2 } from 'lucide-react';
import { Project, ProjectStatus } from '../types';
import { generateProjectInsights } from '../services/geminiService';

interface DashboardStatsProps {
  projects: Project[];
}

const COLORS = {
  [ProjectStatus.Done]: '#10b981',      // Emerald 500
  [ProjectStatus.InProgress]: '#f59e0b', // Amber 500
  [ProjectStatus.NotStarted]: '#94a3b8'  // Slate 400
};

const DashboardStats: React.FC<DashboardStatsProps> = ({ projects }) => {
  const [insight, setInsight] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Calculate stats
  const data = [
    { name: ProjectStatus.Done, value: projects.filter(p => p.status === ProjectStatus.Done).length },
    { name: ProjectStatus.InProgress, value: projects.filter(p => p.status === ProjectStatus.InProgress).length },
    { name: ProjectStatus.NotStarted, value: projects.filter(p => p.status === ProjectStatus.NotStarted).length },
  ].filter(d => d.value > 0);

  const handleGetInsight = async () => {
    setIsLoading(true);
    const result = await generateProjectInsights(projects);
    setInsight(result);
    setIsLoading(false);
  };

  if (projects.length === 0) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {/* Chart Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:col-span-1 flex flex-col justify-between">
        <h3 className="text-gray-700 font-semibold mb-4 text-sm uppercase tracking-wide">Status Overview</h3>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={70}
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[entry.name as ProjectStatus]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '12px' }}
                itemStyle={{ color: '#334155' }}
              />
              <Legend verticalAlign="bottom" height={36} iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '12px' }}/>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* AI Insights Card */}
      <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-xl shadow-lg shadow-indigo-200 border border-indigo-500 p-6 md:col-span-2 text-white relative overflow-hidden">
        
        {/* Decorative background circle */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-white opacity-5 rounded-full pointer-events-none"></div>

        <div className="relative z-10 flex flex-col h-full">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-yellow-300" />
              Gemini AI Analyst
            </h3>
            <button 
              onClick={handleGetInsight}
              disabled={isLoading}
              className="px-3 py-1.5 bg-white/10 hover:bg-white/20 border border-white/20 rounded-md text-xs font-medium transition-colors flex items-center gap-2"
            >
              {isLoading ? <Loader2 className="w-3 h-3 animate-spin" /> : 'Analyze Workload'}
            </button>
          </div>
          
          <div className="flex-1 bg-white/10 rounded-lg p-4 backdrop-blur-sm border border-white/10 overflow-y-auto">
            {insight ? (
              <p className="text-sm leading-relaxed text-indigo-50 font-medium">
                {insight}
              </p>
            ) : (
              <p className="text-sm text-indigo-200/70 italic flex items-center justify-center h-full">
                Click "Analyze Workload" to get AI-powered insights on your team's progress.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardStats;