import { BlogPost } from "../types/blog";
import { getArticleSchema } from "../lib/seo";

interface Props {
    blog: BlogPost;
    onClose: () => void;
}

export default function ArticleModal({ blog, onClose}: Props) {
    return (
        <>
        <script
        type="application/ld.json"
        dangerouslySetInnerHTML={{__html:JSON.stringify(getArticleSchema(blog)),
        }}
        />
        <div
        onClick={onClose}
        style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.55)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000,
        }}
        >
            <div
            onClick={(e) => e.stopPropagation()}
            style={{
                background: '#fff',
                borderRadius: 'var(--radius-lg)',
                padding: '2rem',
                maxWidth: '800px',
                width: '90%',
                maxHeight: '90vh',
                overflow: 'auto',
            }}
            >
                <button onClick={onClose} aria-label="Close modal">
                    X
                </button>
                <h2>{blog.title}</h2>
                <div dangerouslySetInnerHTML={{ __html:blog.content_html}}/>
            </div>
        </div>
        </>
    );
}