import type { BlogPost } from "@/app/types/blog"; 

export function filterBlogs(
    blogs: BlogPost[],
    search: string,
    category: string
) {
    return blogs.filter(blog => {
        const matchesSearch = blog.title.toLowerCase().includes(search) || blog.description.toLowerCase().includes(search) || blog.content_text.toLowerCase().includes(search);

        const matchesCategory = category === 'All' || blog.category === category;

        return matchesSearch && matchesCategory;
    });
}