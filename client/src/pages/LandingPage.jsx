import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function LandingPage() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
      {/* Navigation */}
      <nav className="fixed top-0 w-full glass-card z-50 border-b border-white/10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-lg flex items-center justify-center">
                <span className="text-2xl">⚖️</span>
              </div>
              <span className="text-xl font-bold text-gradient">Office of the Ombudsman - Sierra Leone</span>
            </div>
            <div className="flex space-x-4">
              <Link to="/track" className="btn-secondary">
                Track Complaint
              </Link>
              <Link to="/admin" className="text-gray-400 hover:text-white transition-colors px-4 py-2">
                Admin
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="container mx-auto px-6 pt-32 pb-20">
        <div className={`max-w-4xl mx-auto text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h1 className="text-6xl md:text-7xl font-bold mb-6">
            Promoting Justice,
            <span className="text-gradient block mt-2">Good Governance</span>
          </h1>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
            The Office of the Ombudsman investigates complaints of maladministration and injustice by Ministries, Departments, and Agencies of the Government of Sierra Leone. File your complaint securely and track its progress transparently.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/submit" className="btn-primary text-lg px-8 py-4">
              📝 Submit Complaint
            </Link>
            <Link to="/track" className="btn-secondary text-lg px-8 py-4">
              🔍 Track Status
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mt-24 max-w-6xl mx-auto">
          <div className="glass-card p-8 animate-fade-in hover:scale-105 transition-transform duration-300">
            <div className="text-5xl mb-4">🤖</div>
            <h3 className="text-2xl font-bold mb-3">AI-Powered</h3>
            <p className="text-gray-400">
              Automatic sentiment analysis and priority detection to ensure urgent cases get immediate attention.
            </p>
          </div>

          <div className="glass-card p-8 animate-fade-in hover:scale-105 transition-transform duration-300" style={{animationDelay: '0.1s'}}>
            <div className="text-5xl mb-4">🔗</div>
            <h3 className="text-2xl font-bold mb-3">Blockchain Verified</h3>
            <p className="text-gray-400">
              Every complaint is cryptographically hashed for tamper-proof records and complete transparency.
            </p>
          </div>

          <div className="glass-card p-8 animate-fade-in hover:scale-105 transition-transform duration-300" style={{animationDelay: '0.2s'}}>
            <div className="text-5xl mb-4">📊</div>
            <h3 className="text-2xl font-bold mb-3">Data Analytics</h3>
            <p className="text-gray-400">
              Ombudsman's office can identify corruption hotspots and patterns across ministries.
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid md:grid-cols-4 gap-6 mt-24 max-w-5xl mx-auto">
          <div className="text-center">
            <div className="text-4xl font-bold text-gradient mb-2">100%</div>
            <div className="text-gray-400">Transparent</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-gradient mb-2">24/7</div>
            <div className="text-gray-400">Accessible</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-gradient mb-2">AI</div>
            <div className="text-gray-400">Powered</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-gradient mb-2">₿</div>
            <div className="text-gray-400">Verified</div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="glass-card p-12 mt-24 max-w-4xl mx-auto text-center animate-glow">
          <h2 className="text-4xl font-bold mb-4">Ready to Make a Difference?</h2>
          <p className="text-xl text-gray-400 mb-8">
            Join thousands of citizens holding officials accountable
          </p>
          <Link to="/submit" className="btn-primary text-lg px-10 py-4">
            File Your Complaint Now
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/10 mt-20 py-8">
        <div className="container mx-auto px-6 text-center text-gray-500">
          <p>Office of the Ombudsman - Sierra Leone | 26 Charlotte Street, Freetown</p>
          <p className="text-sm mt-2">Complaints: +232-99-883-640 | Enquiries: +232-76-945-926</p>
          <p className="text-xs mt-2">Big 5 AI & Blockchain Hackathon Submission</p>
        </div>
      </footer>
    </div>
  );
}
