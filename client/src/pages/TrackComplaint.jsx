import { useState } from 'react';
import { Link } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function TrackComplaint() {
  const [referenceNo, setReferenceNo] = useState('');
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setComplaint(null);

    try {
      const response = await fetch(`${API_URL}/api/complaints/${referenceNo}`);
      const data = await response.json();

      if (data.success) {
        setComplaint(data.complaint);
      } else {
        setError(data.error || 'Complaint not found');
      }
    } catch (err) {
      setError('Failed to fetch complaint: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      SUBMITTED: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
      UNDER_REVIEW: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
      INVESTIGATING: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
      RESOLVED: 'bg-green-500/20 text-green-300 border-green-500/30',
      REJECTED: 'bg-red-500/20 text-red-300 border-red-500/30',
    };
    return colors[status] || 'bg-gray-500/20 text-gray-300 border-gray-500/30';
  };

  const getPriorityColor = (priority) => {
    const colors = {
      HIGH: 'bg-red-500/20 text-red-300',
      MEDIUM: 'bg-yellow-500/20 text-yellow-300',
      LOW: 'bg-green-500/20 text-green-300',
    };
    return colors[priority] || 'bg-gray-500/20 text-gray-300';
  };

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
            <Link to="/admin" className="btn-secondary">Admin Dashboard</Link>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold mb-4 text-gradient">Track Your Complaint</h1>
          <p className="text-gray-400 mb-8">
            Enter your reference number to check the status of your complaint
          </p>

          {/* Search Form */}
          <form onSubmit={handleSearch} className="glass-card p-8 mb-8">
            <div className="flex gap-4">
              <input
                type="text"
                value={referenceNo}
                onChange={(e) => setReferenceNo(e.target.value)}
                placeholder="Enter reference number (e.g., OMB-XXXXX-XXXX)"
                className="input-field flex-1"
                required
              />
              <button
                type="submit"
                disabled={loading}
                className="btn-primary px-8"
              >
                {loading ? 'Searching...' : '🔍 Search'}
              </button>
            </div>
          </form>

          {/* Error Message */}
          {error && (
            <div className="glass-card p-6 mb-8 border-red-500/50 bg-red-500/10 animate-fade-in">
              <div className="flex items-center space-x-3">
                <span className="text-3xl">❌</span>
                <p className="text-red-300">{error}</p>
              </div>
            </div>
          )}

          {/* Complaint Details */}
          {complaint && (
            <div className="animate-fade-in space-y-6">
              {/* Status Card */}
              <div className="glass-card p-8">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-sm text-gray-400 mb-1">Reference Number</p>
                    <p className="text-3xl font-bold text-primary-400">{complaint.referenceNo}</p>
                  </div>
                  <div className={`status-badge border ${getStatusColor(complaint.status)}`}>
                    {complaint.status.replace('_', ' ')}
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-4 mb-6">
                  <div>
                    <p className="text-sm text-gray-400 mb-1">Priority</p>
                    <div className={`status-badge ${getPriorityColor(complaint.priority)}`}>
                      {complaint.priority || 'N/A'}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1">Sentiment</p>
                    <div className="text-white">
                      {complaint.sentiment === 'NEGATIVE' && '😟 Negative'}
                      {complaint.sentiment === 'NEUTRAL' && '😐 Neutral'}
                      {complaint.sentiment === 'POSITIVE' && '😊 Positive'}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1">Submitted</p>
                    <p className="text-white">{new Date(complaint.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-6">
                  <h3 className="text-xl font-bold mb-3">{complaint.title}</h3>
                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-gray-400">Category</p>
                      <p className="text-white capitalize">{complaint.category.replace('_', ' ')}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">Ministry</p>
                      <p className="text-white capitalize">{complaint.ministry.replace('_', ' ')}</p>
                    </div>
                  </div>
                  <p className="text-gray-300 leading-relaxed">{complaint.description}</p>
                </div>

                {complaint.location && (
                  <div className="border-t border-white/10 pt-6 mt-6">
                    <p className="text-sm text-gray-400 mb-1">Location</p>
                    <p className="text-white">📍 {complaint.location}</p>
                  </div>
                )}
              </div>

              {/* Timeline */}
              <div className="glass-card p-8">
                <h3 className="text-2xl font-bold mb-6">Complaint Timeline</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                      <span className="text-green-400">✓</span>
                    </div>
                    <div>
                      <p className="font-semibold">Complaint Submitted</p>
                      <p className="text-sm text-gray-400">{new Date(complaint.createdAt).toLocaleString()}</p>
                    </div>
                  </div>

                  {complaint.status !== 'SUBMITTED' && (
                    <div className="flex items-start space-x-4">
                      <div className="w-10 h-10 rounded-full bg-primary-500/20 flex items-center justify-center flex-shrink-0">
                        <span className="text-primary-400">⏳</span>
                      </div>
                      <div>
                        <p className="font-semibold">Status Updated to {complaint.status.replace('_', ' ')}</p>
                        <p className="text-sm text-gray-400">{new Date(complaint.updatedAt).toLocaleString()}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex justify-center">
                <Link to="/submit" className="btn-secondary">
                  Submit Another Complaint
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
