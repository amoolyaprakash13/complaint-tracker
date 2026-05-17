import { useState, useEffect } from 'react';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const STATUS_COLORS = {
  'Pending': 'bg-yellow-100 text-yellow-800',
  'In Progress': 'bg-blue-100 text-blue-800',
  'Resolved': 'bg-green-100 text-green-800',
};

export default function AdminPanel() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [updating, setUpdating] = useState(null);

  useEffect(() => {
    if (!user || user.role !== 'admin') { navigate('/dashboard'); return; }
    fetchAll();
  }, []);

  const fetchAll = async () => {
    try {
      const { data } = await api.get('/complaints/all');
      setComplaints(data);
    } catch {
      toast.error('Could not load complaints');
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status, adminNote) => {
    setUpdating(id);
    try {
      await api.patch(`/complaints/${id}/status`, { status, adminNote });
      toast.success('Status updated!');
      fetchAll();
    } catch {
      toast.error('Update failed');
    } finally {
      setUpdating(null);
    }
  };

  const deleteComplaint = async (id) => {
    if (!confirm('Delete this complaint?')) return;
    try {
      await api.delete(`/complaints/${id}`);
      toast.success('Deleted');
      fetchAll();
    } catch {
      toast.error('Delete failed');
    }
  };

  const filtered = filter === 'All' ? complaints : complaints.filter(c => c.status === filter);

  const counts = {
    All: complaints.length,
    Pending: complaints.filter(c => c.status === 'Pending').length,
    'In Progress': complaints.filter(c => c.status === 'In Progress').length,
    Resolved: complaints.filter(c => c.status === 'Resolved').length,
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Admin Panel</h1>
        <p className="text-gray-500 text-sm">Manage and resolve all complaints</p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[['Total', counts.All, 'bg-indigo-50 text-indigo-700'],
          ['Pending', counts.Pending, 'bg-yellow-50 text-yellow-700'],
          ['In Progress', counts['In Progress'], 'bg-blue-50 text-blue-700'],
          ['Resolved', counts.Resolved, 'bg-green-50 text-green-700']].map(([label, val, cls]) => (
          <div key={label} className={`rounded-xl p-4 ${cls}`}>
            <p className="text-2xl font-bold">{val}</p>
            <p className="text-sm font-medium">{label}</p>
          </div>
        ))}
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 mb-4 flex-wrap">
        {['All', 'Pending', 'In Progress', 'Resolved'].map(s => (
          <button key={s} onClick={() => setFilter(s)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${filter === s ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
            {s} ({counts[s]})
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-gray-500 text-center py-12">Loading...</p>
      ) : (
        <div className="space-y-4">
          {filtered.map(c => (
            <ComplaintCard key={c._id} c={c} updating={updating} onUpdate={updateStatus} onDelete={deleteComplaint} />
          ))}
        </div>
      )}
    </div>
  );
}

function ComplaintCard({ c, updating, onUpdate, onDelete }) {
  const [note, setNote] = useState(c.adminNote || '');
  const [status, setStatus] = useState(c.status);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="font-semibold text-gray-800">{c.title}</h3>
          <p className="text-xs text-gray-400 mt-0.5">
            By <span className="font-medium text-gray-600">{c.user?.name}</span> ({c.user?.email}) · {c.category}
          </p>
        </div>
        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${{'Pending':'bg-yellow-100 text-yellow-800','In Progress':'bg-blue-100 text-blue-800','Resolved':'bg-green-100 text-green-800'}[c.status]}`}>
          {c.status}
        </span>
      </div>
      <p className="text-gray-600 text-sm mb-4">{c.description}</p>
      <div className="flex flex-col sm:flex-row gap-3">
        <select value={status} onChange={e => setStatus(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400">
          <option>Pending</option>
          <option>In Progress</option>
          <option>Resolved</option>
        </select>
        <input type="text" placeholder="Add admin note (optional)"
          className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          value={note} onChange={e => setNote(e.target.value)} />
        <button onClick={() => onUpdate(c._id, status, note)}
          disabled={updating === c._id}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-indigo-700 transition disabled:opacity-60">
          {updating === c._id ? '...' : 'Update'}
        </button>
        <button onClick={() => onDelete(c._id)}
          className="bg-red-50 text-red-600 px-4 py-2 rounded-lg text-sm hover:bg-red-100 transition">
          Delete
        </button>
      </div>
    </div>
  );
}