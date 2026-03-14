import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Package,
    ArrowLeftRight,
    Settings,
    LogOut,
    History,
    PlusCircle,
    Truck,
    ClipboardCheck,
    ChevronDown,
    ChevronUp
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const cn = (...inputs: any[]) => twMerge(clsx(inputs));

const Sidebar = () => {
    const [opsOpen, setOpsOpen] = React.useState(true);

    const menuItems = [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard/stats' },
        { name: 'Products', icon: Package, path: '/dashboard/products' },
    ];

    const operationalItems = [
        { name: 'Receipts', icon: PlusCircle, path: '/dashboard/operations/receipts' },
        { name: 'Deliveries', icon: Truck, path: '/dashboard/operations/deliveries' },
        { name: 'Transfers', icon: ArrowLeftRight, path: '/dashboard/operations/transfers' },
        { name: 'Adjustments', icon: ClipboardCheck, path: '/dashboard/operations/adjustments' },
        { name: 'Stock Ledger', icon: History, path: '/dashboard/operations/ledger' },
    ];

    return (
        <div className="flex flex-col w-64 h-screen bg-slate-900 text-slate-300 border-r border-slate-800">
            <div className="p-6 flex items-center gap-3">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-white">
                    CI
                </div>
                <span className="text-xl font-bold text-white tracking-tight">CoreInventory</span>
            </div>

            <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 px-2">
                    Menu
                </div>
                {menuItems.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.path}
                        className={({ isActive }) => cn(
                            "flex items-center gap-3 px-3 py-2 rounded-lg transition-colors group",
                            isActive ? "bg-indigo-600 text-white" : "hover:bg-slate-800 hover:text-white"
                        )}
                    >
                        <item.icon size={20} className={cn("transition-colors", "group-hover:text-white")} />
                        <span className="font-medium">{item.name}</span>
                    </NavLink>
                ))}

                <div className="pt-4">
                    <button
                        onClick={() => setOpsOpen(!opsOpen)}
                        className="w-full flex items-center justify-between px-3 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider hover:text-slate-300 transition-colors"
                    >
                        Operations
                        {opsOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    </button>

                    {opsOpen && (
                        <div className="mt-1 space-y-1">
                            {operationalItems.map((item) => (
                                <NavLink
                                    key={item.name}
                                    to={item.path}
                                    className={({ isActive }) => cn(
                                        "flex items-center gap-3 px-3 py-2 rounded-lg transition-colors group",
                                        isActive ? "bg-indigo-600 text-white" : "hover:bg-slate-800 hover:text-white"
                                    )}
                                >
                                    <item.icon size={18} />
                                    <span className="font-medium text-sm">{item.name}</span>
                                </NavLink>
                            ))}
                        </div>
                    )}
                </div>

                <div className="pt-4 border-t border-slate-800 mt-4">
                    <NavLink
                        to="/dashboard/settings"
                        className={({ isActive }) => cn(
                            "flex items-center gap-3 px-3 py-2 rounded-lg transition-colors group",
                            isActive ? "bg-indigo-600 text-white" : "hover:bg-slate-800 hover:text-white"
                        )}
                    >
                        <Settings size={20} />
                        <span className="font-medium">Settings</span>
                    </NavLink>
                </div>
            </nav>

            <div className="p-4 border-t border-slate-800">
                <button
                    onClick={() => { localStorage.clear(); window.location.href = '/auth/login'; }}
                    className="flex items-center gap-3 w-full px-3 py-2 rounded-lg hover:bg-red-500/10 hover:text-red-500 transition-colors group text-slate-400"
                >
                    <LogOut size={20} />
                    <span className="font-medium">Logout</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
