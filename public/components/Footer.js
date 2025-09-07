import Link from 'next/link';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white p-4 text-center mt-12"> {/* Added mt-12 for spacing */}
      <div className="container mx-auto"> {/* Added container for better responsiveness */}
        <p>&copy; {currentYear} GreenGarden - All rights reserved</p>
        <div className="flex justify-center space-x-4 mt-2">
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/cookie-policy">Cookie Policy</Link>
          <Link href="/terms-of-service">Terms of Service</Link> {/* Added Terms of Service */}
          <a href="mailto:info@greengarden.it" className="hover:underline">info@greengarden.it</a> {/* Added email link */}
        </div>
        <div className="flex justify-center space-x-4 mt-2">
          {/* Add social media links here */}
          <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" className="hover:underline">Facebook</a>
          <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" className="hover:underline">Instagram</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;