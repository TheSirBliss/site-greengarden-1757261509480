import Link from 'next/link';
import Head from 'next/head';
import Footer from '../components/Footer'; // Assuming Footer component exists


const testimonials = [
  { author: "Mario Rossi", quote: "Servizio eccellente e professionale!" },
  { author: "Anna Bianchi", quote: "Il mio giardino non è mai stato così bello." }
];

const servicesData = [
  { name: "Manutenzione giardini", description: "Cura periodica del verde e potature." },
  { name: "Progettazione", description: "Creazione di spazi verdi personalizzati." }
];


const HomePage = () => {
  return (
    <>
      <Head>
        <title>GreenGarden - Your Garden, Our Passion</title>
        <meta name="description" content="Professional garden design and maintenance services." />
        <meta name="keywords" content="garden, design, maintenance, landscaping, green" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <nav className="bg-primary text-white p-4">
        <ul className="flex justify-center space-x-4">
          <li><Link href="/">Home</Link></li>
          <li><Link href="/services">Servizi</Link></li>
          <li><Link href="/testimonials">Testimonianze</Link></li>
          <li><Link href="/contact">Contatti</Link></li>
          <li><Link href="/chi-sono">Chi Sono</Link></li>
          <li><Link href="/blog">Blog</Link></li>
        </ul>
      </nav>

      <header className="bg-secondary text-white py-20 text-center">
        <h1 className="text-5xl font-bold">GreenGarden</h1>
        <p className="text-2xl mt-4">Il tuo giardino, la nostra passione.</p>
      </header>

      <main className="container mx-auto p-8">
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-bold mb-2">{service.name}</h2>
              <p>{service.description}</p>
              <button className="bg-accent text-white py-2 px-4 rounded-lg mt-4 hover:bg-yellow-600">Prenota</button>
            </div>
          ))}
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold mb-4">Testimonianze</h2>
          <div className="carousel"> {/* Implement carousel logic here */}
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial">
                <p>"{testimonial.quote}"</p>
                <p>- {testimonial.author}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default HomePage;