import Link from 'next/link';
import Head from 'next/head';
import Footer from '../components/Footer';


const servicesData = [
  { id: 1, name: "Manutenzione giardini", description: "Cura periodica del verde e potature.", image: "/images/manutenzione.jpg" }, // Add image paths
  { id: 2, name: "Progettazione", description: "Creazione di spazi verdi personalizzati.", image: "/images/progettazione.jpg" },
  { id: 3, name: "Impianti di irrigazione", description: "Installazione e manutenzione di sistemi di irrigazione efficienti.", image: "/images/irrigazione.jpg" }
];

const ServicesPage = () => {
  return (
    <>
      <Head>
        <title>Servizi | GreenGarden</title>
        <meta name="description" content="Scopri i nostri servizi di progettazione e manutenzione giardini." />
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
        <h1 className="text-3xl font-bold mb-4">Servizi</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service) => (
            <div key={service.id} className="bg-white p-6 rounded-lg shadow-md">
              <img src={service.image} alt={service.name} className="w-full h-48 object-cover mb-4" /> {/* Add image display */}
              <h2 className="text-xl font-bold mb-2">{service.name}</h2>
              <p>{service.description}</p>
              <Link href={`/services/${service.id}`}><button className="bg-accent text-white py-2 px-4 rounded-lg mt-4 hover:bg-yellow-600">Scopri di più</button></Link>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </>
  );
};

export default ServicesPage;