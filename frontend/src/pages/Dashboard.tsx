import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Cell
} from 'recharts';
import { useGetDashboardStatsQuery } from '../api/dashboardApi';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const { data: stats, isLoading } = useGetDashboardStatsQuery();

    if (isLoading) return (
        <div className="flex items-center justify-center min-h-[400px]">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
        </div>
    );

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Inventory Dashboard</h1>
                    <p className="text-slate-500 text-sm">Real-time overview of your warehouse operations</p>
                </div>
                <div className="text-sm text-slate-400 font-medium bg-slate-100 px-3 py-1 rounded-full">
                    Last updated: {new Date().toLocaleTimeString()}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Total Products', value: stats?.totalProducts, color: 'text-blue-600', bg: 'bg-blue-50' },
                    { label: 'Low Stock', value: stats?.lowStockItems, color: 'text-amber-600', bg: 'bg-amber-50' },
                    { label: 'Out of Stock', value: stats?.outOfStockItems, color: 'text-red-600', bg: 'bg-red-50' },
                    { label: 'Pending Receipts', value: stats?.pendingReceipts, color: 'text-indigo-600', bg: 'bg-indigo-50' },
                ].map((kpi) => (
                    <div key={kpi.label} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm transition-all hover:shadow-md">
                        <p className="text-sm font-semibold text-slate-500 uppercase tracking-tight">{kpi.label}</p>
                        <div className="flex items-end justify-between mt-2">
                            <p className="text-3xl font-extrabold text-slate-900">{kpi.value}</p>
                            <div className={`px-2 py-1 rounded-md text-xs font-bold ${kpi.bg} ${kpi.color}`}>
                                Active
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <h3 className="text-lg font-bold text-slate-800 mb-6">Stock Movement Trends</h3>
                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={stats?.recentMovements}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis
                                    dataKey="name"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#94a3b8', fontSize: 12 }}
                                    dy={10}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#94a3b8', fontSize: 12 }}
                                />
                                <Tooltip
                                    cursor={{ fill: '#f8fafc' }}
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                />
                                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                                    {stats?.recentMovements?.map((entry: any, index: number) => (
                                        <Cell key={`cell-${index}`} fill={entry.value > 50 ? '#4f46e5' : '#6366f1'} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <h3 className="text-lg font-bold text-slate-800 mb-4">Quick Actions</h3>
                    <div className="space-y-3">
                        {[
                            { name: 'Register New Product', path: '/dashboard/products' },
                            { name: 'Record Stock Receipt', path: '/dashboard/operations/receipts' },
                            { name: 'Create Delivery Order', path: '/dashboard/operations/deliveries' },
                            { name: 'Internal Transfer', path: '/dashboard/operations/transfers' },
                        ].map((action) => (
                            <Link
                                key={action.name}
                                to={action.path}
                                className="w-full text-left px-4 py-3 rounded-lg border border-slate-100 hover:border-indigo-200 hover:bg-indigo-50 transition-all text-sm font-medium text-slate-700 hover:text-indigo-700 flex justify-between items-center group"
                            >
                                {action.name}
                                <span className="text-slate-300 group-hover:text-indigo-400 transition-colors">→</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
