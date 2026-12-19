import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { donationService } from '../services/donationService';
import FoodCard from '../components/FoodCard';
import {
  HeartHandshake,
  Sprout,
  ArrowRight,
  ShieldCheck,
  Truck,
  Users,
  Utensils,
  ChevronDown,
  Clock,
  CheckCircle2,
  Leaf,
} from 'lucide-react';

const HomePage = () => {
  const [featuredDonations, setFeaturedDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFaq, setActiveFaq] = useState(null);

  useEffect(() => {
    const loadFeatured = async () => {
      try {
        const res = await donationService.getDonations({ limit: 3, status: 'Available' });
        if (res.success && res.data) {
          setFeaturedDonations(res.data);
        }
      } catch (err) {
        console.error('Failed to load featured food:', err);
      } finally {
        setLoading(false);
      }
    };
    loadFeatured();
  }, []);

  const faqs = [
    {
      q: 'Who is eligible to donate surplus food on NourishLink?',
      a: 'Any individual, restaurant, caterer, banquet hall, grocery store, or corporate kitchen with surplus edible, hygienic food can register as a Donor and list items for donation.',
    },
    {
      q: 'Who can request and collect food donations?',
      a: 'Registered NGOs, orphanages, old age homes, food banks, and charitable community organizations can register as Receivers to browse, request, and collect surplus food.',
    },
    {
      q: 'How does pickup coordination and verification work?',
      a: 'When an NGO requests a pickup, the donor accepts it. The status then moves from Pending to Accepted, then Picked Up, and finally Delivered. Each step is recorded in the donation activity history.',
    },
    {
      q: 'Is there any fee to use the platform?',
      a: 'No, NourishLink is a 100% free community platform dedicated to eradicating hunger and achieving zero food waste.',
    },
  ];

  return (
    <div className="animate-fade-in">
      {/* ── HERO SECTION ──────────────────────────────────────────────────────── */}
      <section
        style={{
          position: 'relative',
          padding: '4.75rem 0 4.5rem 0',
          background:
            'radial-gradient(circle at 85% 15%, rgba(197, 223, 211, 0.45) 0%, transparent 45%), linear-gradient(180deg, var(--cream-50) 0%, var(--cream-100) 100%)',
          overflow: 'hidden',
          borderBottom: '1px solid var(--border-color)',
        }}
      >
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '3.25rem',
              alignItems: 'center',
            }}
          >
            {/* Left Content */}
            <div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.42rem 1rem',
                  background: 'var(--primary-100)',
                  color: 'var(--forest-900)',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  marginBottom: '1.35rem',
                  border: '1px solid var(--primary-200)',
                }}
              >
                <Sprout size={15} style={{ color: 'var(--forest-700)' }} />
                Zero Food Waste Movement
              </div>

              <h1
                style={{
                  fontSize: 'clamp(2.4rem, 4.8vw, 3.6rem)',
                  fontWeight: 800,
                  lineHeight: 1.1,
                  letterSpacing: '-0.03em',
                  marginBottom: '1.25rem',
                  color: 'var(--forest-950)',
                }}
              >
                Turn Surplus Food Into{' '}
                <span style={{ color: 'var(--forest-700)' }}>Nourishment &amp; Hope.</span>
              </h1>

              <p
                style={{
                  fontSize: '1.08rem',
                  color: 'var(--text-muted)',
                  lineHeight: 1.7,
                  marginBottom: '2.1rem',
                  maxWidth: '520px',
                }}
              >
                Connect restaurants, caterers, and food businesses directly with verified NGOs and shelters in real time. Fast pickup, safe handovers, zero hunger.
              </p>

              <div style={{ display: 'flex', gap: '0.9rem', flexWrap: 'wrap' }}>
                <Link to="/donations/create" className="btn btn-primary btn-lg">
                  <HeartHandshake size={19} /> Donate Food Now
                </Link>
                <Link
                  to="/donations"
                  className="btn btn-secondary btn-lg"
                  style={{ background: 'var(--surface-white)' }}
                >
                  Browse Food <ArrowRight size={18} />
                </Link>
              </div>

              {/* Verified Trust Badges */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginTop: '2.25rem', flexWrap: 'wrap' }}>
                {[
                  '100% Free Service',
                  'Verified NGO Network',
                  'Tracked Pickup Delivery',
                ].map((label) => (
                  <div
                    key={label}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      fontSize: '0.84rem',
                      fontWeight: 600,
                      color: 'var(--text-muted)',
                    }}
                  >
                    <CheckCircle2 size={17} style={{ color: 'var(--forest-700)' }} />
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Graphic / Live Preview Card */}
            <div style={{ position: 'relative' }}>
              <div
                className="card"
                style={{
                  padding: '1.35rem',
                  borderRadius: 'var(--radius-xl)',
                  boxShadow: 'var(--shadow-xl)',
                  background: 'var(--surface-white)',
                }}
              >
                <div
                  style={{
                    position: 'relative',
                    height: '245px',
                    borderRadius: 'var(--radius-lg)',
                    overflow: 'hidden',
                    marginBottom: '1.25rem',
                  }}
                >
                  <img
                    src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80"
                    alt="Community food distribution"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      top: '12px',
                      left: '12px',
                      background: 'rgba(18, 53, 36, 0.9)',
                      color: '#FAF8F5',
                      padding: '0.35rem 0.85rem',
                      borderRadius: 'var(--radius-full)',
                      fontWeight: 700,
                      fontSize: '0.75rem',
                      backdropFilter: 'blur(6px)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                    }}
                  >
                    <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#6EE7B7' }} />
                    100+ Meals Available Now
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem', gap: '0.75rem' }}>
                  <div>
                    <h3 style={{ fontSize: '1.12rem', fontWeight: 700 }}>Fresh Biryani &amp; Curry Servings</h3>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Donated by Taj Imperial Kitchen</p>
                  </div>
                  <span className="badge badge-veg">
                    <Leaf size={11} /> Veg
                  </span>
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    background: 'var(--cream-50)',
                    border: '1px solid var(--border-color)',
                    padding: '0.75rem 0.95rem',
                    borderRadius: 'var(--radius-md)',
                    fontSize: '0.825rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                    <Clock size={15} style={{ color: 'var(--forest-700)' }} />
                    <span>Expires in 4 hours</span>
                  </div>
                  <span className="tabular-nums" style={{ fontWeight: 700, color: 'var(--forest-900)' }}>
                    45 Servings
                  </span>
                </div>
              </div>

              {/* Floating Mini Badge */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '-18px',
                  left: '-14px',
                  padding: '0.8rem 1.15rem',
                  borderRadius: 'var(--radius-lg)',
                  background: 'var(--surface-white)',
                  border: '1px solid var(--border-color)',
                  boxShadow: 'var(--shadow-lg)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                }}
              >
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '10px',
                    background: 'var(--amber-100)',
                    color: 'var(--amber-600)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Truck size={18} />
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '0.88rem', color: 'var(--text-main)' }}>Fast Pickup</div>
                  <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>Avg. 45 min response</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── IMPACT STATS STRIP ────────────────────────────────────────────────── */}
      <section style={{ padding: '2.75rem 0', background: 'var(--forest-950)', color: '#FAF8F5' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '2rem', textAlign: 'center' }}>
            {[
              { value: '50,000+', label: 'Meals Rescued', color: '#9AC7B3' },
              { value: '450+', label: 'Active Food Donors', color: '#FAF8F5' },
              { value: '120+', label: 'Verified NGO Partners', color: '#FCD34D' },
              { value: '18 Tons', label: 'CO₂ Emissions Saved', color: '#9AC7B3' },
            ].map((stat) => (
              <div key={stat.label}>
                <div
                  className="tabular-nums"
                  style={{ fontSize: '2.3rem', fontWeight: 800, color: stat.color, fontFamily: 'var(--font-heading)' }}
                >
                  {stat.value}
                </div>
                <div style={{ fontSize: '0.88rem', color: '#A9BCB2', marginTop: '0.25rem', fontWeight: 500 }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────────────────────── */}
      <section style={{ padding: '5rem 0', background: 'var(--surface-white)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 3.5rem auto' }}>
            <span
              style={{
                fontSize: '0.78rem',
                fontWeight: 700,
                color: 'var(--forest-700)',
                textTransform: 'uppercase',
                letterSpacing: '0.09em',
              }}
            >
              Simple 4-Step Process
            </span>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3.2vw, 2.3rem)', fontWeight: 800, marginTop: '0.45rem' }}>
              How NourishLink Connects Surplus to Need
            </h2>
            <p style={{ color: 'var(--text-muted)', marginTop: '0.75rem', fontSize: '1rem' }}>
              Our transparent, real-time platform simplifies food redistribution from kitchen to community plate.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
            {[
              {
                step: '01',
                title: 'List Surplus Food',
                desc: 'Donors specify food item, servings quantity, veg/non-veg status, location, and expiry window.',
                icon: Utensils,
                bg: 'var(--primary-100)',
                color: 'var(--forest-700)',
              },
              {
                step: '02',
                title: 'NGO Requests Pickup',
                desc: 'Nearby verified shelters and NGOs request available items with intended distribution details.',
                icon: Users,
                bg: 'var(--amber-100)',
                color: 'var(--amber-600)',
              },
              {
                step: '03',
                title: 'Coordinate & Track',
                desc: 'Donor accepts the request. Status moves Pending → Accepted → Picked Up → Delivered with full logs.',
                icon: Truck,
                bg: 'var(--sky-100)',
                color: 'var(--sky-600)',
              },
              {
                step: '04',
                title: 'Community Fed',
                desc: 'Meals reach underprivileged communities safely, logged into transparent platform analytics.',
                icon: ShieldCheck,
                bg: 'var(--indigo-100)',
                color: 'var(--indigo-600)',
              },
            ].map((item) => {
              const StepIcon = item.icon;
              return (
                <div
                  key={item.step}
                  className="card"
                  style={{
                    padding: '1.85rem 1.5rem',
                    background: 'var(--cream-50)',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                    <div
                      style={{
                        width: '50px',
                        height: '50px',
                        borderRadius: '14px',
                        background: item.bg,
                        color: item.color,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <StepIcon size={24} />
                    </div>
                    <span
                      className="tabular-nums"
                      style={{ fontSize: '0.82rem', fontWeight: 800, color: 'var(--text-light)' }}
                    >
                      {item.step}
                    </span>
                  </div>
                  <h3 style={{ fontSize: '1.12rem', fontWeight: 700, marginBottom: '0.5rem' }}>{item.title}</h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── FEATURED RECENT DONATIONS SHOWCASE ────────────────────────────────── */}
      <section style={{ padding: '4.75rem 0', background: 'var(--cream-50)', borderTop: '1px solid var(--border-color)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2.25rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <span
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  color: 'var(--forest-700)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.09em',
                }}
              >
                Real-Time Listings
              </span>
              <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.1rem)', fontWeight: 800, marginTop: '0.3rem' }}>
                Available Surplus Food Listings
              </h2>
            </div>
            <Link to="/donations" className="btn btn-outline btn-sm">
              View All Donations <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid-3">
            {featuredDonations.map((donation) => (
              <FoodCard key={donation._id} donation={donation} />
            ))}
          </div>

          {featuredDonations.length === 0 && !loading && (
            <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
              <p style={{ color: 'var(--text-muted)' }}>
                Explore our catalog to view active food listings in your region.
              </p>
              <Link to="/donations" className="btn btn-primary btn-sm" style={{ marginTop: '1rem' }}>
                Browse Food Catalog
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* ── FAQ SECTION ──────────────────────────────────────────────────────── */}
      <section style={{ padding: '4.75rem 0', background: 'var(--surface-white)', borderTop: '1px solid var(--border-color)' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.75rem' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>Frequently Asked Questions</h2>
            <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
              Everything you need to know about participating in the food rescue network.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {faqs.map((faq, i) => (
              <div
                key={faq.q}
                className="card"
                style={{ padding: '1.25rem 1.4rem', cursor: 'pointer', background: activeFaq === i ? 'var(--cream-50)' : 'var(--surface-white)' }}
                onClick={() => setActiveFaq(activeFaq === i ? null : i)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
                  <span style={{ fontWeight: 700, fontSize: '0.975rem', color: 'var(--text-main)' }}>{faq.q}</span>
                  <ChevronDown
                    size={18}
                    style={{
                      transform: activeFaq === i ? 'rotate(180deg)' : 'none',
                      transition: 'transform 200ms ease',
                      color: 'var(--forest-700)',
                      flexShrink: 0,
                    }}
                  />
                </div>
                {activeFaq === i && (
                  <p
                    style={{
                      marginTop: '0.85rem',
                      fontSize: '0.885rem',
                      color: 'var(--text-muted)',
                      lineHeight: 1.7,
                      borderTop: '1px solid var(--border-color)',
                      paddingTop: '0.85rem',
                    }}
                  >
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CALL TO ACTION BANNER ────────────────────────────────────────────── */}
      <section
        style={{
          padding: '4.75rem 0',
          background: 'linear-gradient(135deg, var(--forest-950) 0%, var(--forest-700) 100%)',
          color: '#FAF8F5',
          textAlign: 'center',
        }}
      >
        <div className="container" style={{ maxWidth: '680px' }}>
          <h2 style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.45rem)', fontWeight: 800, color: '#FAF8F5', marginBottom: '1rem' }}>
            Ready to Help Eradicate Food Waste?
          </h2>
          <p style={{ fontSize: '1.06rem', color: '#D3E3DA', lineHeight: 1.7, marginBottom: '2rem' }}>
            Join hundreds of restaurants, hotels, and charitable trusts already making a daily community difference.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.9rem', flexWrap: 'wrap' }}>
            <Link
              to="/register"
              className="btn btn-lg"
              style={{ background: '#FAF8F5', color: 'var(--forest-900)', fontWeight: 700 }}
            >
              Join As Food Donor / NGO
            </Link>
            <Link
              to="/donations"
              className="btn btn-lg"
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                color: '#FAF8F5',
                border: '1px solid rgba(255, 255, 255, 0.25)',
              }}
            >
              Explore Platform
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
