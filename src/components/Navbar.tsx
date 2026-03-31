import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { WHATSAPP_URL } from './FloatingWhatsApp';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <a href="#" className="text-2xl font-serif text-teal-800 font-medium">
            Daniela Juliar
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#sobre" className="text-stone-600 hover:text-teal-700 transition-colors font-medium">Sobre</a>
            <a href="#servicos" className="text-stone-600 hover:text-teal-700 transition-colors font-medium">Serviços</a>
            <a 
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 bg-teal-700 text-white rounded-full font-medium hover:bg-teal-800 transition-colors"
            >
              Agendar Consulta
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-stone-600"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-white shadow-lg py-4 px-4 flex flex-col gap-4 md:hidden"
        >
          <a 
            href="#sobre" 
            className="p-2 text-stone-600 font-medium"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Sobre
          </a>
          <a 
            href="#servicos" 
            className="p-2 text-stone-600 font-medium"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Serviços
          </a>
          <a 
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full text-center px-6 py-3 bg-teal-700 text-white rounded-xl font-medium"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Agendar Consulta
          </a>
        </motion.div>
      )}
    </header>
  );
}
