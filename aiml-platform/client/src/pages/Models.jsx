import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Layers, 
  Search, 
  Filter, 
  MoreVertical, 
  Play, 
  Settings, 
  Trash2, 
  ExternalLink,
  Plus
} from 'lucide-react';
import { useModelStore } from '../store/modelStore';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { formatDate } from '../utils/formatters';
import { Menu, Transition } from '@headlessui/react';
import { Fragment } from 'react';

const ModelGridItem = ({ model }) => (
    <Card className="hover:border-primary-200 hover:shadow-md transition-all duration-300 group cursor-pointer relative" noPadding>
        <div className="p-6">
            <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-50 text-primary-600 shadow-sm border border-primary-100 group-hover:bg-primary-600 group-hover:text-white transition-colors duration-300">
                    <Layers size={20} />
                </div>
                <div className="flex items-center gap-2">
                    <span className={`inline-flex items-center justify-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase transition-all duration-300 ${
                        model.status === 'ready' ? 'bg-green-100 text-green-700 border border-green-200' :
                        model.status === 'training' ? 'bg-blue-100 text-blue-700 border border-blue-200 animate-pulse-slow' :
                        model.status === 'failed' ? 'bg-red-100 text-red-700 border border-red-200' :
                        'bg-slate-100 text-slate-700 border border-slate-200'
                    }`}>
                        {model.status}
                    </span>
                    <Menu as="div" className="relative">
                        <Menu.Button className="p-1 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-600 transition-colors">
                            <MoreVertical size={16} />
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
                            <Menu.Items className="absolute right-0 mt-2 w-48 origin-top-right rounded-xl bg-white border border-slate-200 shadow-xl ring-1 ring-black/5 focus:outline-none z-50 overflow-hidden divide-y divide-slate-100">
                                <Menu.Item>
                                    {({ active }) => (
                                        <button className={`${active ? 'bg-slate-50 text-slate-900 font-semibold' : 'text-slate-600'} flex w-full items-center px-4 py-2.5 text-sm transition-colors`}>
                                            <Settings className="mr-3 h-4 w-4" /> Edit
                                        </button>
                                    )}
                                </Menu.Item>
                                <Menu.Item>
                                    {({ active }) => (
                                        <button className={`${active ? 'bg-red-50 text-red-700 font-semibold' : 'text-red-500'} flex w-full items-center px-4 py-2.5 text-sm transition-colors`}>
                                            <Trash2 className="mr-3 h-4 w-4" /> Delete
                                        </button>
                                    )}
                                </Menu.Item>
                            </Menu.Items>
                        </Transition>
                    </Menu>
                </div>
            </div>
            
            <div className="mt-4">
                <Link to={`/models/${model.id}`} className="text-base font-bold text-slate-900 group-hover:text-primary-700 transition-colors line-clamp-1">
                    {model.name}
                </Link>
                <p className="text-xs text-slate-500 mt-1 line-clamp-2 min-h-[32px]">{model.description || 'No description provided for this model workspace.'}</p>
            </div>

            <div className="mt-6 flex items-center justify-between text-xs text-slate-500 font-medium">
                <div className="flex flex-col gap-1">
                    <span className="text-slate-400 font-semibold uppercase tracking-wider text-[10px]">Version</span>
                    <span className="text-slate-800">{model.version}</span>
                </div>
                <div className="flex flex-col gap-1 items-end">
                    <span className="text-slate-400 font-semibold uppercase tracking-wider text-[10px]">Accuracy</span>
                    <span className="text-green-600 font-bold">{model.accuracy ? (model.accuracy * 100).toFixed(1) : '-'}%</span>
                </div>
            </div>
        </div>
        
        <div className="px-6 py-3 border-t border-slate-100 bg-slate-50 group-hover:bg-primary-50/30 transition-all duration-300 flex items-center justify-between">
            <span className="text-[10px] text-slate-400 font-medium">Created: {formatDate(model.createdAt)}</span>
            <div className="flex items-center gap-1.5 text-xs text-primary-600 font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                Configure <ExternalLink size={12} />
            </div>
        </div>
    </Card>
);

const Models = () => {
    const { models, fetchModels, loading } = useModelStore();
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');

    useEffect(() => {
        fetchModels();
    }, [fetchModels]);

    const filteredModels = models.filter(model => {
        const matchesSearch = model.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = filterStatus === 'all' || model.status === filterStatus;
        return matchesSearch && matchesStatus;
    });

    return (
        <div className="space-y-8 animate-in slide-in-from-bottom-2 duration-500">
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Model Registry</h1>
                    <p className="text-slate-500 mt-1">Manage and version your machine learning models.</p>
                </div>
                <Button size="sm">
                    <Plus size={18} className="mr-2" />
                    New Model
                </Button>
            </div>

            {/* Filter Bar */}
            <div className="flex flex-col sm:flex-row gap-4 items-center bg-white p-4 rounded-xl border border-slate-200 shadow-sm relative z-40">
                <div className="relative flex-1 w-full group">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400 group-focus-within:text-primary-500 transition-colors">
                        <Search size={18} />
                    </div>
                    <input
                        type="text"
                        className="block w-full pl-10 pr-3 py-2 text-sm border-none bg-slate-50/50 rounded-lg focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all"
                        placeholder="Search models by name..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex items-center gap-3 w-full sm:w-auto">
                    <div className="flex items-center gap-2 text-sm text-slate-500 font-medium px-3 py-2 bg-slate-50 rounded-lg border border-slate-100">
                        <Filter size={16} />
                        <span>Status</span>
                    </div>
                    <select 
                        className="block w-full sm:w-40 px-3 py-2 text-sm bg-white border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 font-semibold text-slate-700"
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                    >
                        <option value="all">All Models</option>
                        <option value="ready">Ready</option>
                        <option value="training">Training</option>
                        <option value="failed">Failed</option>
                    </select>
                </div>
            </div>

            {/* Model Grid */}
            {loading ? (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {[1, 2, 3, 4].map(i => (
                        <div key={i} className="h-[260px] animate-pulse bg-slate-200 rounded-xl"></div>
                    ))}
                </div>
            ) : filteredModels.length > 0 ? (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 relative z-0">
                    {filteredModels.map((model) => (
                        <ModelGridItem key={model.id} model={model} />
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center p-20 bg-white border border-dashed border-slate-200 rounded-2xl shadow-inner">
                    <div className="h-20 w-20 flex items-center justify-center rounded-2xl bg-slate-50 text-slate-300 border border-slate-100">
                        <Layers size={40} />
                    </div>
                    <h3 className="mt-4 text-xl font-bold text-slate-800">No models found</h3>
                    <p className="mt-2 text-slate-500 text-center max-w-xs font-semibold">Try adjusting your filters or search term to see more models.</p>
                    <Button variant="ghost" className="mt-4 text-primary-600 font-bold h-10 border border-slate-100" onClick={() => {setSearchTerm(''); setFilterStatus('all');}}>
                        Clear all filters
                    </Button>
                </div>
            )}
        </div>
    );
};

export default Models;
