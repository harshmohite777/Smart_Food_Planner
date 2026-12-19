import React from 'react';

// Responsive Bar Chart Component
export const BarChart = ({ data = [], title = 'Donation Statistics', valueKey = 'count', labelKey = '_id' }) => {
  const maxValue = Math.max(...data.map((d) => d[valueKey] || 0), 1);

  const barColors = [
    'linear-gradient(90deg, #123524 0%, #2D7A62 100%)',
    'linear-gradient(90deg, #1B4D3E 0%, #5DA58B 100%)',
    'linear-gradient(90deg, #D97706 0%, #F59E0B 100%)',
    'linear-gradient(90deg, #0284C7 0%, #38BDF8 100%)',
    'linear-gradient(90deg, #4F46E5 0%, #818CF8 100%)',
    'linear-gradient(90deg, #E11D48 0%, #FB7185 100%)',
  ];

  return (
    <div className="card">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
        <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-main)' }}>
          {title}
        </h3>
        <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>
          {data.length} categories
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
        {data.length === 0 ? (
          <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textAlign: 'center', padding: '1.5rem' }}>
            No data points available
          </div>
        ) : (
          data.map((item, index) => {
            const label = item[labelKey] || 'Unspecified';
            const val = item[valueKey] || 0;
            const percentage = Math.round((val / maxValue) * 100);

            return (
              <div key={label + index} style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.825rem', fontWeight: 600 }}>
                  <span style={{ color: 'var(--text-main)' }}>{label}</span>
                  <span className="tabular-nums" style={{ color: 'var(--text-muted)' }}>
                    {val} listings ({percentage}%)
                  </span>
                </div>
                <div
                  style={{
                    height: '10px',
                    width: '100%',
                    background: 'var(--cream-100)',
                    borderRadius: 'var(--radius-full)',
                    overflow: 'hidden',
                    border: '1px solid var(--border-color)',
                  }}
                >
                  <div
                    style={{
                      height: '100%',
                      width: `${percentage}%`,
                      background: barColors[index % barColors.length],
                      borderRadius: 'var(--radius-full)',
                      transition: 'width 600ms cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  />
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

// SVG Donut Breakdown Component
export const DonutChart = ({ data = [], title = 'Distribution by Type' }) => {
  const total = data.reduce((sum, item) => sum + (item.count || 0), 0);
  const safeTotal = total || 1;

  const colorPalette = ['#1B4D3E', '#5DA58B', '#D97706', '#0284C7', '#4F46E5', '#E11D48'];

  const size = 148;
  const strokeWidth = 20;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  let cumulativePercent = 0;

  return (
    <div className="card">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
        <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-main)' }}>
          {title}
        </h3>
        <span className="tabular-nums" style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>
          Total: {total}
        </span>
      </div>

      {data.length === 0 ? (
        <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textAlign: 'center', padding: '1.5rem' }}>
          No distribution data available
        </div>
      ) : (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1.75rem', flexWrap: 'wrap' }}>
          {/* SVG Ring */}
          <div style={{ position: 'relative', width: `${size}px`, height: `${size}px`, flexShrink: 0, margin: '0 auto' }}>
            <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform: 'rotate(-90deg)' }}>
              <circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke="var(--cream-100)"
                strokeWidth={strokeWidth}
              />
              {data.map((item, idx) => {
                const count = item.count || 0;
                const percent = count / safeTotal;
                const dashLength = percent * circumference;
                const dashOffset = -cumulativePercent * circumference;
                cumulativePercent += percent;

                return (
                  <circle
                    key={(item._id || 'item') + idx}
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke={colorPalette[idx % colorPalette.length]}
                    strokeWidth={strokeWidth}
                    strokeDasharray={`${dashLength} ${circumference}`}
                    strokeDashoffset={dashOffset}
                    strokeLinecap="butt"
                    style={{ transition: 'stroke-dasharray 500ms ease' }}
                  />
                );
              })}
            </svg>
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                pointerEvents: 'none',
              }}
            >
              <span className="tabular-nums" style={{ fontSize: '1.4rem', fontWeight: 800, fontFamily: 'var(--font-heading)', color: 'var(--text-main)', lineHeight: 1 }}>
                {total}
              </span>
              <span style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                Items
              </span>
            </div>
          </div>

          {/* Legend */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', flex: 1, minWidth: '180px' }}>
            {data.map((item, idx) => {
              const percentage = Math.round(((item.count || 0) / safeTotal) * 100);
              return (
                <div key={(item._id || 'legend') + idx} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                    <span
                      style={{
                        width: '10px',
                        height: '10px',
                        borderRadius: '3px',
                        background: colorPalette[idx % colorPalette.length],
                        flexShrink: 0,
                      }}
                    />
                    <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>{item._id || 'Standard'}</span>
                  </div>
                  <div className="tabular-nums" style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <span style={{ fontWeight: 700, color: 'var(--forest-700)' }}>{item.count}</span>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.775rem', width: '38px', textAlign: 'right' }}>
                      {percentage}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
