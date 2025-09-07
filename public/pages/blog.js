import Link from 'next/link';
import Head from 'next/head';
import Footer from '../components/Footer';


const blogPosts = [
  { id: 1, title: "Post 1", summary: "Summary of post 1", slug: "post-1" },
  { id: 2, title: "Post 2", summary: "Summary of post 2", slug: "post-2" },
  { id: 3, title: "Post 3", summary: "Summary of post 3", slug: "post-3" },
  // Add more posts here...
];

const BlogPage = () => {
  return (
    <>
      <Head>
        <title>Blog | GreenGarden</title>
        <meta name="description" content="Leggi gli ultimi articoli del nostro blog sul giardinaggio." />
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
        <h1 className="text-3xl font-bold mb-4">Blog</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <div key={post.id} className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-bold mb-2">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p>{post.summary}</p>
              <Link href={`/blog/${post.slug}`}><button className="bg-accent text-white py-2 px-4 rounded-lg mt-4 hover:bg-yellow-600">Leggi di più</button></Link>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </>
  );
};

export default BlogPage;