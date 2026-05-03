import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { api } from '../api/client';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from 'recharts';

const STATUS_COLORS = {
  completed: '#10b981',
  processing: '#3b82f6',
  'on-hold': '#f59e0b',
  pending: '#9ca3af',
  refunded: '#ef4444',
};

export default function Dashboard() {
  const { data, isLoading } = useQuery({
    queryKey: ['dashboard'],
    queryFn: () => api.get('/dashboard').then((r) => r.data),
  });

  if (isLoading) return <div className="p-8 text-slate-400">Loading...</div>;
  if (!data) return null;

  const statusData = Object.entries(data.statusCounts).map(([status, count]) => ({
    name: status,
    value: count,
    fill: STATUS_COLORS[status] || '#9ca3af',
  }));

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-slate-900">Dashboard</h2>
        <Link
          to="/customers"
          className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          View All Customers
        </Link>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-4 gap-4">
        <StatCard label="Total Customers" value={data.totalCustomers} />
        <StatCard label="Total Revenue" value={`$${data.totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2 })}`} />
        <StatCard label="Total Orders" value={data.totalOrders} />
        <StatCard label="Avg Order Value" value={`$${data.avgOrderValue.toFixed(2)}`} />
      </div>

      {/* CRM Activity */}
      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <h3 className="text-sm font-medium text-slate-500">CRM Activity</h3>
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div>
              <p className="text-2xl font-semibold text-slate-900">{data.crmActivity.totalNotes}</p>
              <p className="text-xs text-slate-500">Notes</p>
            </div>
            <div>
              <p className="text-2xl font-semibold text-slate-900">{data.crmActivity.totalTags}</p>
              <p className="text-xs text-slate-500">Tags</p>
            </div>
          </div>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <h3 className="text-sm font-medium text-slate-500">Quick Stats</h3>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between text-slate-700">
              <span>Completed Orders</span>
              <span className="font-medium">{data.statusCounts.completed || 0}</span>
            </div>
            <div className="flex justify-between text-slate-700">
              <span>Processing</span>
              <span className="font-medium">{data.statusCounts.processing || 0}</span>
            </div>
            <div className="flex justify-between text-slate-700">
              <span>On Hold</span>
              <span className="font-medium">{data.statusCounts['on-hold'] || 0}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-2 gap-6">
        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <h3 className="mb-4 text-sm font-medium text-slate-500">Order Status Distribution</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={statusData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {statusData.map((entry, i) => (
                  <Cell key={i} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <h3 className="mb-4 text-sm font-medium text-slate-500">Top 5 Customers</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={data.topCustomers} layout="vertical">
              <XAxis type="number" tickFormatter={(v) => `$${v}`} fontSize={12} />
              <YAxis dataKey="name" type="category" width={110} fontSize={12} />
              <Tooltip formatter={(v) => `$${v.toLocaleString()}`} />
              <Bar dataKey="total_spent" fill="#1e3a5f" radius={[0, 4, 4, 0]} barSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-1 text-2xl font-semibold text-slate-900">{value}</p>
    </div>
  );
}
