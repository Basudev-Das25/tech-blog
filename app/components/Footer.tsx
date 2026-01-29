export default function Footer() {
    const year = new Date().getFullYear();
  
    return (
      <footer
        style={{
          marginTop: '4rem',
          borderTop: '1px solid var(--border)',
          background: 'var(--surface)',
        }}
      >
        <div
          style={{
            maxWidth: '1100px',
            margin: '0 auto',
            padding: '1.5rem 1rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem',
          }}
        >
          <p style={{ fontWeight: 500 }}>Tech Blog</p>
  
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            A modern, SEO-optimized tech blog built with Next.js and TypeScript.
          </p>
  
          <p
            style={{
              fontSize: '0.8rem',
              color: 'var(--text-muted)',
            }}
          >
            © {year} Tech Blog. All rights reserved.
          </p>
        </div>
      </footer>
    );
  }