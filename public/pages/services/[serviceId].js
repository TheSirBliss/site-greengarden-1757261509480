import { useRouter } from 'next/router';
import Head from 'next/head';
import Footer from '../components/Footer';

// Sample service data (replace with your data fetching mechanism)
const servicesData = [
  { id: 1, name: "Manutenzione giardini", description: "Cura periodica del verde e potature.", details: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat." , image: "/images/manutenzione.jpg"},
  { id: 2, name: "Progettazione", description: "Creazione di spazi verdi personalizzati.", details: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.", image: "/images/progettazione.jpg"},
  { id: 3, name: "Impianti di irrigazione", description: "Installazione e manutenzione di sistemi di irrigazione efficienti.", details: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.", image: "/images/irrigazione.jpg"}
];


const ServicePage = () => {
  const router = useRouter();
  const { serviceId } = router.query;
  const service = servicesData.find((s) => s.id === parseInt(serviceId, 10));

  if (!service) {
    return (
      <>
        <Head>
          <title>404 | GreenGarden</title>
        </Head>
        <h1>404 - Service not found</h1>
      </>
    );
  }

  return (
    <>
      <Head>
        <title>{service.name} | GreenGarden</title>
        <meta name="description" content={`Learn more about our ${service.name} service.`} />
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
        <h1 className="text-3xl font-bold mb-4">{service.name}</h1>
        <img src={service.image} alt={service.name} className="w-full h-64 object-cover mb-4" />
        <p>{service.description}</p>
        <div dangerouslySetInnerHTML={{ __html: service.details }} />
      </main>

      <Footer />
    </>
  );
};

export default ServicePage;