import React from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Clock,
  UserCheck,
  Leaf,
  Sprout,
  Utensils,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react';
import { getBackendURL } from '../services/api';

const FoodCard = ({ donation, onRequestClick, isDonorView = false }) => {
  if (!donation) return null;

  const {
    _id,
    foodName,
    description,
    category,
    quantity,
    unit,
    foodType,
    expiryDate,
    city,
    image,
    status,
    donor,
  } = donation;

  const calculateRemaining = () => {
    const diff = new Date(expiryDate) - new Date();
    if (diff <= 0) return { expired: true, text: 'Expired' };
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);
    if (days > 0) return { expired: false, text: `${days}d ${hours % 24}h left`, urgent: days <= 1 };
    return { expired: false, text: `${hours}h left`, urgent: true };
  };

  const timeLeft = calculateRemaining();

  const getFoodTypeBadge = (type) => {
    switch (type) {
      case 'Veg':
        return (
          <span className="badge badge-veg">
            <Leaf size={11} /> Veg
          </span>
        );
      case 'Non-Veg':
        return (
          <span className="badge badge-nonveg">
            <Utensils size={11} /> Non-Veg
          </span>
        );
      case 'Vegan':
        return (
          <span className="badge badge-vegan">
            <Sprout size={11} /> Vegan
          </span>
        );
      case 'Egg':
        return <span className="badge badge-amber">Egg</span>;
      default:
        return <span className="badge">{type}</span>;
    }
  };

  const getStatusBadge = (st) => {
    switch (st) {
      case 'Available':
        return <span className="badge badge-available">Available</span>;
      case 'Pending':
        return <span className="badge badge-pending">Pending</span>;
      case 'Accepted':
        return <span className="badge badge-approved">Accepted</span>;
      case 'Picked Up':
        return <span className="badge badge-scheduled">Picked Up</span>;
      case 'Delivered':
        return (
          <span className="badge badge-completed">
            <CheckCircle2 size={11} /> Delivered
          </span>
        );
      default:
        return <span className="badge badge-rejected">{st}</span>;
    }
  };

  const defaultFoodImages = {
    'Cooked Meals': 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80',
    'Packaged Food': 'https://images.unsplash.com/photo-1584473457406-6240486418e9?auto=format&fit=crop&w=600&q=80',
    'Fruits & Vegetables': 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=600&q=80',
    'Bakery & Bread': 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80',
    'Dairy & Beverages': 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=600&q=80',
    'Grains & Pulses': 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80',
  };

  const backendUrl = getBackendURL();
  const displayImage = image
    ? image.startsWith('http')
      ? image
      : `${backendUrl}${image.startsWith('/') ? image : `/${image}`}`
    : defaultFoodImages[category] || 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80';

  return (
    <article
      className="card"
      style={{
        padding: 0,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        borderRadius: 'var(--radius-lg)',
      }}
    >
      {/* Image Banner & Overlays */}
      <div style={{ position: 'relative', height: '190px', background: 'var(--cream-100)', overflow: 'hidden' }}>
        <img
          src={displayImage}
          alt={foodName}
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 350ms cubic-bezier(0.16, 1, 0.3, 1)' }}
          onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.04)')}
          onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1.0)')}
          onError={(e) => {
            e.currentTarget.src = 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80';
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(11, 34, 25, 0.22) 0%, transparent 45%, rgba(11, 34, 25, 0.45) 100%)',
            pointerEvents: 'none',
          }}
        />

        {/* Top Badges */}
        <div style={{ position: 'absolute', top: '12px', left: '12px', display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          {getFoodTypeBadge(foodType)}
          {getStatusBadge(status)}
        </div>

        {/* Quantity Pill */}
        <div
          className="tabular-nums"
          style={{
            position: 'absolute',
            bottom: '12px',
            right: '12px',
            background: 'rgba(250, 248, 245, 0.94)',
            color: 'var(--forest-900)',
            padding: '0.28rem 0.72rem',
            borderRadius: 'var(--radius-full)',
            fontSize: '0.78rem',
            fontWeight: 700,
            backdropFilter: 'blur(6px)',
            boxShadow: 'var(--shadow-xs)',
          }}
        >
          {quantity} {unit}
        </div>
      </div>

      {/* Content Body */}
      <div style={{ padding: '1.25rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Category & Expiry row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem', gap: '0.5rem' }}>
          <span
            style={{
              fontSize: '0.72rem',
              fontWeight: 700,
              color: 'var(--forest-700)',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
            }}
          >
            {category}
          </span>
          <span
            className="tabular-nums"
            style={{
              fontSize: '0.74rem',
              fontWeight: 700,
              color: timeLeft.expired ? 'var(--rose-600)' : timeLeft.urgent ? 'var(--amber-600)' : 'var(--text-muted)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.25rem',
            }}
          >
            <Clock size={13} /> {timeLeft.text}
          </span>
        </div>

        {/* Food Title */}
        <h3
          style={{
            fontSize: '1.12rem',
            fontWeight: 700,
            color: 'var(--text-main)',
            marginBottom: '0.4rem',
            lineHeight: 1.3,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {foodName}
        </h3>

        {/* Short Description */}
        <p
          style={{
            fontSize: '0.855rem',
            color: 'var(--text-muted)',
            lineHeight: 1.55,
            marginBottom: '1rem',
            flex: 1,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {description}
        </p>

        {/* Location and Donor info */}
        <div
          style={{
            borderTop: '1px solid var(--border-color)',
            paddingTop: '0.8rem',
            marginBottom: '1rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.38rem',
            fontSize: '0.8rem',
            color: 'var(--text-muted)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <MapPin size={14} style={{ color: 'var(--forest-700)', flexShrink: 0 }} />
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {city}
            </span>
          </div>
          {donor && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <UserCheck size={14} style={{ color: 'var(--forest-500)', flexShrink: 0 }} />
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {donor.organizationName || donor.name}
              </span>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '0.55rem' }}>
          <Link
            to={`/donations/${_id}`}
            className="btn btn-secondary btn-sm"
            style={{ flex: 1 }}
          >
            <span>Details</span>
            <ArrowUpRight size={14} />
          </Link>

          {onRequestClick && status === 'Available' && !timeLeft.expired && (
            <button
              onClick={() => onRequestClick(donation)}
              className="btn btn-primary btn-sm"
              style={{ flex: 1.2 }}
            >
              Request Food
            </button>
          )}

          {isDonorView && (
            <Link
              to={`/donations/edit/${_id}`}
              className="btn btn-outline btn-sm"
            >
              Edit
            </Link>
          )}
        </div>
      </div>
    </article>
  );
};

export default FoodCard;
