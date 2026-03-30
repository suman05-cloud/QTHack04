import React, { useState, useEffect } from 'react';
import { 
  Play, 
  Terminal, 
  Cpu, 
  Database, 
  Zap, 
  Search, 
  AlertCircle,
  Copy,
  Download,
  Info,
  ChevronDown
} from 'lucide-react';
import { useModelStore } from '../store/modelStore';
import { predict } from '../api/inference';
import { useAuthStore } from '../store/authStore';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { Menu, Transition } from '@headlessui/react';
import { Fragment } from 'react';

const Playground = () => {
    const { token } = useAuthStore();
    const { models, fetchModels } = useModelStore();
    const [selectedModel, setSelectedModel] = useState(null);
    const [inputData, setInputData] = useState('');
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchModels();
    }, [fetchModels]);

    const handlePredict = async (e) => {
        e.preventDefault();
        if (!selectedModel) {
            setError('Please select a model first');
            return;
        }

        setError('');
        setLoading(true);
        setResult(null);

        try {
            // Parse inputs if it's a JSON string, otherwise send as is
            let inputs;
            try {
                inputs = JSON.parse(inputData);
            } catch (e) {
                inputs = inputData.split(',').map(v => v.trim());
            }

            const response = await predict(token, selectedModel.id, inputs);
            if (response.success) {
                setResult(response.data);
            } else {
                setError(response.error || 'Inference failed');
            }
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to connect to inference server');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-8 animate-in slide-in-from-left-4 duration-500">
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Model Playground</h1>
                    <p className="text-slate-500 mt-1">Test and evaluate your models with real-world inputs.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Input Panel */}
                <Card title="Input Configuration" subtitle="Define the features or prompt for inference." noPadding>
                    <div className="p-6 space-y-6">
                        {/* Model Selector */}
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Target Model</label>
                            <Menu as="div" className="relative w-full">
                                <Menu.Button className={`flex h-11 w-full items-center justify-between gap-3 px-4 py-2 text-sm font-semibold border rounded-xl shadow-sm transition-all focus:ring-2 focus:ring-primary-500 focus:outline-none ${
                                    selectedModel ? 'bg-white border-slate-300 text-slate-900' : 'bg-slate-50 border-slate-200 text-slate-500 italic'
                                }`}>
                                    <div className="flex items-center gap-3 truncate">
                                        <div className={`h-6 w-6 flex items-center justify-center rounded-lg ${selectedModel ? 'bg-primary-50 text-primary-600' : 'bg-slate-200 text-slate-400'}`}>
                                            <Cpu size={14} />
                                        </div>
                                        {selectedModel ? `${selectedModel.name} (${selectedModel.version})` : 'Select a model instance...'}
                                    </div>
                                    <ChevronDown size={18} className="text-slate-400 flex-shrink-0" />
                                </Menu.Button>
                                <Transition
                                    as={Fragment}
                                    enter="transition ease-out duration-100"
                                    enterFrom="transform opacity-0 scale-95"
                                    enterTo="transform opacity-100 scale-100"
                                    leave="transition ease-in duration-75"
                                    leaveFrom="transform opacity-100 scale-100"
                                    leaveTo="transform opacity-0 scale-95"
                                >
                                    <Menu.Items className="absolute left-0 mt-2 w-full origin-top-left rounded-2xl bg-white border border-slate-200 shadow-2xl ring-1 ring-black/5 focus:outline-none z-50 overflow-hidden divide-y divide-slate-100 max-h-64 overflow-y-auto">
                                        {models.filter(m => m.status === 'ready').map((model) => (
                                            <Menu.Item key={model.id}>
                                                {({ active }) => (
                                                    <button 
                                                        onClick={() => setSelectedModel(model)}
                                                        className={`${active ? 'bg-slate-50 text-primary-700' : 'text-slate-700'} flex w-full items-center px-4 py-3 text-sm font-semibold transition-colors`}
                                                    >
                                                        <div className="flex-1 flex flex-col items-start min-w-0">
                                                            <span className="truncate w-full text-left">{model.name}</span>
                                                            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">{model.version} • Accuracy: {(model.accuracy * 100).toFixed(1)}%</span>
                                                        </div>
                                                        {selectedModel?.id === model.id && <CheckCircle size={16} className="text-primary-600 ml-2" />}
                                                    </button>
                                                )}
                                            </Menu.Item>
                                        ))}
                                        {models.filter(m => m.status === 'ready').length === 0 && (
                                            <div className="p-4 text-center text-slate-400 text-sm italic py-8">
                                                No ready models available.
                                            </div>
                                        )}
                                    </Menu.Items>
                                </Transition>
                            </Menu>
                            {selectedModel && (
                                <div className="mt-3 p-3 bg-primary-50/50 rounded-xl border border-primary-100/50 text-[11px] text-primary-700 font-medium flex items-start gap-2 leading-relaxed">
                                    <Info size={14} className="flex-shrink-0 mt-0.5" />
                                    <span>Model metadata: type={selectedModel.type}, framework=scikit-learn, size=24.4MB. Input expects numeric vector of 10 features.</span>
                                </div>
                            )}
                        </div>

                        {/* Input Data */}
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Features / Prompt Data</label>
                            <div className="relative group">
                                <textarea
                                    rows="10"
                                    className="block w-full px-4 py-3 text-sm font-mono border border-slate-200 bg-slate-50/50 rounded-2xl focus:ring-2 focus:ring-primary-500 focus:bg-white focus:outline-none transition-all resize-none shadow-inner"
                                    placeholder='Enter features (e.g. [0.1, 0.4, 0.22, ...]) or prompt text...'
                                    value={inputData}
                                    onChange={(e) => setInputData(e.target.value)}
                                ></textarea>
                                <div className="absolute bottom-4 right-4 flex items-center gap-2">
                                     <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-white rounded-lg border border-transparent hover:border-slate-200 transition-all shadow-sm">
                                        <Terminal size={16} />
                                     </button>
                                </div>
                            </div>
                            <div className="mt-2 text-[10px] text-slate-400 font-semibold uppercase flex items-center justify-between px-1">
                                <span>Input format: raw vector or json object</span>
                                <span>{inputData.length} chars</span>
                            </div>
                        </div>

                        {error && (
                            <div className="flex items-center gap-2 p-3 text-sm text-red-600 bg-red-50 rounded-xl border border-red-100 font-semibold animate-pulse">
                                <AlertCircle size={18} />
                                <span>{error}</span>
                            </div>
                        )}

                        <Button
                            className="w-full h-12 shadow-lg shadow-primary-200"
                            onClick={handlePredict}
                            isLoading={loading}
                            disabled={!selectedModel || !inputData}
                        >
                            <Play size={18} className="mr-2 fill-current" />
                            Run Inference
                        </Button>
                    </div>
                </Card>

                {/* Output Panel */}
                <Card title="Inference Output" subtitle="Real-time results from the model workspace." noPadding className="shadow-2xl ring-1 ring-slate-200 ring-offset-2 ring-offset-slate-50">
                    <div className="flex flex-col h-full bg-slate-900 overflow-hidden relative group">
                        {/* Status bar */}
                        <div className="px-6 py-3 bg-slate-800/50 border-b border-slate-700/50 flex items-center justify-between">
                             <div className="flex items-center gap-2">
                                <div className={`h-2 w-2 rounded-full ${result ? 'bg-green-500' : loading ? 'bg-blue-500 animate-pulse' : 'bg-slate-600'}`}></div>
                                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">{result ? 'Success' : loading ? 'Predicting' : 'Idle'}</span>
                             </div>
                             <div className="flex items-center gap-3">
                                <button className="p-1.5 text-slate-500 hover:text-white transition-colors" title="Download output">
                                    <Download size={14} />
                                </button>
                                <button className="p-1.5 text-slate-500 hover:text-white transition-colors" title="Copy JS result">
                                    <Copy size={14} />
                                </button>
                             </div>
                        </div>

                        {/* Result Content */}
                        <div className="flex-grow p-6 font-mono text-sm min-h-[400px] relative">
                            {result ? (
                                <div className="space-y-8 animate-in fade-in zoom-in duration-500">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="p-4 bg-slate-800/40 border border-slate-700/50 rounded-2xl relative overflow-hidden group/item cursor-default">
                                            <div className="absolute -top-6 -right-6 h-12 w-12 bg-primary-500/20 rounded-full blur-xl scale-0 group-hover:item/scale-100 transition-transform duration-500"></div>
                                            <p className="text-[10px] uppercase font-bold text-slate-500 mb-2 flex items-center gap-2">
                                                <Zap size={10} className="text-yellow-500" /> Latency
                                            </p>
                                            <p className="text-xl font-bold text-white tracking-tight">{result.latency || '12ms'}</p>
                                        </div>
                                        <div className="p-4 bg-slate-800/40 border border-slate-700/50 rounded-2xl relative overflow-hidden group/item cursor-default">
                                             <div className="absolute -top-6 -right-6 h-12 w-12 bg-green-500/20 rounded-full blur-xl scale-0 group-hover:item/scale-100 transition-transform duration-500"></div>
                                            <p className="text-[10px] uppercase font-bold text-slate-500 mb-2 flex items-center gap-2">
                                                <CheckCircle size={10} className="text-green-500" /> Confidence
                                            </p>
                                            <p className="text-xl font-bold text-green-400 tracking-tight">{result.confidence * 100}%</p>
                                        </div>
                                    </div>
                                    
                                    <div className="p-6 bg-slate-800 border-2 border-primary-500/30 rounded-2xl relative">
                                        <span className="absolute -top-3 left-6 px-2 py-0.5 text-[9px] uppercase font-black bg-primary-600 text-white rounded ring-4 ring-slate-900 tracking-[0.2em]">Prediction Result</span>
                                        <p className="text-3xl font-black text-white text-center py-4 tracking-tighter uppercase">{result.prediction}</p>
                                    </div>

                                    <div className="pt-6 border-t border-slate-800">
                                        <p className="text-[10px] uppercase font-bold text-slate-600 mb-3 tracking-[0.1em]">Full payload response</p>
                                        <pre className="text-blue-300 text-xs bg-slate-900 border border-slate-800 p-4 rounded-xl max-h-32 overflow-y-auto custom-scrollbar">
                                            {JSON.stringify(result, null, 2)}
                                        </pre>
                                    </div>
                                </div>
                            ) : loading ? (
                                <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center text-slate-500 space-y-4">
                                     <div className="relative">
                                        <div className="h-16 w-16 border-4 border-slate-800 border-t-primary-500 rounded-full animate-spin"></div>
                                        <Cpu className="absolute inset-0 m-auto text-primary-500/50" size={24} />
                                     </div>
                                     <div>
                                        <p className="font-bold text-slate-300">Model Inference in Progress</p>
                                        <p className="text-xs uppercase tracking-widest mt-1 text-slate-600">Waiting for response from GPU node...</p>
                                     </div>
                                </div>
                            ) : (
                                <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center text-slate-600 space-y-4">
                                    <div className="h-20 w-20 flex items-center justify-center rounded-3xl bg-slate-800/50 border border-slate-700/50 text-slate-600">
                                        <Terminal size={32} />
                                    </div>
                                    <div className="max-w-xs">
                                        <p className="font-bold text-slate-500">Output console is waiting...</p>
                                        <p className="text-xs leading-relaxed mt-2 uppercase tracking-wide opacity-50 px-4">Ready to receive model output once inference is triggered from the left panel.</p>
                                    </div>
                                </div>
                            )}
                        </div>
                        
                        {/* Result Details Footnote */}
                        <div className="px-6 py-4 bg-slate-950 border-t border-slate-800/50 flex items-center gap-4 text-[10px] font-bold text-slate-700 transition-colors group-hover:text-slate-500">
                            <span className="uppercase flex items-center gap-1.5"><Cpu size={12} /> Instance node-ml-14</span>
                            <span className="uppercase flex items-center gap-1.5"><Lock size={12} /> Encrypted (SSL)</span>
                        </div>
                    </div>
                </Card>
            </div>
            
            {/* Inference History (Simplified) */}
            <Card title="Batch Execution history" subtitle="Recent inference requests across this model instance.">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="flex flex-col p-4 bg-slate-50 rounded-xl border border-slate-100 hover:border-primary-200 transition-colors cursor-pointer group">
                            <div className="flex justify-between items-start mb-3">
                                <span className="text-[9px] uppercase font-black bg-slate-200 text-slate-600 px-1.5 py-0.5 rounded tracking-tighter group-hover:bg-primary-100 group-hover:text-primary-700 transition-colors">ID 9822{i}</span>
                                <span className="text-[10px] text-slate-400 font-bold">12:3{i} PM</span>
                            </div>
                            <p className="text-xs font-bold text-slate-800 line-clamp-1 mb-1 group-hover:text-primary-600">Classification Task #{i}</p>
                            <p className="text-[10px] text-slate-500 font-medium">Confidence: 0.992 • Latency: 14ms</p>
                        </div>
                    ))}
                </div>
            </Card>
        </div>
    );
};

export default Playground;
