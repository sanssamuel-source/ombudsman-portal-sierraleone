import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function AdminDashboard() {
  const [complaints, setComplaints] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({ ministry: '', status: '', priority: '' });

  useEffect(() => {
    fetchComplaints();
    fetchAnalytics();
  }, [filter]);

  const fetchComplaints = async () => {
    try {
      const params = new URLSearchParams();
      if (filter.ministry) params.append('ministry', filter.ministry);
      if (filter.status) params.append('status', filter.status);
      if (filter.priority) params.append('priority', filter.priority);

      const response = await fetch(`${API_URL}/api/admin/complaints?${params}`);
      const data = await response.json();
      
      if (data.success) {
        setComplaints(data.complaints);
      }
    } catch (error) {
      console.error('Failed to fetch complaints:', error);
    }
  };

  const fetchAnalytics = async () => {
    try {
      const response = await fetch(`${API_URL}/api/admin/analytics`);
      const data = await response.json();
      
      if (data.success) {
        setAnalytics(data.analytics);
      }
    } catch (error) {
      console.error('Failed to fetch analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, newStatus) => {
    try {
      const response = await fetch(`${API_URL}/api/admin/complaints/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });

      const data = await response.json();
      if (data.success) {
        fetchComplaints();
        alert('Status updated successfully');
      }
    } catch (error) {
      alert('Failed to update status: ' + error.message);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      SUBMITTED: 'bg-blue-500/20 text-blue-300',
      UNDER_REVIEW: 'bg-yellow-500/20 text-yellow-300',
      INVESTIGATING: 'bg-purple-500/20 text-purple-300',
      RESOLVED: 'bg-green-500/20 text-green-300',
      REJECTED: 'bg-red-500/20 text-red-300',
    };
    return colors[status] || 'bg-gray-500/20 text-gray-300';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 flex items-center justify-center">
        <div className="text-2xl text-gray-400">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
      {/* Header */}
      <nav className="glass-card border-b border-white/10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-lg flex items-center justify-center">
                <span className="text-2xl">⚖️</span>
              </div>
              <span className="text-xl font-bold text-gradient">Office of the Ombudsman - Sierra Leone</span>
            </Link>
            <div className="text-gray-400">Admin Dashboard</div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-6 py-12">
        <h1 className="text-5xl font-bold mb-8 text-gradient">Admin Dashboard</h1>

        {/* Analytics Cards */}
        {analytics && (
          <div className="grid md:grid-cols-4 gap-6 mb-12">
            <div className="glass-card p-6 hover:scale-105 transition-transform">
              <div className="text-4xl mb-2">📊</div>
              <div className="text-3xl font-bold text-primary-400">{analytics.totalComplaints}</div>
              <div className="text-gray-400">Total Complaints</div>
            </div>

            <div className="glass-card p-6 hover:scale-105 transition-transform">
              <div className="text-4xl mb-2">🆕</div>
              <div className="text-3xl font-bold text-accent-400">{analytics.recentComplaints}</div>
              <div className="text-gray-400">Last 7 Days</div>
            </div>

            <div className="glass-card p-6 hover:scale-105 transition-transform">
              <div className="text-4xl mb-2">🔥</div>
              <div className="text-3xl font-bold text-red-400">
                {analytics.byPriority.find(p => p.priority === 'HIGH')?.count || 0}
              </div>
              <div className="text-gray-400">High Priority</div>
            </div>

            <div className="glass-card p-6 hover:scale-105 transition-transform">
              <div className="text-4xl mb-2">⚠️</div>
              <div className="text-3xl font-bold text-yellow-400">
                {analytics.bySentiment.find(s => s.sentiment === 'NEGATIVE')?.count || 0}
              </div>
              <div className="text-gray-400">Negative Sentiment</div>
            </div>
          </div>
        )}

        {/* Charts */}
        {analytics && (
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* By Ministry */}
            <div className="glass-card p-6">
              <h3 className="text-2xl font-bold mb-6">Complaints by Ministry</h3>
              <div className="space-y-4">
                {analytics.byMinistry.slice(0, 5).map((item) => (
                  <div key={item.ministry}>
                    <div className="flex justify-between mb-2">
                      <span className="capitalize">{item.ministry.replace('_', ' ')}</span>
                      <span className="font-bold">{item.count}</span>
                    </div>
                    <div className="w-full bg-gray-800 rounded-full h-3">
                      <div
                        className="bg-gradient-to-r from-primary-500 to-accent-500 h-3 rounded-full transition-all"
                        style={{ width: `${(item.count / analytics.totalComplaints) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* By Status */}
            <div className="glass-card p-6">
              <h3 className="text-2xl font-bold mb-6">Status Distribution</h3>
              <div className="space-y-4">
                {analytics.byStatus.map((item) => (
                  <div key={item.status} className="flex items-center justify-between">
                    <div className={`status-badge ${getStatusColor(item.status)}`}>
                      {item.status.replace('_', ' ')}
                    </div>
                   <div className="text-2xl font-bold">{item.count}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Filters */}
        <div className="glass-card p-6 mb-8">
          <h3 className="text-xl font-bold mb-4">Filter Complaints</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <select
              value={filter.ministry}
              onChange={(e) => setFilter({ ...filter, ministry: e.target.value })}
              className="input-field"
            >
              <option value="">All Ministries</option>
              <option value="health">Health</option>
              <option value="education">Education</option>
              <option value="finance">Finance</option>
              <option value="agriculture">Agriculture</option>
              <option value="transport">Transport</option>
              <option value="justice">Justice</option>
            </select>

            <select
              value={filter.status}
              onChange={(e) => setFilter({ ...filter, status: e.target.value })}
              className="input-field"
            >
              <option value="">All Statuses</option>
              <option value="SUBMITTED">Submitted</option>
              <option value="UNDER_REVIEW">Under Review</option>
              <option value="INVESTIGATING">Investigating</option>
              <option value="RESOLVED">Resolved</option>
              <option value="REJECTED">Rejected</option>
            </select>

            <select
              value={filter.priority}
              onChange={(e) => setFilter({ ...filter, priority: e.target.value })}
              className="input-field"
            >
              <option value="">All Priorities</option>
              <option value="HIGH">High</option>
              <option value="MEDIUM">Medium</option>
              <option value="LOW">Low</option>
            </select>
          </div>
        </div>

        {/* Complaints Table */}
        <div className="glass-card p-6">
          <h3 className="text-2xl font-bold mb-6">All Complaints ({complaints.length})</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-3 px-4">Reference</th>
                  <th className="text-left py-3 px-4">Title</th>
                  <th className="text-left py-3 px-4">Ministry</th>
                  <th className="text-left py-3 px-4">Priority</th>
                  <th className="text-left py-3 px-4">Status</th>
                  <th className="text-left py-3 px-4">Date</th>
                  <th className="text-left py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {complaints.map((complaint) => (
                  <tr key={complaint.id} className="border-b border-white/5 hover:bg-white/5">
                    <td className="py-3 px-4 font-mono text-sm text-primary-400">{complaint.referenceNo}</td>
                    <td className="py-3 px-4 max-w-xs truncate">{complaint.title}</td>
                    <td className="py-3 px-4 capitalize">{complaint.ministry.replace('_', ' ')}</td>
                    <td className="py-3 px-4">
                      <span className={`status-badge ${complaint.priority === 'HIGH' ? 'bg-red-500/20 text-red-300' : complaint.priority === 'MEDIUM' ? 'bg-yellow-500/20 text-yellow-300' : 'bg-green-500/20 text-green-300'}`}>
                        {complaint.priority}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <select
                        value={complaint.status}
                        onChange={(e) => updateStatus(complaint.id, e.target.value)}
                        className="bg-white/5 border border-white/10 rounded px-2 py-1 text-sm"
                      >
                        <option value="SUBMITTED">Submitted</option>
                        <option value="UNDER_REVIEW">Under Review</option>
                        <option value="INVESTIGATING">Investigating</option>
                        <option value="RESOLVED">Resolved</option>
                        <option value="REJECTED">Rejected</option>
                      </select>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-400">
                      {new Date(complaint.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4">
                      <Link
                        to={`/track?ref=${complaint.referenceNo}`}
                        className="text-primary-400 hover:text-primary-300"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
