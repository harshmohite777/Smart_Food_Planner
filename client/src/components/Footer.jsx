import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Heart, ShieldCheck, Sprout } from 'lucide-react';

const Footer = () => {
  return (
    <footer
      style={{
        background: 'var(--forest-950)',
        color: '#C7D8CF',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        paddingTop: '3.75rem',
        paddingBottom: '2rem',
        marginTop: 'auto',
        fontSize: '0.9rem',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: '2.5rem',
            marginBottom: '2.75rem',
          }}
        >
          <div style={{ gridColumn: 'span 1', minWidth: '220px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', marginBottom: '1rem' }}>
              <div
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '11px',
                  background: '#FFFFFF',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '4px',
                  flexShrink: 0,
                }}
              >
                <img
                  src="/mealmitra-icon.png"
                  alt="MealMitra logo"
                  style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
                />
              </div>
              <span
                style={{
                  fontSize: '1.25rem',
                  fontWeight: 800,
                  fontFamily: 'var(--font-heading)',
                  color: '#FAF8F5',
                }}
              >
                Meal<span style={{ color: '#7ED957' }}>Mitra</span>
              </span>
            </div>
            <p style={{ lineHeight: 1.65, fontSize: '0.86rem', marginBottom: '1.25rem', color: '#A9BCB2' }}>
              Eliminating surplus food waste by connecting verified donors with local shelter networks in real-time.
            </p>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  padding: '0.25rem 0.65rem',
                  borderRadius: '9999px',
                  background: 'rgba(154, 199, 179, 0.14)',
                  color: '#C5DFD3',
                  border: '1px solid rgba(154, 199, 179, 0.22)',
                }}
              >
                <Sprout size={12} /> Zero Hunger
              </span>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  padding: '0.25rem 0.65rem',
                  borderRadius: '9999px',
                  background: 'rgba(255, 255, 255, 0.08)',
                  color: '#FAF8F5',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                }}
              >
                <ShieldCheck size={12} /> Verified NGOs
              </span>
            </div>
          </div>

          <div>
            <h4 style={{ color: '#FAF8F5', fontSize: '0.92rem', fontWeight: 700, marginBottom: '1rem' }}>
              Platform
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {[
                { to: '/donations', text: 'Browse Food' },
                { to: '/donations/create', text: 'Donate Surplus' },
                { to: '/about', text: 'Our Mission' },
                { to: '/faq', text: 'FAQ / Help' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    style={{ color: '#A9BCB2', transition: 'color 150ms ease' }}
                    onMouseOver={(e) => (e.currentTarget.style.color = '#FAF8F5')}
                    onMouseOut={(e) => (e.currentTarget.style.color = '#A9BCB2')}
                  >
                    {link.text}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={{ color: '#FAF8F5', fontSize: '0.92rem', fontWeight: 700, marginBottom: '1rem' }}>
              Legal & Support
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {[
                { to: '/privacy-policy', text: 'Privacy Policy' },
                { to: '/terms', text: 'Terms of Service' },
                { to: '/register', text: 'Partner Sign Up' },
                { to: '/contact', text: 'Support & Contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    style={{ color: '#A9BCB2', transition: 'color 150ms ease' }}
                    onMouseOver={(e) => (e.currentTarget.style.color = '#FAF8F5')}
                    onMouseOut={(e) => (e.currentTarget.style.color = '#A9BCB2')}
                  >
                    {link.text}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={{ color: '#FAF8F5', fontSize: '0.92rem', fontWeight: 700, marginBottom: '1rem' }}>
              Get in Touch
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.86rem', color: '#A9BCB2' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                <Mail size={15} style={{ color: '#9AC7B3', flexShrink: 0 }} />
                <span>support@mealmitra.org</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                <Phone size={15} style={{ color: '#9AC7B3', flexShrink: 0 }} />
                <span>+91 98765 43210</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
                <MapPin size={15} style={{ color: '#9AC7B3', marginTop: '2px', flexShrink: 0 }} />
                <span>Green Park, New Delhi, 110016</span>
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            paddingTop: '1.35rem',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
            fontSize: '0.8rem',
            color: '#8FA69A',
          }}
        >
          <div>© {new Date().getFullYear()} MealMitra. All rights reserved.</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            <Link
              to="/privacy-policy"
              style={{ color: '#8FA69A', transition: 'color 150ms' }}
              onMouseOver={(e) => (e.currentTarget.style.color = '#FAF8F5')}
              onMouseOut={(e) => (e.currentTarget.style.color = '#8FA69A')}
            >
              Privacy
            </Link>
            <Link
              to="/terms"
              style={{ color: '#8FA69A', transition: 'color 150ms' }}
              onMouseOver={(e) => (e.currentTarget.style.color = '#FAF8F5')}
              onMouseOut={(e) => (e.currentTarget.style.color = '#8FA69A')}
            >
              Terms
            </Link>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              Made with <Heart size={12} style={{ color: '#FB7185' }} /> for social good
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
