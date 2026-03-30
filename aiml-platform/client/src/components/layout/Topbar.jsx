import React from 'react';
import { Search, Bell, User, ChevronDown } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

const Topbar = () => {
    const { user } = useAuthStore();

    return (
        <header className="sticky top-0 z-40 h-16 bg-white/80 backdrop-blur-md border-b border-slate-200">
            <div className="flex h-full items-center justify-between px-4 sm:px-6 lg:px-8">
                <div className="flex flex-1">
                    <form action="#" method="GET" className="w-full sm:max-w-md">
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400 group-focus-within:text-primary-500 transition-colors">
                                <Search size={20} />
                            </div>
                            <input
                                type="search"
                                name="search"
                                id="search"
                                className="block w-full h-10 pl-10 pr-3 py-2 border border-slate-200 rounded-xl bg-slate-50 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-0 focus:border-primary-500 sm:text-sm transition-all"
                                placeholder="Search models, jobs, datasets..."
                            />
                        </div>
                    </form>
                </div>

                <div className="flex items-center gap-4 sm:gap-6">
                    <button className="relative p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-all">
                        <Bell size={22} />
                        <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500 border-2 border-white"></span>
                    </button>

                    <div className="h-8 w-px bg-slate-200"></div>

                    <div className="flex items-center group cursor-pointer">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 border border-slate-200 overflow-hidden ring-2 ring-transparent group-hover:ring-primary-200 transition-all duration-200">
                            <User size={20} />
                        </div>
                        <div className="ml-3 hidden sm:block">
                            <p className="text-sm font-semibold text-slate-800 line-clamp-1">{user?.email || 'User'}</p>
                            <p className="text-xs text-slate-500 capitalize">{user?.role || 'Developer'}</p>
                        </div>
                        <ChevronDown size={16} className="ml-2 text-slate-400 group-hover:text-slate-600 transition-colors" />
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Topbar;
