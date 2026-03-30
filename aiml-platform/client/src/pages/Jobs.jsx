import React, { useEffect, useState, useRef } from 'react';
import { 
  ClipboardList, 
  Search, 
  Filter, 
  Terminal, 
  Activity, 
  Clock, 
  CheckCircle, 
  XCircle,
  RefreshCw,
  MoreVertical,
  ChevronRight,
  ChevronDown,
  Info,
  ExternalLink,
  Cpu,
  Layers,
  Database
} from 'lucide-react';
import { useJobStore } from '../store/jobStore';
import { useWebSocket } from '../hooks/useWebSocket';
import Card from '../components/common/Card';
import { formatDate } from '../utils/formatters';
import { Menu, Transition } from '@headlessui/react';
import { Fragment } from 'react';
import { clsx } from 'clsx';

const JobListItem = ({ job, isActive, onClick }) => (
    <div 
        onClick={onClick}
        className={clsx(
            "p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer transition-all duration-300 relative group",
            isActive ? "bg-primary-50/50 shadow-inner scale-[0.99] border-l-4 border-l-primary-500" : "bg-white border-l-4 border-l-transparent hover:bg-slate-50 border-b border-b-slate-100 last:border-b-0"
        )}
    >
        <div className="flex items-center gap-4 flex-1 min-w-0">
             <div className={clsx(
                "h-12 w-12 flex flex-shrink-0 items-center justify-center rounded-2xl shadow-sm border transition-all duration-500",
                job.status === 'completed' ? "bg-green-50 text-green-600 border-green-100 group-hover:bg-green-500 group-hover:text-white" :
                job.status === 'running' ? "bg-blue-50 text-blue-600 border-blue-100 animate-pulse group-hover:bg-blue-500 group-hover:text-white" :
                job.status === 'failed' ? "bg-red-50 text-red-600 border-red-100 group-hover:bg-red-500 group-hover:text-white" :
                "bg-slate-50 text-slate-400 border-slate-100"
            )}>
                {job.type === 'train' ? <Layers size={22} /> : job.type === 'infer' ? <Cpu size={22} /> : <Database size={22} />}
            </div>
            <div className="flex flex-col min-w-0">
                <h4 className={clsx(
                    "text-sm font-bold truncate transition-colors",
                    isActive ? "text-primary-700" : "text-slate-900 group-hover:text-primary-600"
                )}>
                    {job.type.toUpperCase()} Job: {job.id.substring(0, 8)}...
                </h4>
                <div className="flex items-center gap-3 mt-1.5 font-medium text-[10px] text-slate-500">
                    <span className="flex items-center gap-1.5"><Clock size={12} className="text-slate-300" /> {formatDate(job.createdAt)}</span>
                    <span className="h-1 w-1 rounded-full bg-slate-300"></span>
                    <span className="flex items-center gap-1.5 uppercase italic font-black text-slate-400 tracking-widest">{job.status}</span>
                </div>
            </div>
        </div>
        
        <div className="flex items-center justify-between sm:justify-end gap-6">
            <div className="flex flex-col items-end gap-2">
                <div className="flex items-center gap-2">
                    <span className="text-[10px] uppercase font-black text-slate-400 tracking-tighter">Progress</span>
                    <span className={clsx(
                        "text-xs font-mono font-black py-0.5 px-2 rounded-full ring-1 shadow-sm",
                        job.status === 'completed' ? "bg-green-100 text-green-700 ring-green-200" :
                        job.status === 'running' ? "bg-blue-100 text-blue-700 ring-blue-200" :
                        job.status === 'failed' ? "bg-red-100 text-red-700 ring-red-200" :
                        "bg-slate-100 text-slate-600 ring-slate-200 shadow-inner"
                    )}>
                        {job.progress}%
                    </span>
                 </div>
                 <div className="w-24 h-1 bg-slate-100 rounded-full overflow-hidden shadow-inner ring-1 ring-slate-200/50">
                    <div 
                        className={clsx(
                            "h-full rounded-full transition-all duration-500 shadow-sm",
                            job.status === 'completed' ? "bg-green-500" :
                            job.status === 'running' ? "bg-primary-500 animate-pulse" :
                            job.status === 'failed' ? "bg-red-500" :
                            "bg-slate-300"
                        )}
                        style={{ width: `${job.progress}%` }}
                    ></div>
                 </div>
            </div>
            <ChevronRight size={18} className={clsx("text-slate-300 group-hover:text-primary-400 transition-all duration-300", isActive && "translate-x-1 text-primary-500")} />
        </div>
    </div>
);

