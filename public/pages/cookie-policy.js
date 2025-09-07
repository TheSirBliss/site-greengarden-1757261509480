import Head from 'next/head';
import Footer from '../components/Footer';
import Link from 'next/link';

const CookiePolicy = () => {
  return (
    <>
      <Head>
        <title>Cookie Policy | GreenGarden</title>
        <meta name="description" content="Informativa sull'utilizzo dei cookie su questo sito web." />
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
        <h1 className="text-3xl font-bold mb-4">Informativa sui Cookie</h1>
        <p>Questo sito web utilizza i cookie per migliorare l'esperienza dell'utente. Utilizzando questo sito web, acconsenti all'utilizzo dei cookie in conformità con la presente informativa.</p>

        <h2>Cosa sono i cookie?</h2>
        <p>I cookie sono piccoli file di testo che vengono memorizzati sul tuo computer o dispositivo mobile quando visiti un sito web. I cookie vengono utilizzati per migliorare l'esperienza dell'utente e per fornire funzionalità aggiuntive.</p>

        <h2>Quali tipi di cookie utilizziamo?</h2>
        <p>Utilizziamo diversi tipi di cookie, inclusi cookie di sessione e cookie persistenti. I cookie di sessione vengono eliminati automaticamente quando chiudi il browser, mentre i cookie persistenti rimangono sul tuo dispositivo per un periodo di tempo più lungo.</p>

        <h2>Come utilizziamo i cookie?</h2>
        <p>Utilizziamo i cookie per una varietà di scopi, tra cui:</p>
        <ul>
          <li>Migliorare l'esperienza dell'utente</li>
          <li>Fornire funzionalità aggiuntive</li>
          <li>Analizzare l'utilizzo del sito web</li>
          <li>Personalizzare il contenuto del sito web</li>
        </ul>

        <h2>Come gestire i cookie?</h2>
        <p>Puoi gestire i cookie tramite le impostazioni del tuo browser. Puoi scegliere di bloccare tutti i cookie, accettare solo alcuni cookie o eliminare i cookie esistenti. Tuttavia, tieni presente che bloccare tutti i cookie potrebbe influire sulla funzionalità del sito web.</p>

        <h2>Aggiornamenti dell'informativa sui cookie</h2>
        <p>Potremmo aggiornare occasionalmente la presente informativa sui cookie. Ti invitiamo a consultare regolarmente questa pagina per rimanere aggiornato sulle modifiche.</p>
      </main>
      <Footer />
    </>
  );
};

export default CookiePolicy;