import React from 'react';

export interface Influencer {
  id: string;
  name: string;
  city: string;
  post_count: number;
  followers: number;
  buddies: number;
  contribution_score: number;
  is_verified_badge: boolean;
}

interface InfluencersListProps {
  region: string;          // state or district name, used to seed demo data
  level: 'state' | 'district';
}

// Deterministic demo data seeded from region name
function seedDemoInfluencers(region: string, level: 'state' | 'district'): Influencer[] {
  const seed = region.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const names = [
    ['Arjun Mehta', 'Priya Sharma', 'Ravi Kumar', 'Sunita Rao', 'Deepak Verma'],
    ['Kavita Singh', 'Mohammed Ali', 'Anjali Nair', 'Rahul Gupta', 'Meena Patel'],
    ['Suresh Yadav', 'Lakshmi Iyer', 'Vikram Joshi', 'Pooja Reddy', 'Anil Tiwari'],
  ];
  const nameSet = names[(seed % 3)];
  const cities = level === 'state'
    ? [`${region} City`, `North ${region}`, `${region} Central`, `${region} East`, `${region} West`]
    : [`${region} Town`, `${region} Nagar`, `${region} Block A`, `${region} Rural`, `${region} Urban`];

  return nameSet.map((name, i) => {
    const s = (seed + i * 37) % 100;
    const posts    = 12 + (s * 3 + i * 7) % 88;
    const followers = 800 + (s * 41 + i * 113) % 4200;
    const buddies  = 30 + (s * 7 + i * 19) % 170;
    return {
      id: `demo-${i}`,
      name,
      city: cities[i],
      post_count: posts,
      followers,
      buddies,
      contribution_score: posts * 3 + followers * 2 + buddies,
      is_verified_badge: i === 0 || (seed + i) % 4 === 0,
    };
  }).sort((a, b) => b.contribution_score - a.contribution_score);
}

export const InfluencersList: React.FC<InfluencersListProps> = ({ region, level }) => {
  const influencers = seedDemoInfluencers(region, level);
  const maxScore = influencers[0]?.contribution_score ?? 1;

  return (
    <div>
      {/* Header row */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
        <span className="label">Active Influencers · {region}</span>
        <span style={{
          fontSize: 9, fontWeight: 700, letterSpacing: '0.08em',
          padding: '2px 7px', borderRadius: 20,
          background: 'rgba(250,204,21,0.15)',
          border: '1px solid rgba(250,204,21,0.4)',
          color: '#fbbf24',
        }}>
          DEMO
        </span>
      </div>

      {/* Influencer rows */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {influencers.map((inf, i) => (
          <div key={inf.id} style={{
            background: 'var(--bg-elevated)',
            borderRadius: 8,
            padding: '8px 10px',
            borderLeft: `3px solid ${inf.is_verified_badge ? 'var(--nda)' : 'var(--border)'}`,
          }}>
            {/* Name row */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
              <span style={{
                fontSize: 9, fontWeight: 700, color: 'var(--text-muted)',
                minWidth: 14, textAlign: 'right',
              }}>#{i + 1}</span>
              <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)', flex: 1 }}>
                {inf.name}
              </span>
              {inf.is_verified_badge && (
                <span style={{
                  fontSize: 8, fontWeight: 700, color: 'var(--nda)',
                  padding: '1px 5px', borderRadius: 10,
                  background: 'rgba(249,115,22,0.12)',
                  border: '1px solid rgba(249,115,22,0.25)',
                }}>✓ VERIFIED</span>
              )}
            </div>

            {/* City */}
            <div style={{ fontSize: 9, color: 'var(--text-muted)', marginLeft: 20, marginBottom: 5 }}>
              {inf.city}
            </div>

            {/* Score bar */}
            <div style={{ marginLeft: 20 }}>
              <div style={{
                height: 4, borderRadius: 2,
                background: 'var(--bg-surface)',
                overflow: 'hidden', marginBottom: 4,
              }}>
                <div style={{
                  height: '100%',
                  width: `${(inf.contribution_score / maxScore) * 100}%`,
                  background: inf.is_verified_badge ? 'var(--nda)' : 'var(--info)',
                  borderRadius: 2,
                  transition: 'width 0.4s ease',
                }} />
              </div>

              {/* Stats */}
              <div style={{ display: 'flex', gap: 10, fontSize: 9, color: 'var(--text-muted)' }}>
                <span>📝 {inf.post_count} posts</span>
                <span>👥 {inf.followers.toLocaleString('en-IN')} followers</span>
                <span style={{ color: 'var(--text-secondary)', fontWeight: 600, marginLeft: 'auto' }}>
                  {inf.contribution_score.toLocaleString('en-IN')} pts
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer note */}
      <div style={{
        marginTop: 8, fontSize: 9, color: 'var(--text-muted)',
        padding: '6px 8px', background: 'rgba(250,204,21,0.06)',
        border: '1px solid rgba(250,204,21,0.15)', borderRadius: 6,
      }}>
        Demo data only. Connect backend to show real influencers ranked by posts × 3 + followers × 2 + buddies.
      </div>
    </div>
  );
};
