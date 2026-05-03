import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { api } from '../api/client';

const STATUS_COLORS = {
  completed: 'bg-emerald-100 text-emerald-700',
  processing: 'bg-blue-100 text-blue-700',
  'on-hold': 'bg-amber-100 text-amber-700',
  pending: 'bg-gray-100 text-gray-600',
  refunded: 'bg-red-100 text-red-700',
};

export default function Customers() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const navigate = useNavigate();

  const { data: customers, isLoading } = useQuery({
    queryKey: ['customers', search],
    queryFn: () => api.get('/customers', { params: { search } }).then((r) => r.data),
    staleTime: 30_000,
  });

  const { data: allOrders } = useQuery({
    queryKey: ['all-orders'],
    queryFn: async () => {
      if (!customers) return [];
      const results = await Promise.all(
        customers.map((c) => api.get(`/customers/${c.id}/orders`).then((r) => r.data))
      );
      return customers.map((c, i) => ({ customer: c, orders: results[i] }));
    },
    enabled: !!customers,
    staleTime: 30_000,
  });

  const customerOrderMap = {};
  if (allOrders) {
    for (const { customer, orders } of allOrders) {
      customerOrderMap[customer.id] = orders;
    }
  }

  const filteredCustomers = customers?.filter((c) => {
    if (statusFilter === 'all') return true;
    const cOrders = customerOrderMap[c.id];
    if (!cOrders) return false;
    return cOrders.some((o) => o.status === statusFilter);
  });

  const totalRevenue = customers?.reduce((sum, c) => sum + parseFloat(c.total_spent), 0) || 0;
  const totalOrders = Object.values(customerOrderMap).flat().length;

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-slate-900">Customers</h2>
        <button
          onClick={() => navigate('/')}
          className="text-sm text-blue-600 hover:text-blue-700"
        >
          &larr; Back to Dashboard
        </button>
      </div>

      {/* Spend Summary */}
      <div className="mb-6 grid grid-cols-3 gap-4">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">Total Revenue</p>
          <p className="mt-1 text-2xl font-semibold text-slate-900">${totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">Total Customers</p>
          <p className="mt-1 text-2xl font-semibold text-slate-900">{customers?.length || 0}</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">Total Orders</p>
          <p className="mt-1 text-2xl font-semibold text-slate-900">{totalOrders}</p>
        </div>
      </div>

      {/* Status Filter */}
      <div className="mb-4 flex gap-2">
        {['all', 'completed', 'processing', 'on-hold', 'pending', 'refunded'].map((s) => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className={`rounded-full px-3 py-1 text-xs font-medium capitalize transition-colors ${
              statusFilter === s
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <input
        type="text"
        placeholder="Search by name or email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-4 w-full rounded-md border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
      />

      {isLoading ? (
        <p className="text-sm text-slate-400">Loading...</p>
      ) : (
        <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
              <tr>
                <th className="px-6 py-3">Name</th>
                <th className="px-6 py-3">Email</th>
                <th className="px-6 py-3">Order Status</th>
                <th className="px-6 py-3">Total Spent</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredCustomers?.map((c) => {
                const cOrders = customerOrderMap[c.id] || [];
                return (
                  <tr
                    key={c.id}
                    onClick={() => navigate(`/customers/${c.id}`)}
                    className="cursor-pointer hover:bg-slate-50"
                  >
                    <td className="px-6 py-4 font-medium text-slate-900">
                      {c.first_name} {c.last_name}
                    </td>
                    <td className="px-6 py-4 text-slate-500">{c.email}</td>
                    <td className="px-6 py-4">
                      <div className="flex gap-1 flex-wrap">
                        {Object.keys(
                          cOrders.reduce((acc, o) => {
                            acc[o.status] = true;
                            return acc;
                          }, {})
                        ).map((status) => (
                          <span
                            key={status}
                            className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium capitalize ${STATUS_COLORS[status] || STATUS_COLORS.pending}`}
                          >
                            {status}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-900">
                      ${parseFloat(c.total_spent).toLocaleString()}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filteredCustomers?.length === 0 && (
            <p className="py-8 text-center text-sm text-slate-400">No customers found</p>
          )}
        </div>
      )}
    </div>
  );
}
