import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCustomers } from '../hooks/useCRM';

export default function CustomerList() {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();
  const { data: customers, isLoading } = useCustomers(search);

  return (
    <div className="p-3">
      <input
        type="text"
        placeholder="Search name or email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full rounded-md bg-slate-800 px-3 py-2 text-sm text-white placeholder-slate-400 outline-none focus:ring-2 focus:ring-blue-500"
      />
      {isLoading ? (
        <p className="mt-3 text-sm text-slate-500">Loading...</p>
      ) : (
        <ul className="mt-3 space-y-1">
          {customers?.map((c) => (
            <li
              key={c.id}
              onClick={() => navigate(`/customers/${c.id}`)}
              className="cursor-pointer rounded-md px-3 py-2.5 text-sm text-slate-300 hover:bg-slate-800"
            >
              <p className="font-medium text-white">
                {c.first_name} {c.last_name}
              </p>
              <p className="truncate text-xs text-slate-400">{c.email}</p>
              <p className="mt-1 text-xs text-slate-500">
                {c.orders_count} orders &middot; ${parseFloat(c.total_spent).toLocaleString()}
              </p>
            </li>
          ))}
          {customers?.length === 0 && (
            <p className="mt-3 text-sm text-slate-500">No customers found</p>
          )}
        </ul>
      )}
    </div>
  );
}