const Jobs = () => {
    const { jobs, fetchJobs, activeJobId, activeJobLogs, setActiveJob, loading } = useJobStore();
    const logContainerRef = useRef(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchJobs();
    }, [fetchJobs]);

    // WebSocket subscription for active job
    useWebSocket(activeJobId);

    useEffect(() => {
        if (logContainerRef.current) {
            logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
        }
    }, [activeJobLogs]);

    const filteredJobs = jobs.filter(j => 
        j.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        j.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
        j.status.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-8 animate-in slide-in-from-top-4 duration-500">
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Job Monitor</h1>
                    <p className="text-slate-500 mt-1">Real-time status of your model training and inference pipelines.</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="secondary" size="sm" onClick={fetchJobs} isLoading={loading}>
                        <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
                    </Button>
                    <div className="h-8 w-px bg-slate-200 mx-1"></div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{jobs.length} total jobs</span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Job List Column */}
                <div className="lg:col-span-1 space-y-6">
                    <Card title="Active & Recent Jobs" subtitle="Select a job to view logs." noPadding>
                        <div className="p-4 bg-slate-50/50 border-b border-slate-100 flex items-center justify-between gap-4">
                             <div className="relative group flex-1">
                                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400 group-focus-within:text-primary-500 transition-colors">
                                    <Search size={16} />
                                </div>
                                <input
                                    type="text"
                                    className="block w-full pl-9 pr-3 py-1.5 text-[11px] font-bold border border-slate-200 bg-white rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 shadow-sm transition-all text-slate-900 placeholder-slate-400"
                                    placeholder="Filter by job ID or status..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="max-h-[600px] overflow-y-auto custom-scrollbar divide-y divide-slate-100">
                            {filteredJobs.length > 0 ? (
                                filteredJobs.map((job) => (
                                    <JobListItem 
                                        key={job.id} 
                                        job={job} 
                                        isActive={activeJobId === job.id}
                                        onClick={() => setActiveJob(job.id)}
                                    />
                                ))
                            ) : (
                                <div className="p-12 text-center text-slate-400 text-sm font-semibold flex flex-col items-center gap-4">
                                    <ClipboardList size={40} className="text-slate-200" />
                                    <span>No jobs matching criteria</span>
                                </div>
                            )}
                        </div>
                    </Card>
                </div>

                {/* Console Log Column */}
                <div className="lg:col-span-2 space-y-6 flex flex-col h-full">
                    <Card title="Execution Engine Console" subtitle={activeJobId ? `Real-time log stream for job ${activeJobId.substring(0, 8)}...` : 'Select a job to monitor telemetry.'} noPadding className="flex-1 shadow-2xl flex flex-col min-h-[684px] bg-slate-900 border-slate-950 ring-1 ring-slate-800 ring-offset-4 ring-offset-slate-100/50">
                        {activeJobId ? (
                             <div className="flex flex-col h-full bg-slate-950 flex-1 relative group">
                                {/* Console header with status tabs */}
                                <div className="flex items-center justify-between px-6 py-4 bg-slate-900 border-b border-white/5 relative z-10">
                                    <div className="flex items-center gap-4">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-600/20 text-primary-400 border border-primary-500/30">
                                             <Terminal size={20} />
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-xs font-black uppercase text-white/50 tracking-[0.2em]">Execution Stream</span>
                                            <span className="text-[10px] font-mono text-primary-400 flex items-center gap-1.5 italic">
                                                <Activity size={10} className="animate-pulse" /> node_worker_main_01
                                            </span>
                                        </div>
                                    </div>
                                    
                                    <div className="flex items-center gap-3">
                                        <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 text-white/70 text-[10px] font-bold uppercase transition-all hover:bg-slate-700 hover:text-white ring-1 ring-white/10 active:scale-95">
                                            Clear <XCircle size={12} />
                                        </button>
                                        <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary-600 text-white text-[10px] font-bold uppercase transition-all hover:bg-primary-500 shadow-lg shadow-primary-900/50 ring-1 ring-white/10 active:scale-95">
                                            Export <ExternalLink size={12} />
                                        </button>
                                    </div>
                                </div>
                                
                                {/* Logs body */}
                                <div 
                                    ref={logContainerRef}
                                    className="flex-1 p-6 font-mono text-xs overflow-y-auto custom-scrollbar space-y-1.5 bg-slate-950 relative"
                                >
                                    <div className="absolute top-0 left-0 w-full h-8 bg-gradient-to-b from-slate-950 to-transparent pointer-events-none opacity-50"></div>
                                    
                                    {activeJobLogs.length > 0 ? (
                                        activeJobLogs.map((log, i) => (
                                            <div key={i} className="flex gap-4 group/line hover:bg-white/[0.03] transition-colors py-0.5 rounded px-2 -mx-2">
                                                <span className="text-white/10 select-none text-[10px] font-bold w-10 text-right shrink-0 group-hover/line:text-white/30 transition-colors">{i + 1}</span>
                                                <p className={clsx(
                                                    "text-blue-200/90 leading-relaxed transition-all group-hover/line:text-white break-all",
                                                    log.includes('Error') && "text-red-400",
                                                    log.includes('Epoch') && "text-primary-300 font-bold border-l-2 border-primary-500/50 pl-3 -ml-3"
                                                )}>
                                                    <span className="text-white/20 mr-2">[{new Date().toLocaleTimeString()}]</span>
                                                    {log}
                                                </p>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="h-full flex flex-col items-center justify-center gap-6 opacity-30 select-none py-20 grayscale hover:grayscale-0 transition-all duration-700">
                                            <div className="h-24 w-24 flex items-center justify-center rounded-full border-4 border-dashed border-white/10 animate-pulse">
                                                <Activity size={40} className="text-white/20" />
                                            </div>
                                            <span className="text-sm font-bold uppercase tracking-[0.3em] text-white/50">Listening for telemetry...</span>
                                        </div>
                                    )}
                                    <div className="h-10"></div>
                                </div>
                                
                                {/* Console footer overlay */}
                                <div className="px-6 py-3 bg-slate-900/80 border-t border-white/5 flex items-center justify-between backdrop-blur-sm">
                                    <div className="flex gap-4 items-center">
                                         <div className="flex items-center gap-2 text-[9px] font-black uppercase text-white/40 tracking-widest px-2 py-1 bg-white/[0.03] rounded-md border border-white/10">
                                            <Info size={10} className="text-primary-400" />
                                            Live Stream Active
                                         </div>
                                         <span className="text-[9px] text-white/30 font-mono italic">Connected to distributed_worker_cluster_01</span>
                                    </div>
                                    <div className="flex gap-4">
                                        <span className="text-[9px] font-bold text-slate-500 uppercase flex items-center gap-2"><div className="h-1.5 w-1.5 rounded-full bg-green-500"></div> GPU: 34% util</span>
                                        <span className="text-[9px] font-bold text-slate-500 uppercase flex items-center gap-2"><div className="h-1.5 w-1.5 rounded-full bg-blue-500"></div> RAM: 8.4GB / 32GB</span>
                                    </div>
                                </div>
                             </div>
                        ) : (
                            <div className="flex-grow flex flex-col items-center justify-center p-20 text-center gap-6 bg-slate-900 relative group overflow-hidden">
                                 {/* Background patterns */}
                                <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none grid grid-cols-12 gap-0 overflow-hidden divide-x divide-y divide-white/50">
                                    {Array.from({length: 144}).map((_, i) => (
                                        <div key={i} className="h-12 border-white/20"></div>
                                    ))}
                                </div>
                                
                                <div className="relative">
                                    <div className="h-32 w-32 flex items-center justify-center rounded-3xl bg-white/[0.02] border border-white/[0.05] shadow-2xl transition-all duration-700 group-hover:bg-primary-500/10 group-hover:border-primary-500/20 group-hover:scale-110">
                                         <div className="h-24 w-24 flex items-center justify-center rounded-2xl bg-white/[0.01] border border-white/[0.03] shadow-inner">
                                            <Terminal size={48} className="text-slate-700 group-hover:text-primary-400 transition-all duration-700" />
                                         </div>
                                    </div>
                                    <div className="absolute -bottom-4 -right-4 h-12 w-12 flex items-center justify-center rounded-2xl bg-primary-600 text-white shadow-xl rotate-12 scale-0 group-hover:scale-100 transition-all duration-500 delay-100">
                                        <Cpu size={24} />
                                    </div>
                                </div>
                                
                                <div className="max-w-md relative z-10 transition-all duration-500 group-hover:translate-y-[-10px]">
                                    <h3 className="text-2xl font-black text-white/40 tracking-tight group-hover:text-white transition-colors duration-700 uppercase italic">Command Terminal</h3>
                                    <p className="mt-4 text-sm text-slate-500 leading-relaxed px-10 font-bold uppercase tracking-widest">
                                        Select a specific <span className="text-primary-500/80">training</span> or <span className="text-purple-500/80">inference</span> job from the sidebar to initialize the real-time telemetry stream and begin monitoring model performance metrics.
                                    </p>
                                    <div className="mt-8 flex justify-center gap-4">
                                         <div className="px-4 py-2 bg-white/[0.03] border border-white/10 rounded-xl flex items-center gap-3 grayscale group-hover:grayscale-0 transition-all duration-700">
                                            <div className="h-2 w-2 rounded-full bg-slate-600 animate-pulse"></div>
                                            <span className="text-[10px] font-black uppercase text-slate-600 tracking-tighter">Engine Standby</span>
                                         </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Jobs;
