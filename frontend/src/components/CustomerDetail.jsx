import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  useCustomer,
  useCustomerOrders,
  useNotes,
  useTags,
  useAddNote,
  useDeleteNote,
  useResolveNote,
  useAddTag,
  useDeleteTag,
} from '../hooks/useCRM';

const PRESET_TAGS = ['VIP', 'At Risk', 'New Lead', 'Loyal'];

const NOTE_TYPES = ['note', 'call', 'email', 'meeting'];

const TYPE_CONFIG = {
  note: { icon: '📝', label: 'Note', color: 'bg-slate-100 text-slate-600' },
  call: { icon: '📞', label: 'Call', color: 'bg-blue-100 text-blue-600' },
  email: { icon: '📧', label: 'Email', color: 'bg-violet-100 text-violet-600' },
  meeting: { icon: '🤝', label: 'Meeting', color: 'bg-amber-100 text-amber-600' },
};

export default function CustomerDetail() {
  const { id } = useParams();
  const [tab, setTab] = useState('orders');
  const [statusFilter, setStatusFilter] = useState('all');
  const [noteType, setNoteType] = useState('note');
  const [noteContent, setNoteContent] = useState('');
  const [followupDate, setFollowupDate] = useState('');

  const { data: customer } = useCustomer(id);
  const { data: orders } = useCustomerOrders(id);
  const { data: notes } = useNotes(id);
  const { data: tags } = useTags(id);

  const addNote = useAddNote(id);
  const deleteNote = useDeleteNote(id);
  const resolveNote = useResolveNote(id);
  const addTag = useAddTag(id);
  const deleteTag = useDeleteTag(id);

  if (!customer) return <div className="p-8 text-slate-400">Loading...</div>;

  const statuses = ['all', 'completed', 'processing', 'on-hold', 'pending', 'refunded'];
  const filteredOrders = statusFilter === 'all' ? orders : orders?.filter((o) => o.status === statusFilter);
  const totalSpend = orders?.reduce((sum, o) => sum + parseFloat(o.total), 0) || 0;
  const statusBreakdown = orders?.reduce((acc, o) => {
    acc[o.status] = (acc[o.status] || 0) + 1;
    return acc;
  }, {});

  const openNotes = notes?.filter((n) => n.status === 'open') || [];
  const resolvedNotes = notes?.filter((n) => n.status === 'resolved') || [];

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!noteContent.trim()) return;
    addNote.mutate(
      { content: noteContent, type: noteType, followup_date: followupDate || null },
      { onSuccess: () => { setNoteContent(''); setFollowupDate(''); } }
    );
  };

  return (
    <div className="p-6">
      <Link to="/customers" className="mb-4 inline-block text-sm text-blue-600 hover:text-blue-700">
        &larr; Back to Customers
      </Link>

      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-slate-900">
          {customer.first_name} {customer.last_name}
        </h2>
        <p className="mt-1 text-sm text-slate-500">{customer.email}</p>
        <div className="mt-3 grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-slate-500">Phone</span>
            <p className="text-slate-700">{customer.billing.phone}</p>
          </div>
          <div>
            <span className="text-slate-500">Address</span>
            <p className="text-slate-700">
              {customer.billing.address_1}, {customer.billing.city} {customer.billing.postcode},{' '}
              {customer.billing.country}
            </p>
          </div>
        </div>
      </div>

      <div className="mb-6">
        <span className="text-sm font-medium text-slate-500">Tags</span>
        <div className="mt-2 flex flex-wrap gap-2">
          {tags?.map((tag) => (
            <span
              key={tag.id}
              className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700"
            >
              {tag.label}
              <button
                onClick={() => deleteTag.mutate(tag.id)}
                className="ml-0.5 text-blue-400 hover:text-blue-600"
              >
                &times;
              </button>
            </span>
          ))}
          {PRESET_TAGS.filter((t) => !tags?.some((tag) => tag.label === t)).map((label) => (
            <button
              key={label}
              onClick={() => addTag.mutate(label)}
              className="rounded-full border border-dashed border-slate-300 px-3 py-1 text-xs text-slate-400 hover:border-blue-400 hover:text-blue-500"
            >
              + {label}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-4 flex gap-1 border-b border-slate-200">
        {['orders', 'notes'].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 text-sm font-medium capitalize ${
              tab === t
                ? 'border-b-2 border-blue-600 text-blue-600'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            {t} {t === 'notes' && openNotes.length > 0 && (
              <span className="ml-1 rounded-full bg-blue-100 px-1.5 py-0.5 text-xs text-blue-600">{openNotes.length}</span>
            )}
          </button>
        ))}
      </div>

      {tab === 'orders' && (
        <div>
          <div className="mb-4 grid grid-cols-4 gap-3">
            <div className="rounded-lg border border-slate-200 bg-white p-4">
              <p className="text-xs text-slate-500">Total Spent</p>
              <p className="mt-1 text-xl font-semibold text-slate-900">${totalSpend.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-4">
              <p className="text-xs text-slate-500">Completed</p>
              <p className="mt-1 text-xl font-semibold text-emerald-600">{statusBreakdown?.completed || 0}</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-4">
              <p className="text-xs text-slate-500">Processing</p>
              <p className="mt-1 text-xl font-semibold text-blue-600">{statusBreakdown?.processing || 0}</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-4">
              <p className="text-xs text-slate-500">Refunded</p>
              <p className="mt-1 text-xl font-semibold text-red-600">{statusBreakdown?.refunded || 0}</p>
            </div>
          </div>

          <div className="mb-4 flex gap-2">
            {statuses.map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`rounded-full px-3 py-1 text-xs font-medium capitalize transition-colors ${
                  statusFilter === s
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {s === 'all' ? `All (${orders?.length || 0})` : `${s} (${statusBreakdown?.[s] || 0})`}
              </button>
            ))}
          </div>

          <OrdersTab orders={filteredOrders} />
        </div>
      )}

      {tab === 'notes' && (
        <div>
          <form onSubmit={handleAddNote} className="mb-6 rounded-lg border border-slate-200 bg-white p-4">
            <div className="flex gap-3 mb-3">
              <select
                value={noteType}
                onChange={(e) => setNoteType(e.target.value)}
                className="rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              >
                {NOTE_TYPES.map((t) => (
                  <option key={t} value={t}>{TYPE_CONFIG[t].icon} {TYPE_CONFIG[t].label}</option>
                ))}
              </select>
              <input
                type="date"
                value={followupDate}
                onChange={(e) => setFollowupDate(e.target.value)}
                className="rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <textarea
              value={noteContent}
              onChange={(e) => setNoteContent(e.target.value)}
              placeholder="Write a note, call summary, email log..."
              rows={3}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none"
            />
            <div className="mt-2 flex justify-end">
              <button
                type="submit"
                disabled={addNote.isPending}
                className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
              >
                Add Entry
              </button>
            </div>
          </form>

          {openNotes.length === 0 && resolvedNotes.length === 0 ? (
            <p className="text-sm text-slate-400">No communication entries yet</p>
          ) : (
            <div className="space-y-6">
              {openNotes.length > 0 && (
                <div>
                  <h3 className="mb-3 text-sm font-medium text-slate-500 uppercase tracking-wider">Open ({openNotes.length})</h3>
                  <Timeline notes={openNotes} resolveNote={resolveNote} deleteNote={deleteNote} />
                </div>
              )}
              {resolvedNotes.length > 0 && (
                <div>
                  <h3 className="mb-3 text-sm font-medium text-slate-400 uppercase tracking-wider">Resolved ({resolvedNotes.length})</h3>
                  <Timeline notes={resolvedNotes} resolveNote={resolveNote} deleteNote={deleteNote} muted />
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function Timeline({ notes, resolveNote, deleteNote, muted = false }) {
  return (
    <div className="relative border-l-2 border-slate-200 ml-3 space-y-4 pb-2">
      {notes.map((note, i) => (
        <div key={note.id} className={`relative pl-6 ${muted ? 'opacity-60' : ''}`}>
          <div className={`absolute -left-2 top-1 h-3 w-3 rounded-full border-2 border-white ${
            note.type === 'note' ? 'bg-slate-400' :
            note.type === 'call' ? 'bg-blue-400' :
            note.type === 'email' ? 'bg-violet-400' : 'bg-amber-400'
          }`} />
          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${TYPE_CONFIG[note.type]?.color || TYPE_CONFIG.note.color}`}>
                  {TYPE_CONFIG[note.type]?.icon} {TYPE_CONFIG[note.type]?.label}
                </span>
                <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                  note.status === 'open' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'
                }`}>
                  {note.status}
                </span>
                {note.followup_date && (
                  <span className="rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-600">
                    Follow-up: {new Date(note.followup_date).toLocaleDateString()}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400">{new Date(note.created_at).toLocaleString()}</p>
            </div>
            <p className={`mt-3 text-sm ${muted ? 'text-slate-500' : 'text-slate-700'}`}>{note.content}</p>
            <div className="mt-3 flex gap-2">
              {note.status === 'open' && (
                <button
                  onClick={() => resolveNote.mutate(note.id)}
                  className="rounded-md bg-emerald-600 px-3 py-1 text-xs font-medium text-white hover:bg-emerald-700"
                >
                  Resolve
                </button>
              )}
              <button
                onClick={() => deleteNote.mutate(note.id)}
                className="rounded-md text-xs font-medium text-slate-400 hover:text-red-500"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function OrdersTab({ orders }) {
  if (!orders?.length) return <p className="text-sm text-slate-400">No orders yet</p>;

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <div key={order.id} className="rounded-lg border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-sm font-medium text-slate-900">Order #{order.id}</span>
              <p className="text-xs text-slate-500">
                {new Date(order.date_created).toLocaleDateString()}
              </p>
            </div>
            <span className="text-sm font-semibold text-slate-900">${order.total}</span>
          </div>
          <StatusBadge status={order.status} />
          <ul className="mt-3 space-y-1">
            {order.line_items.map((item, i) => (
              <li key={i} className="flex justify-between text-sm text-slate-600">
                <span>
                  {item.name} &times; {item.quantity}
                </span>
                <span>${item.total}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function StatusBadge({ status }) {
  const colors = {
    completed: 'bg-emerald-100 text-emerald-700',
    processing: 'bg-blue-100 text-blue-700',
    'on-hold': 'bg-amber-100 text-amber-700',
    pending: 'bg-gray-100 text-gray-600',
    refunded: 'bg-red-100 text-red-700',
  };
  return (
    <span className={`mt-2 inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${colors[status] || colors.pending}`}>
      {status}
    </span>
  );
}
