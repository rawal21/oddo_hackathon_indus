

const PagePlaceholder = ({ title }: { title: string }) => (
    <div className="space-y-6">
        <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
            <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors">
                Create New
            </button>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm min-h-[400px] flex items-center justify-center text-slate-400">
            No records found.
        </div>
    </div>
);

export const ReceiptsPage = () => <PagePlaceholder title="Stock Receipts" />;
export const DeliveriesPage = () => <PagePlaceholder title="Delivery Orders" />;
export const TransfersPage = () => <PagePlaceholder title="Internal Transfers" />;
export const AdjustmentsPage = () => <PagePlaceholder title="Inventory Adjustments" />;
export const LedgerPage = () => <PagePlaceholder title="Stock Ledger History" />;
export const SettingsPage = () => <PagePlaceholder title="System Settings" />;

export default PagePlaceholder;
