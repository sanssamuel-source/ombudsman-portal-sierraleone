import { useState } from 'react';
import { Link } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function SubmitComplaint() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [referenceNo, setReferenceNo] = useState('');
  const [gpsCoords, setGpsCoords] = useState({ lat: null, lng: null });
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    ministry: '',
    officialName: '',
    submitterName: '',
    email: '',
    phone: '',
    location: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const getGPSLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setGpsCoords({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
          alert(`GPS captured: ${position.coords.latitude}, ${position.coords.longitude}`);
        },
        (error) => {
          alert('Unable to get GPS location: ' + error.message);
        }
      );
    } else {
      alert('Geolocation is not supported by this browser.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/complaints`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          gpsLat: gpsCoords.lat,
          gpsLng: gpsCoords.lng
        }),
      });

      const data = await response.json();

      if (data.success) {
        setReferenceNo(data.referenceNo);
        setSuccess(true);
      } else {
        alert('Error: ' + data.error);
      }
    } catch (error) {
      alert('Failed to submit complaint: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 flex items-center justify-center p-6">
        <div className="glass-card p-12 max-w-2xl w-full text-center animate-fade-in">
          <div className="text-6xl mb-6">✅</div>
          <h2 className="text-4xl font-bold mb-4 text-gradient">Complaint Submitted Successfully!</h2>
          <p className="text-gray-400 mb-8">Your complaint has been recorded and will be reviewed by the Ombudsman's office.</p>
          
          <div className="glass-card p-6 mb-8">
            <p className="text-sm text-gray-400 mb-2">Your Reference Number</p>
            <p className="text-3xl font-bold text-primary-400">{referenceNo}</p>
            <p className="text-sm text-gray-500 mt-4">Save this number to track your complaint</p>
          </div>

          <div className="flex gap-4 justify-center">
            <Link to={`/track`} className="btn-primary">
              Track This Complaint
            </Link>
            <Link to="/" className="btn-secondary">
              Back to Home
            </Link>
          </div>
        </div>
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
              <span className="text-xl font-bold text-gradient">Ombudsman Portal</span>
            </Link>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-6 py-12">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-5xl font-bold mb-4 text-gradient">Submit a Complaint</h1>
          <p className="text-gray-400 mb-8">
            Report misconduct by government officials. All information is confidential and protected.
          </p>

          <form onSubmit={handleSubmit} className="glass-card p-8 space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Complaint Title *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                className="input-field"
                placeholder="Brief summary of the issue"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Detailed Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                rows={6}
                className="input-field"
                placeholder="Provide full details of the incident, including dates, locations, and any witnesses"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">Category *</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                  className="input-field"
                >
                  <option value="">Select category</option>
                  <option value="corruption">Corruption</option>
                  <option value="abuse_of_power">Abuse of Power</option>
                  <option value="negligence">Negligence</option>
                  <option value="harassment">Harassment</option>
                  <option value="fraud">Fraud</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Ministry/Department *</label>
                <select
                  name="ministry"
                  value={formData.ministry}
                  onChange={handleChange}
                  required
                  className="input-field"
                >
                  <option value="">Select ministry/department</option>
                  <option value="health">Ministry of Health and Sanitation</option>
                  <option value="education">Ministry of Basic and Senior Secondary Education</option>
                  <option value="finance">Ministry of Finance</option>
                  <option value="agriculture">Ministry of Agriculture and Food Security</option>
                  <option value="transport">Ministry of Transport and Aviation</option>
                  <option value="justice">Ministry of Justice and Attorney General</option>
                  <option value="local_govt">Ministry of Local Government</option>
                  <option value="energy">Ministry of Energy</option>
                  <option value="water">Ministry of Water Resources</option>
                  <option value="social_welfare">Ministry of Social Welfare</option>
                  <option value="police">Sierra Leone Police</option>
                  <option value="nra">National Revenue Authority</option>
                  <option value="edsa">Electricity Distribution and Supply Authority (EDSA)</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Official's Name (Optional)</label>
              <input
                type="text"
                name="officialName"
                value={formData.officialName}
                onChange={handleChange}
                className="input-field"
                placeholder="Name of the official involved"
              />
            </div>

            <div className="border-t border-white/10 pt-6">
              <h3 className="text-lg font-semibold mb-4">Your Information (Optional)</h3>
              <p className="text-sm text-gray-400 mb-4">
                Providing your information may help with follow-up, but anonymous complaints are also accepted.
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Your Name</label>
                  <input
                    type="text"
                    name="submitterName"
                    value={formData.submitterName}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="Full name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="+232 XX XXX XXX"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">District</label>
                  <select
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className="input-field"
                  >
                    <option value="">Select district</option>
                    <option value="Western Area Urban (Freetown)">Western Area Urban (Freetown)</option>
                    <option value="Western Area Rural">Western Area Rural</option>
                    <option value="Bo">Bo</option>
                    <option value="Bombali">Bombali</option>
                    <option value="Bonthe">Bonthe</option>
                    <option value="Kailahun">Kailahun</option>
                    <option value="Kambia">Kambia</option>
                    <option value="Kenema">Kenema</option>
                    <option value="Koinadugu">Koinadugu</option>
                    <option value="Kono">Kono</option>
                    <option value="Moyamba">Moyamba</option>
                    <option value="Port Loko">Port Loko</option>
                    <option value="Pujehun">Pujehun</option>
                    <option value="Tonkolili">Tonkolili</option>
                    <option value="Karene">Karene</option>
                    <option value="Falaba">Falaba</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="border-t border-white/10 pt-6">
              <button
                type="button"
                onClick={getGPSLocation}
                className="btn-secondary w-full mb-4"
              >
                📍 Capture GPS Location {gpsCoords.lat && `(${gpsCoords.lat.toFixed(4)}, ${gpsCoords.lng.toFixed(4)})`}
              </button>
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                disabled={loading}
                className="btn-primary flex-1"
              >
                {loading ? 'Submitting...' : '📤 Submit Complaint'}
              </button>
              <Link to="/" className="btn-secondary">
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
