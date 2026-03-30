import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Layers, 
  Play, 
  Trash2, 
  Settings, 
  Clock, 
  FileText, 
  Cpu, 
  Activity, 
  AlertCircle,
  Database,
  ArrowLeft,
  ChevronLeft,
  Search,
  Box,
  Layout,
  ExternalLink,
  RefreshCw,
  Zap,
  TrendingDown,
  TrendingUp,
  Award
} from 'lucide-react';
import { getModel, trainModel } from '../api/models';
import { listDatasets } from '../api/datasets';
import { useAuthStore } from '../store/authStore';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import TrainingChart from '../components/charts/TrainingChart';
import { formatDate } from '../utils/formatters';

const ModelDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { token } = useAuthStore();
    const [model, setModel] = useState(null);
    const [datasets, setDatasets] = useState([]);
    const [selectedDataset, setSelectedDataset] = useState('');
    const [loading, setLoading] = useState(true);
    const [training, setTraining] = useState(false);
    
    // Performance data for chart
    const [chartData, setChartData] = useState([
        { epoch: 'E1', loss: 0.82, accuracy: 0.54 },
        { epoch: 'E2', loss: 0.61, accuracy: 0.68 },
        { epoch: 'E3', loss: 0.44, accuracy: 0.77 },
        { epoch: 'E4', loss: 0.32, accuracy: 0.84 },
        { epoch: 'E5', loss: 0.25, accuracy: 0.89 },
        { epoch: 'E6', loss: 0.19, accuracy: 0.92 },
        { epoch: 'E7', loss: 0.15, accuracy: 0.94 },
        { epoch: 'E8', loss: 0.12, accuracy: 0.96 },
        { epoch: 'E9', loss: 0.09, accuracy: 0.97 },
        { epoch: 'E10', loss: 0.08, accuracy: 0.98 },
    ]);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const [modelRes, datasetsRes] = await Promise.all([
                    getModel(token, id),
                    listDatasets(token)
                ]);
                
                if (modelRes.success) setModel(modelRes.data);
                if (datasetsRes.success) setDatasets(datasetsRes.data);
                if (datasetsRes.data.length > 0) setSelectedDataset(datasetsRes.data[0].id);
            } catch (err) {
                console.error('Fetch error:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [id, token]);

    const handleTrain = async () => {
        if (!selectedDataset) return;
        setTraining(true);
        try {
            const response = await trainModel(token, id, selectedDataset);
            if (response.success) {
                navigate('/jobs');
            }
        } catch (err) {
            console.error('Training failed:', err);
        } finally {
            setTraining(false);
        }
    };

    if (loading) return (
         <div className="flex flex-col items-center justify-center p-20 text-center gap-6 animate-pulse">
            <div className="h-16 w-16 flex items-center justify-center rounded-3xl bg-slate-50 border-2 border-slate-100 text-slate-200">
                <Layers size={32} />
            </div>
            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest italic">Provisioning workspace cluster...</p>
        </div>
    );
    if (!model) return <div>Model not found</div>;

    return (
        <div className="space-y-8 animate-in zoom-in-95 duration-500">
            {/* Page Header */}
            <div className="flex flex-col gap-4">
                <div className="flex items-center gap-2 group cursor-pointer" onClick={() => navigate('/models')}>
                    <div className="h-8 w-8 flex items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-400 group-hover:text-primary-600 group-hover:border-primary-200 transition-all shadow-sm">
                        <ChevronLeft size={18} />
                    </div>
                    <span className="text-xs font-black uppercase text-slate-400 group-hover:text-slate-600 transition-colors tracking-widest">Back to Registry</span>
                </div>
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-2">
                    <div className="flex flex-col">
                        <div className="flex items-center gap-3">
                            <h1 className="text-3xl font-black text-slate-900 tracking-tighter uppercase">{model.name}</h1>
                            <div className={`px-3 py-1 font-black text-[10px] uppercase rounded-full shadow-sm ring-1 ring-inset tracking-widest ${
                                model.status === 'ready' ? 'bg-green-100 text-green-700 ring-green-200' :
                                model.status === 'training' ? 'bg-blue-100 text-blue-700 ring-blue-200 animate-pulse' :
                                'bg-slate-100 text-slate-500'
                            }`}>
                                {model.status}
                            </div>
                        </div>
                        <div className="flex items-center gap-4 mt-2 text-xs font-bold text-slate-400">
                            <span className="flex items-center gap-1.5"><Box size={14} className="text-slate-300" /> {model.id}</span>
                            <span className="flex items-center gap-1.5"><Clock size={14} className="text-slate-300" /> Created {formatDate(model.createdAt)}</span>
                        </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                         <Button variant="secondary" size="sm" onClick={() => navigate('/playground')}>
                            <Zap size={18} className="mr-2 text-yellow-500 shadow-sm" />
                            Launch Playground
                        </Button>
                        <Button size="sm" onClick={handleTrain} isLoading={training} disabled={model.status === 'training'}>
                            <Play size={18} className="mr-2 fill-current" />
                            Run Training Node
                        </Button>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Metrics Center */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                         <Card className="shadow-lg border-b-4 border-b-primary-500" noPadding>
                            <div className="p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex flex-col">
                                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-1 flex items-center gap-1.5">
                                            <Award size={12} className="text-green-500" /> Training Accuracy
                                        </span>
                                        <h3 className="text-4xl font-black text-slate-900 tracking-tighter italic">{(model.accuracy ? model.accuracy * 100 : 0).toFixed(1)}%</h3>
                                    </div>
                                    <div className="h-12 w-12 rounded-2xl bg-green-50 flex items-center justify-center text-green-600 shadow-sm ring-1 ring-green-100">
                                        <TrendingUp size={24} />
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 mt-auto">
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Stability Status:</span>
                                    <span className="text-[10px] font-black uppercase text-green-600 bg-green-50 px-2 py-0.5 rounded-full ring-1 ring-green-100">Optimal</span>
                                </div>
                            </div>
                            <TrainingChart data={model.status === 'ready' ? chartData : []} type="accuracy" />
                        </Card>

                        <Card className="shadow-lg border-b-4 border-b-red-500" noPadding>
                             <div className="p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex flex-col">
                                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-1 flex items-center gap-1.5">
                                            <Activity size={12} className="text-red-500" /> Loss Magnitude
                                        </span>
                                        <h3 className="text-4xl font-black text-slate-900 tracking-tighter italic">{(model.loss || 0.051).toFixed(3)}</h3>
                                    </div>
                                    <div className="h-12 w-12 rounded-2xl bg-red-50 flex items-center justify-center text-red-600 shadow-sm ring-1 ring-red-100">
                                        <TrendingDown size={24} />
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 mt-auto">
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Convergence:</span>
                                    <span className="text-[10px] font-black uppercase text-red-600 bg-red-50 px-2 py-0.5 rounded-full ring-1 ring-red-100">Critical</span>
                                </div>
                            </div>
                            <TrainingChart data={model.status === 'ready' ? chartData : []} type="loss" />
                        </Card>
                    </div>

                    <Card title="Model Architecture" subtitle="Deep dive into the neural layers and hyperparameters." noPadding className="overflow-visible relative">
                        <div className="absolute -top-4 -right-4 p-3 bg-white border border-slate-200 rounded-2xl shadow-xl shadow-slate-200/50 z-10 rotate-3 transition-transform hover:rotate-0">
                            <Settings size={28} className="text-primary-500 animate-[spin_8s_linear_infinite]" />
                        </div>
                        <div className="divide-y divide-slate-100">
                            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-4">
                                    <div className="flex flex-col">
                                        <span className="text-[10px] font-black uppercase text-slate-400 mb-2 tracking-widest">Base Type</span>
                                        <span className="text-sm font-bold text-slate-800 bg-slate-50 px-4 py-2 rounded-xl border border-slate-100 w-fit">{model.type}</span>
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-[10px] font-black uppercase text-slate-400 mb-2 tracking-widest">Deployment Class</span>
                                        <span className="text-sm font-bold text-slate-800 bg-slate-50 px-4 py-2 rounded-xl border border-slate-100 w-fit">Inference Endpoint v3.1</span>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                     <div className="flex flex-col">
                                        <span className="text-[10px] font-black uppercase text-slate-400 mb-2 tracking-widest">Artifact Index</span>
                                        <span className="text-xs font-mono font-bold text-primary-600 bg-primary-50 px-4 py-2 rounded-xl border border-primary-100 w-fit truncate max-w-full">
                                            {model.artifact_path || 'not_indexed_yet'}
                                        </span>
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-[10px] font-black uppercase text-slate-400 mb-2 tracking-widest">Hardware Target</span>
                                        <span className="text-sm font-bold text-slate-800 bg-slate-50 px-4 py-2 rounded-xl border border-slate-100 w-fit flex items-center gap-2">
                                            <Cpu size={14} className="text-primary-500" /> GPU Cluster - Node 14
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div className="p-6 bg-slate-50/50">
                                <h4 className="text-xs font-black uppercase text-slate-400 mb-4 tracking-[0.2em] flex items-center gap-2">
                                    <FileText size={14} /> Workspace Description
                                </h4>
                                <p className="text-sm text-slate-600 italic leading-relaxed font-medium">
                                    {model.description || "Experimental classification model initialized for behavioral analysis. This node is configured with 10 epochs default training timeout. Artifacts are automatically mirrored to MinIO bucket 'aiml-artifacts'."}
                                </p>
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Control Panel */}
                <div className="lg:col-span-1 space-y-8">
                    <Card title="Training Control" subtitle="Configure the next training iteration cycle.">
                        <div className="space-y-6">
                            <div>
                                <label className="block text-[10px] font-black uppercase text-slate-500 mb-3 tracking-widest">Select Source dataset</label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-hover:text-primary-500 transition-colors">
                                        <Database size={18} />
                                    </div>
                                    <select 
                                        className="block w-full pl-11 pr-4 py-3 text-sm font-bold border border-slate-200 rounded-2xl bg-white shadow-sm focus:ring-4 focus:ring-primary-50 focus:border-primary-500 focus:outline-none transition-all cursor-pointer appearance-none"
                                        value={selectedDataset}
                                        onChange={(e) => setSelectedDataset(e.target.value)}
                                    >
                                        <option value="" disabled>Search active datasets...</option>
                                        {datasets.map((d) => (
                                            <option key={d.id} value={d.id}>{d.name} ({(d.size / 1024 / 1024).toFixed(1)}MB)</option>
                                        ))}
                                    </select>
                                    <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-slate-400 group-hover:text-primary-500 transition-all">
                                        <ChevronDown size={18} />
                                    </div>
                                </div>
                                {datasets.length === 0 && (
                                    <p className="mt-3 text-[10px] font-bold text-red-500 bg-red-50 px-3 py-2 rounded-xl border border-red-100 flex items-center gap-2 group animate-pulse">
                                        <AlertCircle size={14} /> No datasets available for this pipeline.
                                    </p>
                                )}
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="flex flex-col gap-2">
                                     <label className="text-[10px] font-black uppercase text-slate-400 tracking-tighter">Batch size</label>
                                     <input type="number" defaultValue={32} className="w-full px-4 py-2.5 text-sm font-bold border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:outline-none shadow-sm" />
                                </div>
                                <div className="flex flex-col gap-2">
                                     <label className="text-[10px] font-black uppercase text-slate-400 tracking-tighter">Max Epochs</label>
                                     <input type="number" defaultValue={10} className="w-full px-4 py-2.5 text-sm font-bold border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:outline-none shadow-sm" />
                                </div>
                            </div>
                            
                            <div className="pt-4 border-t border-slate-100 mt-2">
                                <Button 
                                    className="w-full h-12 shadow-xl shadow-primary-200 text-sm font-black uppercase tracking-widest italic" 
                                    onClick={handleTrain} 
                                    isLoading={training}
                                    disabled={!selectedDataset || model.status === 'training'}
                                >
                                    <Zap size={18} className="mr-2 fill-current" />
                                    Execute train cycle
                                </Button>
                            </div>
                        </div>
                    </Card>

                    <Card title="Quick Actions" className="bg-slate-900 border-slate-950 text-white relative group overflow-hidden">
                         <div className="absolute top-0 right-0 p-4 opacity-5 translate-x-4 -translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-700">
                             <Layers size={140} />
                         </div>
                        <div className="space-y-4 relative z-10">
                            <button className="flex items-center justify-between w-full p-4 rounded-2xl bg-white/[0.03] border border-white/[0.05] hover:bg-white/[0.07] hover:border-white/10 transition-all text-sm font-bold group/btn">
                                <div className="flex items-center gap-3">
                                    <RefreshCw size={18} className="text-primary-400 group-hover/btn:rotate-180 transition-transform duration-700" />
                                    <span>Sync with Registry</span>
                                </div>
                                <ChevronRight size={16} className="text-slate-600 group-hover/btn:translate-x-1 transition-transform" />
                            </button>
                            <button className="flex items-center justify-between w-full p-4 rounded-2xl bg-white/[0.03] border border-white/[0.05] hover:bg-white/[0.07] hover:border-white/10 transition-all text-sm font-bold group/btn">
                                <div className="flex items-center gap-3">
                                    <ExternalLink size={18} className="text-purple-400" />
                                    <span>Export as ONNX</span>
                                </div>
                                <ChevronRight size={16} className="text-slate-600 group-hover/btn:translate-x-1 transition-transform" />
                            </button>
                            <button className="flex items-center justify-between w-full p-4 rounded-2xl bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 hover:border-red-500/30 transition-all text-sm font-bold text-red-400 group/btn">
                                <div className="flex items-center gap-3">
                                    <Trash2 size={18} />
                                    <span>Purge Artifacts</span>
                                </div>
                                <XCircle size={16} className="opacity-0 group-hover/btn:opacity-100 transition-opacity" />
                            </button>
                        </div>
                    </Card>
                    
                    <div className="p-6 bg-gradient-to-br from-indigo-600 to-primary-700 rounded-3xl shadow-xl shadow-primary-200 relative overflow-hidden group">
                         <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl group-hover:scale-150 transition-transform duration-1000"></div>
                         <div className="relative z-10 flex flex-col gap-4">
                            <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-white/20 text-white backdrop-blur-md">
                                <Activity size={20} />
                            </div>
                            <h4 className="text-white font-black text-xl italic tracking-tight uppercase">Inference Insights</h4>
                            <p className="text-white/80 text-xs font-bold leading-relaxed tracking-wider">Deploy this version to a serverless node cluster with one click to scale to 10k RPS.</p>
                            <Button size="sm" className="bg-white text-indigo-700 border-none shadow-lg mt-2 font-black uppercase text-xs italic tracking-widest hover:bg-slate-100">
                                Deploy to Prod
                            </Button>
                         </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ModelDetail;
