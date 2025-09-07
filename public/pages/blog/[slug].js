import { useRouter } from 'next/router';
import Head from 'next/head';
import Footer from '../components/Footer';


// Sample blog post data (replace with your data fetching mechanism)
const blogPosts = {
  "post-1": {
    title: "Post 1 Title",
    content: "<p>This is the content of post 1.</p><p>More content here...</p>"
  },
  "post-2": {
    title: "Post 2 Title",
    content: "<p>This is the content of post 2.</p>"
  },
  // Add more posts here...
};


const BlogPost = () => {
  const router = useRouter();
  const { slug } = router.query;
  const post = blogPosts[slug];


  if (!post) {
    return (
      <>
        <Head>
          <title>404 | GreenGarden</title>
        </Head>
        <h1>404 - Post not found</h1>
      </>
    );
  }

  return (
    <>
      <Head>
        <title>{post.title} | GreenGarden</title>
        <meta name="description" content={`Read ${post.title} on GreenGarden's blog.`} />
      </Head>
      <nav className="bg-primary text-white p-4">
        <ul className="flex justify-center space-x-4">
          <li><Link href="/">Home</Link></li>
          <li><Link href="/services">Servizi</Link></li>
          <li><Link href="/testimonials">Testimonianze</Link></li>
          <li><Link href="/contact">Contatti</Link></li>
          <li><Link href="/chi-sono">Chi Siamo</Link></li>
          <li><Link href="/blog">Blog</Link></li>
        </ul>
      </nav>

      <main className="container mx-auto p-8">
        <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
        <div dangerouslySetInnerHTML={{ __html: post.content }} /> {/* Use dangerouslySetInnerHTML for HTML content */}
      </main>

      <Footer />
    </>
  );
};

export default BlogPost;