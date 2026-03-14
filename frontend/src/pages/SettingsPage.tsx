import { useState } from 'react';
import {
    useGetWarehousesQuery,
    useGetLocationsQuery,
    useGetSuppliersQuery
} from '../features/settings/settingsApi';
import {
    Building2,
    MapPin,
    Truck,
    ChevronRight,
    Plus,
    Search,
    LayoutGrid
} from 'lucide-react';
import { clsx } from 'clsx';

const SettingsPage = () => {
    const [activeTab, setActiveTab] = useState<'warehouses' | 'locations' | 'suppliers' | 'categories'>('warehouses');

    const { data: warehouses, isLoading: loadW } = useGetWarehousesQuery();
    const { data: locations, isLoading: loadL } = useGetLocationsQuery();
    const { data: suppliers, isLoading: loadS } = useGetSuppliersQuery();

    const tabs = [
        { id: 'warehouses', name: 'Warehouses', icon: Building2 },
        { id: 'locations', name: 'Locations', icon: MapPin },
        { id: 'suppliers', name: 'Suppliers', icon: Truck },
        { id: 'categories', name: 'Product Categories', icon: LayoutGrid },
    ] as const;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">System Settings</h1>
                    <p className="text-sm text-slate-500">Manage master data and system configuration</p>
                </div>
                <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium inline-flex items-center gap-2 transition-all shadow-sm">
                    <Plus size={18} />
                    Add New
                </button>
            </div>

            <div className="flex gap-1 bg-slate-100 p-1 rounded-xl w-fit border border-slate-200">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={clsx(
                            "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all",
                            activeTab === tab.id
                                ? "bg-white text-indigo-600 shadow-sm border border-slate-200/50"
                                : "text-slate-500 hover:text-slate-700 hover:bg-slate-200/50"
                        )}
                    >
                        <tab.icon size={16} />
                        {tab.name}
                    </button>
                ))}
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/30">
                    <div className="relative w-72">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input
                            type="text"
                            placeholder={`Search ${activeTab}...`}
                            className="w-full pl-9 pr-4 py-1.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-xs"
                        />
                    </div>
                </div>

                <div className="divide-y divide-slate-100">
                    {activeTab === 'warehouses' && (
                        loadW ? <div className="p-8 text-center animate-pulse text-slate-400 uppercase font-bold text-xs tracking-widest">Initialising...</div> :
                            warehouses?.map((w) => (
                                <div key={w.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors group">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 border border-indigo-100">
                                            <Building2 size={20} />
                                        </div>
                                        <div>
                                            <div className="text-sm font-bold text-slate-900">{w.name}</div>
                                            <div className="text-[10px] text-slate-400 font-mono uppercase tracking-tighter">Code: {w.code}</div>
                                        </div>
                                    </div>
                                    <ChevronRight className="text-slate-300 group-hover:text-indigo-400 transition-colors" size={18} />
                                </div>
                            ))
                    )}

                    {activeTab === 'locations' && (
                        loadL ? <div className="p-8 text-center animate-pulse text-slate-400 uppercase font-bold text-xs tracking-widest">Initialising...</div> :
                            locations?.map((l) => (
                                <div key={l.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors group">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 border border-emerald-100">
                                            <MapPin size={20} />
                                        </div>
                                        <div>
                                            <div className="text-sm font-bold text-slate-900">{l.name}</div>
                                            <div className="text-[10px] text-slate-400 font-medium">Internal Storage / Pick Face</div>
                                        </div>
                                    </div>
                                    <ChevronRight className="text-slate-300 group-hover:text-emerald-400 transition-colors" size={18} />
                                </div>
                            ))
                    )}

                    {activeTab === 'suppliers' && (
                        loadS ? <div className="p-8 text-center animate-pulse text-slate-400 uppercase font-bold text-xs tracking-widest">Initialising...</div> :
                            suppliers?.map((s) => (
                                <div key={s.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors group">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 border border-blue-100">
                                            <Truck size={20} />
                                        </div>
                                        <div>
                                            <div className="text-sm font-bold text-slate-900">{s.name}</div>
                                            <div className="text-[10px] text-slate-400 font-medium">{s.email} • {s.phone}</div>
                                        </div>
                                    </div>
                                    <ChevronRight className="text-slate-300 group-hover:text-blue-400 transition-colors" size={18} />
                                </div>
                            ))
                    )}

                    {activeTab === 'categories' && (
                        <div className="p-12 text-center text-slate-400 italic text-sm">
                            Category management coming soon.
                        </div>
                    )}

                    {((activeTab === 'warehouses' && warehouses?.length === 0) ||
                        (activeTab === 'locations' && locations?.length === 0) ||
                        (activeTab === 'suppliers' && suppliers?.length === 0)) && (
                            <div className="p-12 text-center text-slate-400 italic text-sm">
                                No {activeTab} records found.
                            </div>
                        )}
                </div>
            </div>
        </div>
    );
};

export default SettingsPage;
