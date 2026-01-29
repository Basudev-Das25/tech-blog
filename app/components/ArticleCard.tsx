import Image from 'next/image';
import { BlogPost } from '@/app/types/blog';

interface Props {
    blog: BlogPost;
    onClick: () => void;
}

export default function ArticleCard({ blog, onClick }: Props) {
    return (
        <article
        tabIndex={0}
        onClick={onClick}
        onKeyDown={(e) => e.key === 'Enter' && onClick()}
        style={{
            background: 'var(--bg)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-md)',
            overflow: 'hidden',
            boxShadow: 'var(--shadow-sm)',
            transition: 'transform 0.15s ease, box-shadow 0.15s ease',
        }}
        >
            <Image
            src={blog.photo_url}
            alt={`Cover image for article about ${blog.title}`}
            width={400}
            height={200}
            />
            <div style={{ padding: '1rem' }}>
                <h3>{blog.title}</h3>
                <p style={{ color: '#6b7280' }}>{blog.description}</p>
                <time dateTime={blog.created_at}>
                    {blog.formattedDate}
                </time>
            </div>
        </article>
    );
}