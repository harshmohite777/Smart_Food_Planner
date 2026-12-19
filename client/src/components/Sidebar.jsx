import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  PlusCircle,
  Package,
  Inbox,
  User,
  Users,
  UtensilsCrossed,
  Layers,
  BarChart3,
  ScrollText,
  Sliders,
  Compass,
  Truck,
  Bell,
  Sprout,
} from 'lucide-react';

const Sidebar = ({ isOpen = false, onClose }) => {
  const { user, isDonor, isReceiver, isAdmin, isVolunteer } = useAuth();

  const navItemStyle = ({ isActive }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    padding: '0.7rem 0.95rem',
    borderRadius: 'var(--radius-md)',
    fontWeight: isActive ? 700 : 500,
    fontSize: '0.895rem',
    color: isActive ? 'var(--forest-900)' : 'var(--text-muted)',
    backgroundColor: isActive ? 'var(--primary-100)' : 'transparent',
    borderLeft: isActive ? '3px solid var(--forest-700)' : '3px solid transparent',
    transition: 'all var(--trans-fast)',
    marginBottom: '0.2rem',
    textDecoration: 'none',
  });

  const handleLinkClick = () => {
    if (onClose) onClose();
  };

  const roleLabel = isAdmin
    ? 'System Administrator'
    : isDonor
    ? 'Food Donor'
    : isVolunteer
    ? 'Food Rescue Volunteer'
    : 'Registered NGO';

  const avatarBackground = isAdmin
    ? 'linear-gradient(135deg, #9F1239 0%, #E11D48 100%)'
    : isDonor
    ? 'linear-gradient(135deg, #123524 0%, #1B4D3E 100%)'
    : isVolunteer
    ? 'linear-gradient(135deg, #3730A3 0%, #4F46E5 100%)'
    : 'linear-gradient(135deg, #B45309 0%, #D97706 100%)';

  return (
    <aside className={`dashboard-sidebar ${isOpen ? 'open' : ''}`} aria-label="Dashboard Sidebar">
      {/* Role Profile summary header */}
      <div
        style={{
          padding: '1.35rem 1.25rem',
          borderBottom: '1px solid var(--border-color)',
          background: 'var(--cream-50)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '12px',
              background: avatarBackground,
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              fontSize: '1.05rem',
              flexShrink: 0,
              boxShadow: 'var(--shadow-xs)',
            }}
          >
            {user?.name?.charAt(0).toUpperCase() || 'U'}
          </div>
          <div style={{ overflow: 'hidden' }}>
            <div
              style={{
                fontWeight: 700,
                fontSize: '0.94rem',
                color: 'var(--text-main)',
                whiteSpace: 'nowrap',
                textOverflow: 'ellipsis',
                overflow: 'hidden',
              }}
            >
              {user?.name}
            </div>
            <div
              style={{
                fontSize: '0.74rem',
                fontWeight: 600,
                color: 'var(--text-muted)',
                whiteSpace: 'nowrap',
                textOverflow: 'ellipsis',
                overflow: 'hidden',
              }}
            >
              {user?.organizationName || roleLabel}
            </div>
          </div>
        </div>
      </div>

      {/* Nav List */}
      <div style={{ padding: '1.15rem 0.75rem', flex: 1 }}>
        {/* DONOR NAVIGATION */}
        {isDonor && (
          <>
            <div
              style={{
                fontSize: '0.68rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                color: 'var(--text-light)',
                padding: '0.4rem 0.75rem',
                letterSpacing: '0.09em',
              }}
            >
              Donor Portal
            </div>
            <NavLink to="/donor-dashboard" style={navItemStyle} end onClick={handleLinkClick}>
              <LayoutDashboard size={18} /> Dashboard
            </NavLink>
            <NavLink to="/donations/create" style={navItemStyle} onClick={handleLinkClick}>
              <PlusCircle size={18} /> List Surplus Food
            </NavLink>
            <NavLink to="/donations/my" style={navItemStyle} onClick={handleLinkClick}>
              <Package size={18} /> My Food Listings
            </NavLink>
            <NavLink to="/requests" style={navItemStyle} onClick={handleLinkClick}>
              <Inbox size={18} /> Received Requests
            </NavLink>
            <NavLink to="/donations" style={navItemStyle} onClick={handleLinkClick}>
              <Compass size={18} /> Browse Platform
            </NavLink>
          </>
        )}

        {/* RECEIVER / NGO NAVIGATION */}
        {isReceiver && (
          <>
            <div
              style={{
                fontSize: '0.68rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                color: 'var(--text-light)',
                padding: '0.4rem 0.75rem',
                letterSpacing: '0.09em',
              }}
            >
              NGO Distribution Hub
            </div>
            <NavLink to="/receiver-dashboard" style={navItemStyle} end onClick={handleLinkClick}>
              <LayoutDashboard size={18} /> Dashboard
            </NavLink>
            <NavLink to="/donations" style={navItemStyle} onClick={handleLinkClick}>
              <Compass size={18} /> Explore Surplus Food
            </NavLink>
            <NavLink to="/requests" style={navItemStyle} onClick={handleLinkClick}>
              <Package size={18} /> My Food Requests
            </NavLink>
          </>
        )}

        {/* VOLUNTEER NAVIGATION */}
        {isVolunteer && (
          <>
            <div
              style={{
                fontSize: '0.68rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                color: 'var(--text-light)',
                padding: '0.4rem 0.75rem',
                letterSpacing: '0.09em',
              }}
            >
              Volunteer Hub
            </div>
            <NavLink to="/volunteer-dashboard" style={navItemStyle} end onClick={handleLinkClick}>
              <LayoutDashboard size={18} /> Dashboard
            </NavLink>
            <NavLink to="/donations" style={navItemStyle} onClick={handleLinkClick}>
              <Compass size={18} /> Browse Pickups
            </NavLink>
            <NavLink to="/requests" style={navItemStyle} onClick={handleLinkClick}>
              <Truck size={18} /> My Deliveries
            </NavLink>
          </>
        )}

        {/* ADMIN NAVIGATION */}
        {isAdmin && (
          <>
            <div
              style={{
                fontSize: '0.68rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                color: 'var(--text-light)',
                padding: '0.4rem 0.75rem',
                letterSpacing: '0.09em',
              }}
            >
              Admin Console
            </div>
            <NavLink to="/admin" style={navItemStyle} end onClick={handleLinkClick}>
              <LayoutDashboard size={18} /> Overview
            </NavLink>
            <NavLink to="/admin/users" style={navItemStyle} onClick={handleLinkClick}>
              <Users size={18} /> User Management
            </NavLink>
            <NavLink to="/admin/donations" style={navItemStyle} onClick={handleLinkClick}>
              <UtensilsCrossed size={18} /> All Food Donations
            </NavLink>
            <NavLink to="/admin/requests" style={navItemStyle} onClick={handleLinkClick}>
              <Inbox size={18} /> Request Oversight
            </NavLink>
            <NavLink to="/admin/categories" style={navItemStyle} onClick={handleLinkClick}>
              <Layers size={18} /> Category Manager
            </NavLink>
            <NavLink to="/admin/reports" style={navItemStyle} onClick={handleLinkClick}>
              <BarChart3 size={18} /> Analytics & Reports
            </NavLink>
            <NavLink to="/admin/activity-logs" style={navItemStyle} onClick={handleLinkClick}>
              <ScrollText size={18} /> Activity Logs
            </NavLink>
            <NavLink to="/admin/settings" style={navItemStyle} onClick={handleLinkClick}>
              <Sliders size={18} /> System Settings
            </NavLink>
          </>
        )}

        {/* GENERAL LINKS */}
        <div
          style={{
            fontSize: '0.68rem',
            fontWeight: 700,
            textTransform: 'uppercase',
            color: 'var(--text-light)',
            padding: '1.1rem 0.75rem 0.4rem 0.75rem',
            letterSpacing: '0.09em',
          }}
        >
          Account
        </div>
        <NavLink to="/profile" style={navItemStyle} onClick={handleLinkClick}>
          <User size={18} /> Profile & Security
        </NavLink>
        <NavLink to="/notifications" style={navItemStyle} onClick={handleLinkClick}>
          <Bell size={18} /> Notification Center
        </NavLink>
      </div>

      {/* Footer info pill in sidebar */}
      <div
        style={{
          padding: '0.9rem 1rem',
          margin: '0.75rem',
          background: 'var(--cream-50)',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-color)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.65rem',
        }}
      >
        <div
          style={{
            width: '32px',
            height: '32px',
            borderRadius: '9px',
            background: 'var(--primary-100)',
            color: 'var(--forest-700)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <Sprout size={16} />
        </div>
        <div>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--forest-900)' }}>
            NourishLink ZeroWaste
          </div>
          <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
            Community Rescue Network
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
