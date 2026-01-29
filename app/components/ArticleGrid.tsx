import { BlogPost } from '@/app/types/blog';
import ArticleCard from './ArticleCard';

type Props = {
  blogs: BlogPost[];
  onSelect: (blog: BlogPost) => void;
};

export default function ArticleGrid(props: Props) {
  const { blogs, onSelect } = props;

  return (
    <section
      style={{
        display: 'grid',
        gap: '1rem',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      }}
    >
      {blogs.map((item) => (
        <ArticleCard
          key={item.id}
          blog={item}
          onClick={() => onSelect(item)}
        />
      ))}
    </section>
  );
}