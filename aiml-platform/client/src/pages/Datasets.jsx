import React, { useState, useEffect, useCallback } from 'react';
import { 
  Database, 
  Upload, 
  Trash2, 
  FileText, 
  BarChart, 
  MoreVertical, 
  Search,
  CheckCircle,
  XCircle,
  RefreshCw,
  Plus
} from 'lucide-react';
import { useDropzone } from 'react-dropzone';
import { listDatasets, uploadDataset, deleteDataset } from '../api/datasets';
import { useAuthStore } from '../store/authStore';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { formatBytes, formatDate } from '../utils/formatters';

const Datasets = () => {
    const { token } = useAuthStore();
    const [datasets, setDatasets] = useState([]);
    const [loading, setLoading] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    const fetchDatasets = useCallback(async () => {
        setLoading(true);
        try {
            const response = await listDatasets(token);
            if (response.success) {
                setDatasets(response.data);
            }
        } catch (err) {
            console.error('Failed to fetch datasets:', err);
        } finally {
            setLoading(false);
        }
    }, [token]);

    useEffect(() => {
        fetchDatasets();
    }, [fetchDatasets]);

    const onDrop = useCallback(async (acceptedFiles) => {
        if (acceptedFiles.length === 0) return;
        
        setUploading(true);
        const file = acceptedFiles[0];
        const formData = new FormData();
        formData.append('file', file);
        formData.append('name', file.name);

        try {
            const response = await uploadDataset(token, formData);
            if (response.success) {
                setDatasets(prev => [response.data, ...prev]);
            }
        } catch (err) {
            console.error('Upload failed:', err);
        } finally {
            setUploading(false);
        }
    }, [token]);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({ 
        onDrop,
        accept: {
            'text/csv': ['.csv'],
            'application/json': ['.json']
        },
        multiple: false
    });

    const handleDelete = async (id) => {
        if (!confirm('Are you sure you want to delete this dataset?')) return;
        try {
            const response = await deleteDataset(token, id);
            if (response.success) {
                setDatasets(prev => prev.filter(d => d.id !== id));
            }
        } catch (err) {
            console.error('Delete failed:', err);
        }
    };

    const filteredDatasets = datasets.filter(d => 
        d.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-8 animate-in slide-in-from-right-2 duration-500">
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Datasets Manager</h1>
                    <p className="text-slate-500 mt-1">Manage data for model training and evaluation.</p>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="secondary" size="sm" onClick={fetchDatasets} isLoading={loading}>
                        <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
                    </Button>
                    <Button size="sm" disabled={uploading}>
                        <Plus size={18} className="mr-2" />
                        Add Dataset
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Upload Section */}
                <div className="lg:col-span-1 space-y-6">
                    <Card title="Upload New Data" subtitle="Support CSV or JSON formats. Max 100MB.">
                        <div 
                            {...getRootProps()} 
                            className={`relative flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-2xl transition-all duration-300 cursor-pointer ${
                                isDragActive 
                                    ? 'bg-primary-50 border-primary-500 ring-4 ring-primary-50' 
                                    : 'bg-slate-50/50 border-slate-200 hover:bg-slate-100 hover:border-slate-300'
                            }`}
                        >
                            <input {...getInputProps()} />
                            <div className={`h-16 w-16 mb-4 flex items-center justify-center rounded-2xl ${
                                uploading ? 'bg-primary-100 text-primary-600 animate-pulse' : 'bg-white text-slate-400 group-hover:text-primary-500'
                            } shadow-sm border border-slate-100`}>
                                {uploading ? <RefreshCw className="animate-spin" /> : <Upload />}
                            </div>
                            <div className="text-center">
                                <p className="text-sm font-bold text-slate-800">
                                    {uploading ? 'Processing file...' : 'Drop file here'}
                                </p>
                                <p className="text-xs text-slate-500 mt-1">
                                    {uploading ? 'Extracting metadata...' : 'Or click to browse from device'}
                                </p>
                            </div>
                        </div>
                        
                        <div className="mt-8 space-y-4">
                            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Dataset Info</h4>
                            <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg text-sm border border-slate-100">
                                <span className="text-slate-500 font-medium">Supported Types:</span>
                                <span className="font-bold text-slate-800">CSV, JSON</span>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg text-sm border border-slate-100">
                                <span className="text-slate-500 font-medium">Max Upload:</span>
                                <span className="font-bold text-slate-800">100MB</span>
                            </div>
                        </div>
                    </Card>

                    <Card title="Storage Limits" subtitle="Monitor your storage consumption.">
                        <div className="space-y-4">
                            <div className="flex justify-between items-end mb-1">
                                <span className="text-sm font-bold text-slate-700">Total Storage</span>
                                <span className="text-xs text-slate-500">4.2MB / 1GB</span>
                            </div>
                            <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden ring-1 ring-slate-200 ring-inset shadow-inner">
                                <div className="bg-primary-600 h-2.5 rounded-full shadow-sm" style={{ width: '4%' }}></div>
                            </div>
                            <p className="text-[11px] text-slate-500 leading-relaxed font-medium italic underline decoration-primary-200">
                                Need more storage? Contact support to upgrade your workspace.
                            </p>
                        </div>
                    </Card>
                </div>

                {/* List Section */}
                <div className="lg:col-span-2 space-y-6">
                    <Card noPadding>
                        <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                             <div className="relative flex-1 group max-w-sm">
                                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400 group-focus-within:text-primary-500 transition-colors">
                                    <Search size={18} />
                                </div>
                                <input
                                    type="text"
                                    className="block w-full pl-10 pr-3 py-1.5 text-xs font-semibold border border-slate-200 bg-white rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 shadow-sm transition-all"
                                    placeholder="Filter by name..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{filteredDatasets.length} datasets</span>
                        </div>

                        <div className="divide-y divide-slate-100">
                            {filteredDatasets.length > 0 ? (
                                filteredDatasets.map((dataset) => (
                                    <div key={dataset.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all duration-300 hover:bg-slate-50 group">
                                        <div className="flex items-center gap-4">
                                            <div className="h-10 w-10 flex flex-shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600 shadow-sm border border-orange-100 group-hover:bg-orange-500 group-hover:text-white transition-all duration-500">
                                                <Database size={20} />
                                            </div>
                                            <div className="flex flex-col min-w-0">
                                                <h4 className="text-sm font-bold text-slate-900 group-hover:text-primary-600 transition-colors truncate">{dataset.name}</h4>
                                                <div className="flex items-center gap-2 mt-1">
                                                    <span className="inline-flex items-center text-[10px] text-slate-500 font-bold px-1.5 py-0.5 bg-slate-100 rounded border border-slate-200 uppercase tracking-tighter">
                                                        {formatBytes(dataset.size)}
                                                    </span>
                                                    <span className="text-[10px] text-slate-400">•</span>
                                                    <span className="text-[10px] text-slate-400 font-medium">{formatDate(dataset.createdAt)}</span>
                                                </div>
                                            </div>
                                        </div>
                                        
                                        <div className="flex items-center gap-6 justify-between sm:justify-end">
                                            <div className="flex items-center gap-6 text-slate-400">
                                                <div className="flex flex-col items-center">
                                                    <span className="text-[10px] uppercase font-bold tracking-widest text-slate-300 mb-1">Rows</span>
                                                    <span className="text-sm font-mono font-bold text-slate-600">{dataset.rows || 'N/A'}</span>
                                                </div>
                                                <div className="h-8 w-px bg-slate-100 hidden sm:block"></div>
                                                <div className="flex flex-col items-center">
                                                    <span className="text-[10px] uppercase font-bold tracking-widest text-slate-300 mb-1">Type</span>
                                                    <span className="text-sm font-mono font-bold text-slate-600 uppercase italic">CSV</span>
                                                </div>
                                            </div>
                                            
                                            <div className="flex items-center gap-2">
                                                <button className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-all">
                                                    <BarChart size={18} />
                                                </button>
                                                <button 
                                                    onClick={() => handleDelete(dataset.id)}
                                                    className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="p-12 text-center bg-slate-50/20">
                                    <div className="mx-auto h-16 w-16 mb-4 flex items-center justify-center rounded-full bg-slate-50 text-slate-300 border border-slate-100">
                                        <FileText size={24} />
                                    </div>
                                    <h3 className="text-base font-bold text-slate-800">No datasets found</h3>
                                    <p className="mt-1 text-sm text-slate-500 max-w-xs mx-auto">Upload a new dataset using the tool on the left to get started with training.</p>
                                </div>
                            )}
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Datasets;
