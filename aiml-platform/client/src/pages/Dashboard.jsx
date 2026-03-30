import React, { useEffect, useState } from 'react';
import { 
  Rocket, 
  Layers, 
  Database, 
  Activity, 
  ArrowUpRight, 
  Clock, 
  Plus 
} from 'lucide-react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { useModelStore } from '../store/modelStore';
import { formatDate } from '../utils/formatters';

const StatCard = ({ title, value, icon: Icon, color, trend }) => (
  <Card className="hover:shadow-md transition-all duration-300">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <h3 className="text-2xl font-bold text-slate-900 mt-1">{value}</h3>
        {trend && (
          <div className={`flex items-center gap-1 mt-2 text-xs font-medium ${trend.positive ? 'text-green-600' : 'text-red-600'}`}>
            <ArrowUpRight size={14} className={trend.positive ? '' : 'rotate-90'} />
            <span>{trend.label}</span>
          </div>
        )}
      </div>
      <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${color} bg-opacity-10 text-opacity-90 shadow-sm border border-black/5`}>
        <Icon size={24} className={color.replace('bg-', 'text-')} />
      </div>
    </div>
  </Card>
);

const Dashboard = () => {
    const { models, fetchModels } = useModelStore();
    const [recentJobs, setRecentJobs] = useState([
        { id: '1', model: 'User Classification', status: 'completed', accuracy: '0.94', time: '2 mins ago' },
        { id: '2', model: 'Sales Regression', status: 'running', accuracy: '-', time: '5 mins ago' },
        { id: '3', model: 'Fraud Detection (LTS)', status: 'failed', accuracy: '0.67', time: '1 hour ago' },
    ]);

    useEffect(() => {
        fetchModels();
    }, [fetchModels]);

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Header section */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
                    <p className="text-slate-500 mt-1">Overview of your AI/ML projects and workspace.</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="secondary" size="sm">
                        Refresh
                    </Button>
                    <Button size="sm">
                        <Plus size={18} className="mr-2" />
                        Create Model
                    </Button>
                </div>
            </div>

            {/* Quick stats grid */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                <StatCard 
                    title="Total Models" 
                    value={models.length} 
                    icon={Layers} 
                    color="bg-primary-600"
                    trend={{ label: '+14% from last month', positive: true }} 
                />
                <StatCard 
                    title="Active Jobs" 
                    value="3" 
                    icon={Activity} 
                    color="bg-purple-600"
                    trend={{ label: '2 running now', positive: true }} 
                />
                <StatCard 
                    title="Dataset Count" 
                    value="12" 
                    icon={Database} 
                    color="bg-orange-500" 
                    trend={{ label: '4.2GB total storage', positive: true }}
                />
                <StatCard 
                    title="Total Inferences" 
                    value="24.4k" 
                    icon={Rocket} 
                    color="bg-green-600" 
                    trend={{ label: '+2.1k today', positive: true }}
                />
            </div>

            {/* Main dashboard body */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                {/* Recent Jobs column */}
                <div className="lg:col-span-2 space-y-8">
                    <Card title="Recent Training Jobs" subtitle="Keep track of your model training progress.">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="text-xs uppercase text-slate-500 bg-slate-50 h-10 border-b border-slate-100 font-bold">
                                    <tr>
                                        <th className="px-4">Model Name</th>
                                        <th className="px-4">Status</th>
                                        <th className="px-4 text-center">Accuracy</th>
                                        <th className="px-4 text-right">Started</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {recentJobs.map((job) => (
                                        <tr key={job.id} className="group hover:bg-slate-50/80 transition-colors">
                                            <td className="px-4 py-3.5 text-sm font-semibold text-slate-900 group-hover:text-primary-600 transition-colors">{job.model}</td>
                                            <td className="px-4 py-3.5">
                                                <span className={clsx(
                                                    "inline-flex items-center justify-center px-2 py-0.5 rounded-full text-[11px] font-bold uppercase",
                                                    job.status === 'completed' && "bg-green-100 text-green-700 border border-green-200",
                                                    job.status === 'running' && "bg-blue-100 text-blue-700 border border-blue-200 animate-pulse-slow",
                                                    job.status === 'failed' && "bg-red-100 text-red-700 border border-red-200"
                                                )}>
                                                    {job.status}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3.5 text-sm text-center font-medium text-slate-600">{job.accuracy}</td>
                                            <td className="px-4 py-3.5 text-sm text-right text-slate-400 group-hover:text-slate-600 transition-colors flex items-center justify-end gap-1.5">
                                                <Clock size={14} />
                                                {job.time}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <Button variant="ghost" size="sm" className="w-full mt-4 text-slate-500 font-bold border border-dashed border-slate-200">
                            View All Training Jobs
                        </Button>
                    </Card>

                    <Card title="System Health" subtitle="Global monitoring across instances.">
                       <div className="flex flex-col gap-6">
                            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                                <div className="flex items-center gap-3">
                                    <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
                                    <span className="text-sm font-bold text-slate-700">API Gateway</span>
                                </div>
                                <span className="text-xs font-mono text-slate-400">99.9% Uptime</span>
                            </div>
                            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                                <div className="flex items-center gap-3">
                                    <div className="h-2 w-2 rounded-full bg-green-500"></div>
                                    <span className="text-sm font-bold text-slate-700">ML Worker #1 (GPU)</span>
                                </div>
                                <span className="text-xs font-mono text-slate-400">12% Load</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="h-2 w-2 rounded-full bg-orange-500 animate-pulse"></div>
                                    <span className="text-sm font-bold text-slate-700">Object Storage</span>
                                </div>
                                <span className="text-xs font-mono text-slate-400">84% Capacity</span>
                            </div>
                       </div>
                    </Card>
                </div>

                {/* Models overview section */}
                <div className="space-y-8">
                    <Card title="Available Models" subtitle="Latest ready-to-deploy models." noPadding>
                        <div className="divide-y divide-slate-100">
                            {models.length > 0 ? (
                                models.slice(0, 5).map((model) => (
                                    <div key={model.id} className="px-6 py-4 flex items-center justify-between group hover:bg-slate-50 transition-colors cursor-pointer">
                                        <div className="flex flex-col min-w-0">
                                            <span className="text-sm font-bold text-slate-900 group-hover:text-primary-600 truncate">{model.name}</span>
                                            <span className="text-xs text-slate-500 mt-0.5">{model.type} • {model.version}</span>
                                        </div>
                                        <div className="flex flex-col items-end flex-shrink-0">
                                            <span className="text-xs font-bold text-green-600">{(model.accuracy * 100).toFixed(1)}% Acc</span>
                                            <span className="text-[10px] text-slate-400 capitalize mt-1.5">{formatDate(model.createdAt)}</span>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="p-8 text-center bg-slate-50/50">
                                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                                        <Layers size={20} />
                                    </div>
                                    <p className="mt-2 text-sm text-slate-500 font-medium">No models found</p>
                                    <Button variant="ghost" size="sm" className="mt-2 text-primary-600">Create your first model</Button>
                                </div>
                            )}
                        </div>
                        <div className="px-6 py-3 border-t border-slate-100 bg-slate-50/30">
                            <Button variant="ghost" size="sm" className="text-xs text-slate-500 font-bold p-0">
                                See All Models
                            </Button>
                        </div>
                    </Card>

                    <div className="bg-gradient-to-br from-primary-600 to-indigo-700 p-6 rounded-2xl shadow-xl shadow-primary-200 text-white relative overflow-hidden group">
                        <div className="absolute top-0 right-0 -mr-6 -mt-6 h-32 w-32 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 transition-colors duration-500"></div>
                        <div className="relative z-10">
                            <h4 className="text-lg font-bold">Pro Features</h4>
                            <p className="text-white/80 text-sm mt-1 leading-relaxed">Unlock multi-GPU training clusters and distributed inference for production scale.</p>
                            <Button variant="secondary" size="sm" className="mt-4 bg-white text-primary-700 border-none">
                                Upgrade Now
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
