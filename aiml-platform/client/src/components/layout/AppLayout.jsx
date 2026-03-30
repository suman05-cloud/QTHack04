import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { clsx } from 'clsx';

const AppLayout = () => {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

    return (
        <div className="min-h-screen bg-slate-50 flex">
            {/* Sidebar */}
            <Sidebar 
                collapsed={sidebarCollapsed} 
                setCollapsed={setSidebarCollapsed} 
            />

            {/* Main Content Area */}
            <div className={clsx(
                "flex-1 flex flex-col transition-all duration-300 ease-in-out",
                sidebarCollapsed ? "pl-20" : "pl-64"
            )}>
                {/* Topbar */}
                <Topbar />

                <main className="flex-1 p-4 sm:p-6 lg:p-8 pt-6">
                    <Outlet />
                </main>
                
                {/* Footer (Simplified) */}
                <footer className="h-10 px-8 flex items-center justify-center text-xs text-slate-400">
                    &copy; 2026 Antigravity AI Platform. All rights reserved.
                </footer>
            </div>
        </div>
    );
};

export default AppLayout;
