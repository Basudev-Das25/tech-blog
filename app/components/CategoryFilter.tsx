interface Props {
    categories: string[];
    active: string;
    onChange: (category: string) => void;
}

export default function CategoryFilter({
    categories,
    active,
    onChange,
}: Props) {
    return (
        <div style={{
            display: 'flex',
            gap: '0.5rem',
            flexWrap: 'wrap',
            marginBottom: '1.5rem',
        }}>
            {categories.map((category) => (
                <button
                key={category}
                onClick={() => onChange(category)}
                style={{
                    padding: '0.4rem 0.9rem',
                    borderRadius: '999px',
                    fontSize: '0.85rem',
                    border: active === category ? '1px solid var(-accent)': '1px solid var(--border)',
                    background: active === category ? 'var(--accent)' : 'transparent',
                    color: active === category ? '#fff' : 'var(--text-secondary)',
                }}>
                    {category}
                </button>
            ))}
        </div>
    );
}