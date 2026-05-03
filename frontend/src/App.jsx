import { Routes, Route, Link, useLocation, Outlet } from 'react-router-dom';
import CustomerList from './components/CustomerList';
import CustomerDetail from './components/CustomerDetail';
import Dashboard from './pages/Dashboard';
import Customers from './pages/Customers';

function Layout() {
  const location = useLocation();
  const isDashboard = location.pathname === '/';
  const isCustomerDetail = location.pathname.startsWith('/customers/') && location.pathname !== '/customers';

  return (
    <div className="flex h-screen bg-gray-50">
      <div className="w-80 shrink-0 bg-slate-900 overflow-y-auto">
        <div className="p-4 border-b border-slate-700">
          <h1 className="text-lg font-semibold text-white">CRM Dashboard</h1>
        </div>
        <nav className="px-3 py-3">
          <Link
            to="/"
            className={`block rounded-md px-3 py-2 text-sm font-medium ${
              isDashboard ? 'bg-slate-800 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            Overview
          </Link>
          <Link
            to="/customers"
            className={`block mt-1 rounded-md px-3 py-2 text-sm font-medium ${
              location.pathname === '/customers' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            Customers
          </Link>
        </nav>
        {!isDashboard && location.pathname !== '/customers' && (
          <>
            <div className="mx-3 my-2 border-t border-slate-700" />
            <CustomerList />
          </>
        )}
        {isDashboard && <div className="mt-3 px-3"><QuickCustomers /></div>}
      </div>
      <div className="flex-1 overflow-y-auto">
        <Outlet />
      </div>
    </div>
  );
}

function QuickCustomers() {
  return <CustomerList />;
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/customers" element={<Customers />} />
        <Route path="/customers/:id" element={<CustomerDetail />} />
      </Route>
    </Routes>
  );
}
