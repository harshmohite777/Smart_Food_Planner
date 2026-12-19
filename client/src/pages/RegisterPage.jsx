import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { HeartHandshake, Utensils, Building2, Truck, ArrowRight, CheckCircle2 } from 'lucide-react';

const RegisterPage = () => {
  const [role, setRole] = useState('donor');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    organizationName: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    try {
      setLoading(true);
      setError('');
      const res = await register({
        ...formData,
        role,
      });

      if (res.success) {
        if (role === 'donor') navigate('/donor-dashboard');
        else if (role === 'receiver') navigate('/receiver-dashboard');
        else if (role === 'volunteer') navigate('/volunteer-dashboard');
        else navigate('/');
      } else {
        setError(res.message || 'Registration failed. Please check inputs.');
      }
    } catch (err) {
      setError('An error occurred during registration. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const roleOptions = [
    { id: 'donor', label: 'Donor', icon: Utensils, activeBorder: 'var(--forest-700)', activeBg: 'var(--primary-100)', activeColor: 'var(--forest-900)' },
    { id: 'receiver', label: 'NGO / Receiver', icon: Building2, activeBorder: 'var(--amber-600)', activeBg: 'var(--amber-50)', activeColor: 'var(--amber-800)' },
    { id: 'volunteer', label: 'Volunteer', icon: Truck, activeBorder: 'var(--indigo-600)', activeBg: 'var(--indigo-50)', activeColor: 'var(--indigo-800)' },
  ];

  return (
    <div
      style={{
        minHeight: 'calc(100vh - 72px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2.75rem 1.25rem',
        background: 'linear-gradient(135deg, var(--cream-50) 0%, var(--cream-100) 100%)',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '1080px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          background: 'var(--surface-white)',
          borderRadius: 'var(--radius-xl)',
          border: '1px solid var(--border-color)',
          boxShadow: 'var(--shadow-xl)',
          overflow: 'hidden',
        }}
      >
        {/* Left Forest Brand Panel */}
        <div
          style={{
            background: 'linear-gradient(160deg, var(--forest-950) 0%, var(--forest-700) 100%)',
            color: '#FAF8F5',
            padding: '2.75rem 2.25rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '2rem',
          }}
        >
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.65rem', marginBottom: '2rem' }}>
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '11px',
                  background: 'rgba(255, 255, 255, 0.14)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <HeartHandshake size={22} />
              </div>
              <span style={{ fontSize: '1.2rem', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>
                NourishLink
              </span>
            </div>

            <h1 style={{ fontSize: '1.95rem', fontWeight: 800, color: '#FAF8F5', lineHeight: 1.2, marginBottom: '0.9rem' }}>
              Join the zero-waste food rescue network.
            </h1>
            <p style={{ fontSize: '0.92rem', color: '#C5DFD3', lineHeight: 1.65 }}>
              Whether you are a restaurant with surplus meals, a registered NGO, or a volunteer courier, your role makes direct local impact.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {[
              'Free onboarding for donors, NGOs & volunteers',
              'Verified pickup & handover status tracking',
              'Live impact metrics and notifications',
            ].map((point) => (
              <div key={point} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.85rem', color: '#E3EFE9' }}>
                <CheckCircle2 size={16} style={{ color: '#9AC7B3', flexShrink: 0 }} />
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Form Panel */}
        <div style={{ padding: '2.5rem 2.25rem' }}>
          <div style={{ marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.65rem', fontWeight: 800, color: 'var(--text-main)' }}>Create Account</h2>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
              Select your role and complete your profile details
            </p>
          </div>

          {/* Role Switcher */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.65rem', marginBottom: '1.5rem' }}>
            {roleOptions.map((opt) => {
              const RoleIcon = opt.icon;
              const isSelected = role === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setRole(opt.id)}
                  style={{
                    padding: '0.78rem 0.5rem',
                    borderRadius: 'var(--radius-md)',
                    border: '2px solid',
                    borderColor: isSelected ? opt.activeBorder : 'var(--border-color)',
                    background: isSelected ? opt.activeBg : 'var(--surface-white)',
                    color: isSelected ? opt.activeColor : 'var(--text-muted)',
                    fontWeight: 700,
                    fontSize: '0.82rem',
                    cursor: 'pointer',
                    transition: 'all var(--trans-fast)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.4rem',
                  }}
                >
                  <RoleIcon size={15} />
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>

          {error && (
            <div
              style={{
                background: 'var(--rose-50)',
                color: 'var(--rose-600)',
                border: '1px solid var(--rose-200)',
                borderRadius: 'var(--radius-md)',
                padding: '0.75rem 1rem',
                fontSize: '0.85rem',
                marginBottom: '1.25rem',
              }}
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-grid-2">
              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  className="form-input"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Rajesh Malhotra"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  className="form-input"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@email.com"
                  required
                />
              </div>
            </div>

            <div className="form-grid-2">
              <div className="form-group">
                <label className="form-label">Mobile Number *</label>
                <input
                  type="tel"
                  name="phone"
                  className="form-input"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="10-digit number (e.g. 9812345678)"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  {role === 'donor' ? 'Restaurant / Business / Entity' : 'NGO / Trust Organization Name'}
                </label>
                <input
                  type="text"
                  name="organizationName"
                  className="form-input"
                  value={formData.organizationName}
                  onChange={handleChange}
                  placeholder={role === 'donor' ? 'e.g. Taj Caterers' : 'e.g. Feeding India Trust'}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Street Address *</label>
              <input
                type="text"
                name="address"
                className="form-input"
                value={formData.address}
                onChange={handleChange}
                placeholder="Plot / Street / Landmark"
                required
              />
            </div>

            <div className="form-grid-3">
              <div className="form-group">
                <label className="form-label">City *</label>
                <input
                  type="text"
                  name="city"
                  className="form-input"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="New Delhi"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">State *</label>
                <input
                  type="text"
                  name="state"
                  className="form-input"
                  value={formData.state}
                  onChange={handleChange}
                  placeholder="Delhi"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Pincode *</label>
                <input
                  type="text"
                  name="pincode"
                  className="form-input"
                  value={formData.pincode}
                  onChange={handleChange}
                  placeholder="110001"
                  required
                />
              </div>
            </div>

            <div className="form-grid-2">
              <div className="form-group">
                <label className="form-label">Password *</label>
                <input
                  type="password"
                  name="password"
                  className="form-input"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Minimum 6 characters"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Confirm Password *</label>
                <input
                  type="password"
                  name="confirmPassword"
                  className="form-input"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Re-enter password"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-lg"
              disabled={loading}
              style={{ width: '100%', marginTop: '0.5rem' }}
            >
              {loading ? 'Creating Account...' : 'Complete Registration'} <ArrowRight size={18} />
            </button>
          </form>

          <div
            style={{
              textAlign: 'center',
              marginTop: '1.5rem',
              paddingTop: '1.25rem',
              borderTop: '1px solid var(--border-color)',
              fontSize: '0.875rem',
              color: 'var(--text-muted)',
            }}
          >
            Already have an account?{' '}
            <Link to="/login" style={{ color: 'var(--forest-700)', fontWeight: 700 }}>
              Sign In Here
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
