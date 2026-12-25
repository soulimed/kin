import React, { useState } from 'react';

type Page = 'dashboard' | 'users' | 'reports' | 'moderation' | 'settings';

const NAV_ITEMS: { id: Page; label: string; icon: string }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: '\ud83d\udcca' },
  { id: 'users', label: 'Users', icon: '\ud83d\udc65' },
  { id: 'reports', label: 'Reports', icon: '\ud83d\udce8' },
  { id: 'moderation', label: 'Moderation', icon: '\ud83d\udee1\ufe0f' },
  { id: 'settings', label: 'Settings', icon: '\u2699\ufe0f' },
];

export function App() {
  const [page, setPage] = useState<Page>('dashboard');

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <div style={bannerStyle}>
        \u26a0\ufe0f NON-PRODUCTION ADMIN PROTOTYPE \u2014 No real data or permissions
      </div>
      <div style={{ display: 'flex', flex: 1 }}>
        <nav style={sidebarStyle}>
          <div style={logoStyle}>
            <span style={brandStyle}>KIN</span>
            <span style={subStyle}>Admin</span>
          </div>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setPage(item.id)}
              style={{
                ...navBtnStyle,
                backgroundColor: page === item.id ? '#E6F5F2' : 'transparent',
                color: page === item.id ? '#0D7C66' : '#52525B',
                fontWeight: page === item.id ? 600 : 400,
              }}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
        <main style={mainStyle}>
          <PageContent page={page} />
        </main>
      </div>
    </div>
  );
}

function PageContent({ page }: { page: Page }) {
  return (
    <div>
      <h1 style={titleStyle}>{NAV_ITEMS.find((n) => n.id === page)?.label}</h1>
      <div style={cardStyle}>
        <p style={{ color: '#6B6B76', lineHeight: 1.6 }}>
          This is a placeholder for the <strong>{page}</strong> section.
          No real data, permissions, or backend connections are active.
          Phase 1A admin shell demonstrates separate app architecture.
        </p>
      </div>
      {page === 'dashboard' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginTop: 16 }}>
          {[
            { label: 'Total Users', value: '\u2014', note: 'Mock' },
            { label: 'Reports Queue', value: '\u2014', note: 'Mock' },
            { label: 'Active Sessions', value: '\u2014', note: 'Mock' },
          ].map((stat) => (
            <div key={stat.label} style={cardStyle}>
              <div style={{ fontSize: 13, color: '#8C8C96', marginBottom: 4 }}>{stat.label}</div>
              <div style={{ fontSize: 24, fontFamily: 'Outfit, system-ui, sans-serif', fontWeight: 600, color: '#18181B' }}>{stat.value}</div>
              <div style={{ fontSize: 11, color: '#B0B0B8', marginTop: 4 }}>{stat.note}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const bannerStyle: React.CSSProperties = {
  backgroundColor: '#DC2626',
  color: '#FFFFFF',
  textAlign: 'center',
  padding: '6px 16px',
  fontSize: 12,
  fontWeight: 500,
  letterSpacing: 0.5,
};

const sidebarStyle: React.CSSProperties = {
  width: 240,
  backgroundColor: '#FFFFFF',
  borderRight: '1px solid #EDEDEF',
  padding: '24px 12px',
  display: 'flex',
  flexDirection: 'column',
  gap: 4,
};

const logoStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'baseline',
  gap: 8,
  padding: '0 12px',
  marginBottom: 24,
};

const brandStyle: React.CSSProperties = {
  fontFamily: 'Outfit, system-ui, sans-serif',
  fontSize: 22,
  fontWeight: 700,
  color: '#0D7C66',
};

const subStyle: React.CSSProperties = {
  fontSize: 13,
  color: '#8C8C96',
};

const navBtnStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 10,
  width: '100%',
  padding: '10px 12px',
  border: 'none',
  borderRadius: 8,
  cursor: 'pointer',
  fontSize: 14,
  fontFamily: 'DM Sans, system-ui, sans-serif',
  textAlign: 'left',
};

const mainStyle: React.CSSProperties = {
  flex: 1,
  padding: 32,
  maxWidth: 960,
};

const titleStyle: React.CSSProperties = {
  fontFamily: 'Outfit, system-ui, sans-serif',
  fontSize: 24,
  fontWeight: 600,
  color: '#18181B',
  marginBottom: 20,
};

const cardStyle: React.CSSProperties = {
  backgroundColor: '#FFFFFF',
  borderRadius: 12,
  padding: 20,
  border: '1px solid #EDEDEF',
};
