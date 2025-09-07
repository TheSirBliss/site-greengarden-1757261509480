import Link from 'next/link';
import Head from 'next/head';
import Footer from '../components/Footer'; // Import the Footer component

const ChiSono = () => {
  return (
    <>
      <Head>
        <title>Chi Siamo | GreenGarden</title>
        <meta name="description" content="Scopri la nostra storia e la nostra filosofia." />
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
        <h1 className="text-3xl font-bold mb-4">Chi Siamo</h1>
        <p className="text-lg">GreenGarden nasce dalla passione per la natura e la cura del verde. Crediamo che un giardino ben curato possa migliorare la qualità della vita, offrendo un luogo di relax e benessere. La nostra filosofia si basa sulla sostenibilità, utilizzando tecniche e prodotti eco-compatibili per rispettare l'ambiente e la salute delle persone. Ci impegniamo a creare giardini unici e personalizzati, riflettendo lo stile e le esigenze di ogni cliente. Il nostro team di esperti è sempre a disposizione per offrire consulenza e assistenza, garantendo risultati di alta qualità.</p>

        {/* Add more sections here as needed, e.g., team members, mission statement, etc. */}
        <section className="mt-8">
          <h2 className="text-xl font-bold mb-4">La Nostra Missione</h2>
          <p>La nostra missione è quella di creare giardini straordinari che migliorino la vita dei nostri clienti e contribuiscano alla bellezza del mondo.</p>
        </section>

      </main>

      <Footer /> {/* Add the Footer component */}
    </>
  );
};

export default ChiSono;