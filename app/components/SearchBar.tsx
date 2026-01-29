interface Props {
    value: string;
    onChange: (value: string) => void;
}

export default function SearchBar({ value, onChange }: Props) {
    return (
        <input 
        type="search"
        placeholder="Search articles...."
        value={value}
        onChange={(e) => onChange(e.target.value.toLowerCase())}
        style={{
            width: '100%',
            padding: '0.75rem 1rem',
            marginBottom: '1.25rem',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border)',
            background: 'var(--surface)',
            fontSize: '0.95rem',
        }}
        aria-label="Search articles"
         />
    );
}