import React, { useState } from 'react';
import { 
  Settings as SettingsIcon, 
  Key, 
  User, 
  Shield, 
  Bell, 
  Database, 
  ChevronRight, 
  Eye, 
  EyeOff, 
  Copy, 
  CheckCircle,
  Cpu,
  Server,
  Cloud,
  Layers,
  Save,
  Trash2,
  RefreshCw,
  MoreVertical,
  LogOut,
  Info
} from 'lucide-react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { useAuthStore } from '../store/authStore';

const Settings = () => {
    const { user, logout } = useAuthStore();
    const [showKey, setShowKey] = useState(false);
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(user?.api_key || 'ak_test_key_12345');
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const sections = [
        { id: 'profile', name: 'User Profile', icon: User, color: 'bg-primary-50 text-primary-600' },
        { id: 'api', name: 'API Management', icon: Key, color: 'bg-purple-50 text-purple-600' },
        { id: 'security', name: 'Security & Auth', icon: Shield, color: 'bg-red-50 text-red-600' },
        { id: 'infra', name: 'Infrastructure', icon: Server, color: 'bg-orange-50 text-orange-600' },
        { id: 'notifications', name: 'Notifications', icon: Bell, color: 'bg-blue-50 text-blue-600' },
    ];

    const [activeSection, setActiveSection] = useState('profile');

    return (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500 pb-12">
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-black text-slate-900 tracking-tighter uppercase italic flex items-center gap-3">
                        <div className="h-10 w-10 flex items-center justify-center rounded-2xl bg-white border border-slate-200 text-primary-600 shadow-sm ring-1 ring-slate-100/50">
                            <SettingsIcon size={22} className="animate-[spin_4s_linear_infinite]" />
                        </div>
                        Workspace Settings
                    </h1>
                    <p className="text-slate-500 mt-1 font-medium italic">Configure your account, API keys, and workspace infrastructure cluster.</p>
                </div>
                <Button size="sm" className="hidden sm:inline-flex bg-slate-900 shadow-xl shadow-slate-200">
                    <Save size={18} className="mr-2" />
                    Save All Changes
                </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Navigation Sidebar */}
                <div className="lg:col-span-1 space-y-4">
                    <Card noPadding className="shadow-lg border-slate-200/60 overflow-visible">
                        <div className="p-3 space-y-1">
                            {sections.map((section) => (
                                <button
                                    key={section.id}
                                    onClick={() => setActiveSection(section.id)}
                                    className={`flex items-center justify-between w-full p-3.5 rounded-xl transition-all duration-300 group relative ${
                                        activeSection === section.id 
                                        ? 'bg-primary-600 text-white shadow-lg shadow-primary-200 translate-x-2' 
                                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                                    }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className={`h-8 w-8 flex items-center justify-center rounded-lg transition-colors overflow-hidden ${
                                            activeSection === section.id ? 'bg-white/20 text-white' : section.color
                                        }`}>
                                            <section.icon size={18} />
                                        </div>
                                        <span className={`text-sm font-bold uppercase tracking-widest ${activeSection === section.id ? 'italic' : ''}`}>{section.name}</span>
                                    </div>
                                    <ChevronRight size={16} className={`transition-transform duration-300 ${activeSection === section.id ? 'opacity-100 translate-x-1' : 'opacity-0'}`} />
                                    
                                    {activeSection === section.id && (
                                        <div className="absolute right-full mr-3 h-2 w-2 rounded-full bg-primary-600 shadow-[0_0_10px_rgba(14,165,233,1)] animate-pulse"></div>
                                    )}
                                </button>
                            ))}
                        </div>
                        <div className="p-3 border-t border-slate-100 bg-slate-50/50 mt-2 rounded-b-xl">
                             <button
                                onClick={logout}
                                className="flex items-center gap-3 w-full p-3.5 rounded-xl text-red-500 hover:bg-red-50 hover:text-red-700 transition-all font-bold uppercase tracking-widest text-xs"
                            >
                                <LogOut size={18} />
                                Logout Session
                            </button>
                        </div>
                    </Card>
                    
                    <div className="bg-slate-900 p-6 rounded-3xl text-white relative overflow-hidden group shadow-2xl ring-4 ring-slate-100">
                        <div className="absolute -top-10 -right-10 h-32 w-32 bg-primary-500/20 rounded-full blur-3xl transition-all duration-700 group-hover:scale-150 group-hover:bg-primary-500/40"></div>
                        <div className="relative z-10 space-y-4">
                            <div className="h-10 w-10 flex items-center justify-center rounded-2xl bg-white/5 border border-white/10 text-primary-400">
                                <Cpu size={20} />
                            </div>
                            <h4 className="text-xl font-black italic tracking-tighter uppercase leading-none">Compute Cluster</h4>
                            <p className="text-[10px] uppercase font-bold text-slate-500 leading-relaxed tracking-wider">Your workspace is currently pinned to US-EAST-01 (GPU Tier-S).</p>
                             <div className="pt-2 flex items-center gap-2">
                                <div className="h-1.5 w-1.5 rounded-full bg-green-500"></div>
                                <span className="text-[9px] font-black uppercase text-slate-400">Node Healthy</span>
                             </div>
                        </div>
                    </div>
                </div>

                {/* Content Area */}
                <div className="lg:col-span-3 space-y-8 animate-in fade-in duration-700 delay-100">
                    <Card title="Management Interface" subtitle={`Currently viewing ${sections.find(s => s.id === activeSection)?.name} configurations.`}>
                        {activeSection === 'profile' && (
                            <div className="space-y-8">
                                <div className="flex flex-col sm:flex-row sm:items-center gap-6 pb-8 border-b border-slate-100">
                                    <div className="h-24 w-24 rounded-3xl bg-slate-100 border-4 border-white shadow-xl flex items-center justify-center text-slate-400 relative group overflow-hidden cursor-pointer active:scale-95 transition-all">
                                        <User size={40} />
                                        <div className="absolute inset-0 bg-primary-600/80 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-white transition-opacity duration-300">
                                            <RefreshCw size={24} className="mb-1" />
                                            <span className="text-[8px] font-black uppercase tracking-widest">Update</span>
                                        </div>
                                    </div>
                                    <div className="flex flex-col">
                                        <h3 className="text-2xl font-black text-slate-900 tracking-tighter italic uppercase">{user?.email || 'dev_user@antigravity.ai'}</h3>
                                        <p className="text-slate-500 font-bold uppercase text-[10px] tracking-[0.2em] mt-1 flex items-center gap-2">
                                            Role: <span className="text-primary-600 bg-primary-50 px-2 py-0.5 rounded-full border border-primary-100 italic">{user?.role || 'Senior ML Architect'}</span>
                                        </p>
                                        <div className="flex items-center gap-4 mt-4">
                                            <Button variant="secondary" size="sm" className="h-8 text-[10px] px-3 uppercase font-black italic tracking-widest">Update Bio</Button>
                                            <Button variant="ghost" size="sm" className="h-8 text-[10px] px-3 uppercase font-black italic tracking-widest text-slate-500">Deactivate</Button>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-6">
                                        <div className="flex flex-col gap-2">
                                            <label className="text-xs font-black uppercase text-slate-500 tracking-widest">Full Name</label>
                                            <input type="text" defaultValue="Antigravity Lead" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm font-bold focus:ring-4 focus:ring-primary-50 focus:border-primary-500 focus:outline-none transition-all shadow-sm" />
                                        </div>
                                        <div className="flex flex-col gap-2">
                                            <label className="text-xs font-black uppercase text-slate-500 tracking-widest">Display Email</label>
                                            <input type="email" defaultValue={user?.email} className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm font-bold focus:ring-4 focus:ring-primary-50 focus:border-primary-500 focus:outline-none transition-all bg-slate-50/50 cursor-not-allowed" disabled />
                                        </div>
                                    </div>
                                    <div className="space-y-6">
                                        <div className="flex flex-col gap-2">
                                            <label className="text-xs font-black uppercase text-slate-500 tracking-widest">Professional Designation</label>
                                            <input type="text" defaultValue="Senior Data Scientist" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm font-bold focus:ring-4 focus:ring-primary-50 focus:border-primary-500 focus:outline-none transition-all shadow-sm" />
                                        </div>
                                        <div className="flex flex-col gap-2">
                                            <label className="text-xs font-black uppercase text-slate-500 tracking-widest">Primary Workspace Node</label>
                                             <div className="relative group">
                                                <select className="block w-full pl-4 pr-10 py-3 text-sm font-bold border border-slate-200 rounded-xl bg-white shadow-sm focus:ring-4 focus:ring-primary-50 focus:border-primary-500 focus:outline-none transition-all cursor-pointer appearance-none">
                                                    <option>AWS North Virginia (GPU Tier-A)</option>
                                                    <option>GCP Iowa (TPU Pod-v4)</option>
                                                    <option selected>Manual Entry Node</option>
                                                </select>
                                                <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-slate-400 group-hover:text-primary-500 transition-colors">
                                                    <ChevronDown size={18} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeSection === 'api' && (
                            <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                                <div className="p-8 bg-slate-900 rounded-3xl text-white shadow-2xl relative overflow-hidden group border-4 border-slate-950">
                                    <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none">
                                        <div className="grid grid-cols-12 gap-0 overflow-hidden divide-x divide-y divide-white/50 h-full">
                                            {Array.from({length: 48}).map((_, i) => (
                                                <div key={i} className="h-10 border-white/20"></div>
                                            ))}
                                        </div>
                                    </div>
                                    
                                    <div className="relative z-10 flex flex-col gap-6">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-4">
                                                <div className="h-12 w-12 flex items-center justify-center rounded-2xl bg-primary-600 text-white shadow-xl shadow-primary-900/50">
                                                    <Key size={24} />
                                                </div>
                                                <div className="flex flex-col">
                                                    <h3 className="text-xl font-black italic tracking-tighter uppercase whitespace-nowrap">Secret API Authentication Key</h3>
                                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 mt-1">
                                                        <Shield size={12} className="text-green-500" /> AES-256 Bit Encryption Active
                                                    </p>
                                                </div>
                                            </div>
                                            <Button variant="ghost" size="sm" className="bg-white/5 hover:bg-white/10 text-white border-white/10 h-8 text-[9px] uppercase font-black italic tracking-[0.2em] px-4 rounded-full ring-1 ring-white/5">Regenerate Master Key</Button>
                                        </div>
                                        
                                        <div className="relative group">
                                            <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-slate-500 group-hover:text-primary-400 transition-colors">
                                                <Shield size={20} />
                                            </div>
                                            <input
                                                type={showKey ? 'text' : 'password'}
                                                readOnly
                                                className="block w-full pl-14 pr-32 py-5 bg-black/40 border border-white/5 rounded-2xl text-lg font-mono text-primary-400 focus:outline-none transition-all group-hover:bg-black/60 group-hover:border-white/10 shadow-inner group-hover:shadow-[0_0_20px_rgba(14,165,233,0.1)]"
                                                value={user?.api_key || 'ak_test_key_1234567890abcdef'}
                                            />
                                            <div className="absolute inset-y-0 right-4 flex items-center gap-4">
                                                <button 
                                                    onClick={() => setShowKey(!showKey)}
                                                    className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all ring-1 ring-white/5 group/btn"
                                                >
                                                    {showKey ? <EyeOff size={18} /> : <Eye size={18} />}
                                                </button>
                                                <button 
                                                    onClick={handleCopy}
                                                    className={`p-2.5 rounded-xl transition-all ring-1 group/btn flex items-center gap-2 ${
                                                        copied ? 'bg-green-500/20 text-green-400 ring-green-500/30' : 'bg-primary-600 hover:bg-primary-500 text-white ring-white/10 shadow-lg shadow-primary-900/50'
                                                    }`}
                                                >
                                                    {copied ? <CheckCircle size={18} /> : <Copy size={18} />}
                                                    <span className="text-[9px] font-black uppercase tracking-widest hidden sm:inline">{copied ? 'Copied' : 'Copy Key'}</span>
                                                </button>
                                            </div>
                                        </div>
                                        
                                        <p className="text-[10px] text-slate-500 leading-relaxed max-w-2xl bg-white/5 p-4 rounded-xl border border-white/5 italic font-medium">
                                            <span className="text-primary-400 font-black uppercase tracking-widest mr-2 not-italic underline decoration-primary-900/50">Instruction:</span>
                                            Use this master API key to authorize programmatic requests to the Antigravity Inference Gateway. Protect this key as you would a high-entropy password. Leakage of this key gives total control over your workspace compute nodes.
                                        </p>
                                    </div>
                                </div>
                                
                                <div className="space-y-6 pt-4">
                                    <div className="flex items-center justify-between border-b border-slate-100 pb-6 group cursor-pointer hover:translate-x-1 transition-transform">
                                        <div className="flex items-center gap-4">
                                            <div className="h-12 w-12 flex items-center justify-center rounded-2xl bg-slate-50 text-slate-400 group-hover:bg-primary-50 group-hover:text-primary-600 transition-colors">
                                                <Shield size={22} />
                                            </div>
                                            <div className="flex flex-col">
                                                <h4 className="text-sm font-black text-slate-900 uppercase italic tracking-tighter">IP Whitelisting Range</h4>
                                                <p className="text-xs text-slate-500 font-medium">Restrict API access to specific CIDR block ranges for security.</p>
                                            </div>
                                        </div>
                                        <ChevronRight size={18} className="text-slate-300 group-hover:text-primary-400 transition-colors" />
                                    </div>
                                    <div className="flex items-center justify-between border-b border-slate-100 pb-6 group cursor-pointer hover:translate-x-1 transition-transform">
                                         <div className="flex items-center gap-4">
                                            <div className="h-12 w-12 flex items-center justify-center rounded-2xl bg-slate-50 text-slate-400 group-hover:bg-purple-50 group-hover:text-purple-600 transition-colors">
                                                <RefreshCw size={22} />
                                            </div>
                                            <div className="flex flex-col">
                                                <h4 className="text-sm font-black text-slate-900 uppercase italic tracking-tighter">Rate Limiting Policies</h4>
                                                <p className="text-xs text-slate-500 font-medium">Configure Burst and Sustained RPS limits across global nodes.</p>
                                            </div>
                                        </div>
                                        <ChevronRight size={18} className="text-slate-300 group-hover:text-purple-400 transition-colors" />
                                    </div>
                                    <div className="flex items-center justify-between group cursor-pointer hover:translate-x-1 transition-transform">
                                         <div className="flex items-center gap-4">
                                            <div className="h-12 w-12 flex items-center justify-center rounded-2xl bg-slate-50 text-slate-400 group-hover:bg-orange-50 group-hover:text-orange-600 transition-colors">
                                                <Info size={22} />
                                            </div>
                                            <div className="flex flex-col">
                                                <h4 className="text-sm font-black text-slate-900 uppercase italic tracking-tighter">Webhooks Endpoint</h4>
                                                <p className="text-xs text-slate-500 font-medium">Trigger external automation scripts on training job completion.</p>
                                            </div>
                                        </div>
                                        <ChevronRight size={18} className="text-slate-300 group-hover:text-orange-400 transition-colors" />
                                    </div>
                                </div>
                            </div>
                        )}
                        
                        {activeSection !== 'profile' && activeSection !== 'api' && (
                            <div className="flex flex-col items-center justify-center p-20 text-center gap-6 opacity-30 grayscale saturate-0 animate-in fade-in duration-1000">
                                <div className="h-20 w-20 flex items-center justify-center rounded-3xl bg-slate-50 border-2 border-slate-100 text-slate-200">
                                    <div className="animate-spin duration-[10s]"><SettingsIcon size={40} /></div>
                                </div>
                                <div>
                                    <h3 className="text-xl font-black text-slate-800 uppercase tracking-tighter italic">Module Indexing...</h3>
                                    <p className="mt-2 text-xs font-bold text-slate-400 uppercase tracking-[0.2em] leading-relaxed">
                                        This configuration module is currently being provisioned with the latest system firmware sync from master cluster.
                                    </p>
                                </div>
                            </div>
                        )}

                        <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/30 flex items-center justify-between mt-8">
                             <div className="flex items-center gap-4">
                                <Info size={14} className="text-primary-500" />
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest italic">Node Sync: Last synced 1 min ago via Global Relay</span>
                             </div>
                             <Button variant="ghost" size="sm" className="hidden sm:inline-flex text-[9px] font-black uppercase tracking-widest italic text-slate-400 p-0 hover:text-primary-600 transition-all">Clear local cache entry</Button>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Settings;
