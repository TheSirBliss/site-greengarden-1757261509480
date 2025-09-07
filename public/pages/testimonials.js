import Link from 'next/link';
import Head from 'next/head';
import Footer from '../components/Footer';

const testimonials = [
  { author: "Mario Rossi", quote: "Servizio eccellente e professionale!", rating: 5 },
  { author: "Anna Bianchi", quote: "Il mio giardino non è mai stato così bello.", rating: 4 },
  { author: "Giovanni Verdi", quote: "Consigliatissimo!  Ottimo rapporto qualità-prezzo.", rating: 5 },
  // Add more testimonials here...
];

const TestimonialsPage = () => {
  return (
    <>
      <Head>
        <title>Testimonianze | GreenGarden</title>
        <meta name="description" content="Leggi le recensioni dei nostri clienti soddisfatti." />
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
        <h1 className="text-3xl font-bold mb-4">Testimonianze</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.author} className="bg-white p-6 rounded-lg shadow-md">
              <p className="text-lg italic mb-4">"{testimonial.quote}"</p>
              <p className="font-bold mb-2">- {testimonial.author}</p>
              <div className="flex items-center">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-500 fa fa-star"></span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </>
  );
};

export default TestimonialsPage;