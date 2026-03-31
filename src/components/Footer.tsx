import { Instagram, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300 py-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-serif text-white mb-4">Daniela Juliar</h3>
            <p className="text-stone-400 mb-4">
              Psicóloga Clínica<br />
              Priorizando a saúde mental.
            </p>
            <p className="text-sm text-stone-500">Atendimento presencial e online.</p>
          </div>
          
          <div>
            <h4 className="text-white font-medium mb-4">Contato</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-teal-500" />
                <span>(21) 97482-7805</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-teal-500 shrink-0 mt-1" />
                <span>
                  Ibiza Central Shopping<br />
                  Av. Central Ewerton Xavier, 2101 - sala 206<br />
                  Itaipu, Niterói - RJ
                </span>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-medium mb-4">Redes Sociais</h4>
            <a 
              href="https://www.instagram.com/djuliarpsi" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <Instagram size={20} />
              <span>@djuliarpsi</span>
            </a>
          </div>
        </div>
        
        <div className="pt-8 border-t border-stone-800 text-center text-sm text-stone-500">
          <p>&copy; {new Date().getFullYear()} Daniela Juliar. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
