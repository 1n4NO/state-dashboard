import React, { useEffect, useRef, useState } from 'react';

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
  region: string;
  level: 'state' | 'district';
}

interface SiasatPost {
  title: string;
  link: string;
  pubDate: string;
}

function seedDemoInfluencers(region: string, level: 'state' | 'district'): Influencer[] {
  const seed = region.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const names = [
    ['Arjun Mehta', 'Priya Sharma', 'Ravi Kumar', 'Sunita Rao', 'Deepak Verma'],
    ['Kavita Singh', 'Mohammed Ali', 'Anjali Nair', 'Rahul Gupta', 'Meena Patel'],
    ['Suresh Yadav', 'Lakshmi Iyer', 'Vikram Joshi', 'Pooja Reddy', 'Anil Tiwari'],
  ];
  const nameSet = names[seed % 3];
  const cities = level === 'state'
    ? [`${region} City`, `North ${region}`, `${region} Central`, `${region} East`, `${region} West`]
    : [`${region} Town`, `${region} Nagar`, `${region} Block A`, `${region} Rural`, `${region} Urban`];

  return nameSet.map((name, i) => {
    const s = (seed + i * 37) % 100;
    const posts     = 12 + (s * 3 + i * 7) % 88;
    const followers = 800 + (s * 41 + i * 113) % 4200;
    const buddies   = 30 + (s * 7 + i * 19) % 170;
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

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1)  return 'just now';
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}

const FEED_URL = 'https://www.siasat.com/feed/';

// Each entry: [proxy_url_builder, xml_extractor]
type ProxyStrategy = {
  build: (target: string) => string;
  extract: (res: Response) => Promise<string>;
};

const PROXY_STRATEGIES: ProxyStrategy[] = [
  // corsproxy.io — returns raw content directly
  {
    build: t => `https://corsproxy.io/?url=${encodeURIComponent(t)}`,
    extract: r => r.text(),
  },
  // allorigins /get — wraps in JSON { contents }
  {
    build: t => `https://api.allorigins.win/get?url=${encodeURIComponent(t)}`,
    extract: async r => (await r.json()).contents as string,
  },
  // codetabs proxy — returns raw content
  {
    build: t => `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(t)}`,
    extract: r => r.text(),
  },
];

function parseItems(xml: string): SiasatPost[] {
  const doc = new DOMParser().parseFromString(xml, 'application/xml');
  if (doc.querySelector('parsererror')) throw new Error('XML parse error');
  return Array.from(doc.querySelectorAll('item')).slice(0, 7).map(item => ({
    title:   item.querySelector('title')?.textContent?.trim() ?? '',
    link:    item.querySelector('link')?.textContent?.trim() ?? '',
    pubDate: item.querySelector('pubDate')?.textContent?.trim() ?? '',
  })).filter(p => p.title && p.link);
}

async function fetchSiasatPosts(): Promise<SiasatPost[]> {
  const errors: string[] = [];
  for (const strategy of PROXY_STRATEGIES) {
    try {
      const res = await fetch(strategy.build(FEED_URL), { signal: AbortSignal.timeout(8000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const xml = await strategy.extract(res);
      const items = parseItems(xml);
      if (items.length > 0) return items;
    } catch (e) {
      errors.push(String(e));
    }
  }
  throw new Error(`All proxies failed: ${errors.join(' | ')}`);
}

export const InfluencersList: React.FC<InfluencersListProps> = ({ region, level }) => {
  const influencers = seedDemoInfluencers(region, level);

  const [tab, setTab]             = useState<'influencers' | 'latest'>('influencers');
  const [posts, setPosts]         = useState<SiasatPost[]>([]);
  const [lastFetch, setLastFetch] = useState<Date | null>(null);
  const [loading, setLoading]     = useState(false);
  const [fetchError, setFetchError] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const loadPosts = () => {
    setLoading(true);
    fetchSiasatPosts()
      .then(p  => { setPosts(p); setLastFetch(new Date()); setFetchError(false); })
      .catch(() => setFetchError(true))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (tab === 'latest') {
      loadPosts();
      intervalRef.current = setInterval(loadPosts, 5 * 60 * 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [tab]);

  const tabStyle = (active: boolean): React.CSSProperties => ({
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: '0.07em',
    textTransform: 'uppercase',
    padding: '3px 10px',
    borderRadius: 20,
    cursor: 'pointer',
    border: 'none',
    background: active ? 'var(--bg-elevated)' : 'transparent',
    color: active ? 'var(--text-primary)' : 'var(--text-muted)',
    transition: 'all 0.15s',
  });

  return (
    <div>
      {/* ── Header ──────────────────────────────────────────────────── */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
        <span className="label">Active Siasat Influencers · {region}</span>
        <span style={{
          fontSize: 9, fontWeight: 700, letterSpacing: '0.08em',
          padding: '2px 7px', borderRadius: 20,
          background: 'rgba(250,204,21,0.15)',
          border: '1px solid rgba(250,204,21,0.4)',
          color: '#fbbf24',
        }}>DEMO</span>
      </div>

      {/* ── Tabs ────────────────────────────────────────────────────── */}
      <div style={{
        display: 'flex', gap: 2, marginBottom: 8,
        background: 'var(--bg-surface)', borderRadius: 24, padding: 2,
        width: 'fit-content',
      }}>
        <button style={tabStyle(tab === 'influencers')} onClick={() => setTab('influencers')}>
          Influencers
        </button>
        <button style={tabStyle(tab === 'latest')} onClick={() => setTab('latest')}>
          Latest Posts
        </button>
      </div>

      {/* ── Scrollable tab content ──────────────────────────────────── */}
      <div style={{ overflowY: 'auto', maxHeight: '62vh' }}>

      {/* ── Influencers tab ─────────────────────────────────────────── */}
      {tab === 'influencers' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {influencers.map((inf, i) => (
            <div key={inf.id} style={{
              background: 'var(--bg-elevated)',
              borderRadius: 6,
              padding: '5px 8px',
              borderLeft: `3px solid ${inf.is_verified_badge ? 'var(--nda)' : 'var(--border)'}`,
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}>
              <span style={{ fontSize: 9, color: 'var(--text-muted)', minWidth: 16, textAlign: 'right' }}>
                #{i + 1}
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 1 }}>
                  <span style={{
                    fontSize: 11, fontWeight: 600, color: 'var(--text-primary)',
                    overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                  }}>
                    {inf.name}
                  </span>
                  {inf.is_verified_badge && (
                    <span style={{
                      fontSize: 8, fontWeight: 700, color: 'var(--nda)',
                      padding: '0px 4px', borderRadius: 4, lineHeight: '14px',
                      background: 'rgba(249,115,22,0.15)',
                      border: '1px solid rgba(249,115,22,0.3)',
                      flexShrink: 0,
                    }}>Verified</span>
                  )}
                </div>
                <div style={{ fontSize: 9, color: 'var(--text-muted)' }}>
                  {inf.city} · {inf.post_count} posts · {inf.followers.toLocaleString('en-IN')} followers
                </div>
              </div>
              <div style={{
                fontSize: 11, fontWeight: 700,
                color: inf.is_verified_badge ? 'var(--nda)' : 'var(--info)',
                flexShrink: 0,
              }}>
                {(inf.contribution_score / 1000).toFixed(1)}k
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── Latest Posts tab ────────────────────────────────────────── */}
      {tab === 'latest' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 6 }}>
            {lastFetch && (
              <span style={{ fontSize: 9, color: 'var(--text-muted)' }}>
                {loading ? 'Refreshing…' : `Updated ${timeAgo(lastFetch.toISOString())}`}
              </span>
            )}
          </div>

          {loading && posts.length === 0 && (
            <div style={{ fontSize: 10, color: 'var(--text-muted)', padding: '8px 0' }}>Loading…</div>
          )}

          {fetchError && (
            <div style={{ fontSize: 10, color: 'var(--text-muted)', padding: '8px 0' }}>
              Could not load feed. Will retry in 5 min.
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {posts.map((post, i) => (
              <a
                key={i}
                href={post.link}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'block',
                  padding: '6px 8px',
                  borderRadius: 6,
                  background: 'var(--bg-elevated)',
                  borderLeft: '3px solid var(--info)',
                  textDecoration: 'none',
                }}
                onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg-surface)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'var(--bg-elevated)')}
              >
                <div style={{
                  fontSize: 11, fontWeight: 500, color: 'var(--text-primary)',
                  lineHeight: 1.35,
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                }}>
                  {post.title}
                </div>
                <div style={{ fontSize: 9, color: 'var(--text-muted)', marginTop: 3 }}>
                  {timeAgo(post.pubDate)}
                </div>
              </a>
            ))}
          </div>
        </div>
      )}

      </div> {/* end scroll container */}
    </div>
  );
};
