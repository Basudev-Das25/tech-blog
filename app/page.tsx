import fetchBlogs  from "./lib/api";
import HomeClient from "./components/HomeClient";
import { getWebsiteSchema } from "./lib/seo";

export default async function HomePage() {
  const data = await fetchBlogs();
  const websiteSchema = getWebsiteSchema();
  const blogsWithFormattedDate = data.blogs.map((blog:any) => ({...blog, formattedDate:new Date(blog.created_at).toLocaleDateString('en-US',{
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }),
}));

  return (
    <>
    <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{__html:JSON.stringify(websiteSchema),}}
    />
    <HomeClient initialBlogs={blogsWithFormattedDate}/>
    </>
  );
}