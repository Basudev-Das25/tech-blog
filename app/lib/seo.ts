import { BlogPost } from '@/app/types/blog';

/**
 * Global site metadata
 */
export const siteMetadata = {
  name: 'Tech Blog',
  description:
    'A modern, SEO-optimized tech blog built with Next.js and TypeScript.',
  url: 'https://your-vercel-url.vercel.app',
  ogImage: '/og-image.png',
};

/**
 * Homepage metadata
 */
export function getHomeMetadata() {
  return {
    title: 'Tech Blog – Modern Web Development',
    description: siteMetadata.description,
    openGraph: {
      title: 'Tech Blog – Modern Web Development',
      description: siteMetadata.description,
      url: siteMetadata.url,
      siteName: siteMetadata.name,
      images: [
        {
          url: siteMetadata.ogImage,
          width: 1200,
          height: 630,
          alt: 'Tech Blog Open Graph Image',
        },
      ],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Tech Blog – Modern Web Development',
      description: siteMetadata.description,
      images: [siteMetadata.ogImage],
    },
  };
}

/**
 * JSON-LD: Website schema (homepage)
 */
export function getWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteMetadata.name,
    url: siteMetadata.url,
    description: siteMetadata.description,
  };
}

/**
 * JSON-LD: Article schema
 */
export function getArticleSchema(blog: BlogPost) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: blog.title,
    description: blog.description,
    image: blog.photo_url,
    author: {
      '@type': 'Person',
      name: 'Tech Blog Author',
    },
    datePublished: blog.created_at,
    dateModified: blog.updated_at,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': siteMetadata.url,
    },
  };
}