export default function Header() {
    return (
        <header>
            <nav style={{
                maxWidth: '1100px',
                margin: '0 auto',
                padding: '1rem',
                display: 'flex',
                alignItems: 'center',
            }}>
                <h1 style={{ fontSize: '1.4rem', fontWeight: 600}}>Tech Blog</h1>
            </nav>
        </header>
    );
}