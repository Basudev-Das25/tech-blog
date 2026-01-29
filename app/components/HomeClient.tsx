'use client';

import { useState } from 'react';
import { BlogPost } from '@/app/types/blog';
import { filterBlogs } from '@/app/lib/filters';

import Header from './Header';
import Hero from './Hero';
import SearchBar from './SearchBar';
import CategoryFilter from './CategoryFilter';
import ArticleGrid from './ArticleGrid';
import ArticleModal from './ArticleModal';
import Footer from './Footer';

interface Props {
  initialBlogs: BlogPost[];
}

export default function HomeClient({ initialBlogs }: Props) {
  const [blogs] = useState(initialBlogs);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [activeBlog, setActiveBlog] = useState<BlogPost | null>(null);

  const categories = ['All', ...new Set(blogs.map((b) => b.category))];
  const filteredBlogs = filterBlogs(blogs, search, category);

  return (
    <>
      <Header />
      <main style={{ padding: '1rem' }}>
        <Hero />

        <SearchBar value={search} onChange={setSearch} />

        <CategoryFilter
          categories={categories}
          active={category}
          onChange={setCategory}
        />

        <p style={{
          marginBottom: '1rem',
          fontSize: '0.85rem',
          color: 'var(--text-muted)'
        }}>{filteredBlogs.length} results found</p>

        <ArticleGrid blogs={filteredBlogs} onSelect={setActiveBlog} />

        {activeBlog && (
          <ArticleModal
            blog={activeBlog}
            onClose={() => setActiveBlog(null)}
          />
        )}
      </main>
      <Footer/>
    </>
  );
}