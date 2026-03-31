import { motion } from 'motion/react';
import { Video, MapPin } from 'lucide-react';
import { WHATSAPP_URL } from './FloatingWhatsApp';

export default function Services() {
  return (
    <section id="servicos" className="py-20 bg-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif text-stone-800 mb-4">
            Modalidades de Atendimento
          </h2>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto">
            Escolha o formato que melhor se adapta à sua rotina e necessidades.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Online */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-3xl shadow-sm border border-stone-100 flex flex-col h-full"
          >
            <div className="w-14 h-14 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center mb-6">
              <Video size={28} />
            </div>
            <h3 className="text-2xl font-serif text-stone-800 mb-4">Atendimento On-line</h3>
            <p className="text-stone-600 mb-8 flex-grow">
              Faça suas sessões no conforto da sua casa ou de onde estiver. O atendimento online oferece a mesma eficácia e sigilo do presencial, com maior flexibilidade de horários e economia de tempo de deslocamento.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-6 text-center rounded-xl font-medium text-teal-700 bg-teal-50 hover:bg-teal-100 transition-colors"
            >
              Agendar On-line
            </a>
          </motion.div>

          {/* Presencial */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-3xl shadow-sm border border-stone-100 flex flex-col h-full"
          >
            <div className="w-14 h-14 bg-teal-50 text-teal-600 rounded-2xl flex items-center justify-center mb-6">
              <MapPin size={28} />
            </div>
            <h3 className="text-2xl font-serif text-stone-800 mb-4">Atendimento Presencial</h3>
            <p className="text-stone-600 mb-6 flex-grow">
              Um espaço físico preparado e acolhedor para receber você. Ideal para quem prefere o contato direto e um ambiente neutro fora de casa.
            </p>
            <div className="mb-8 p-4 bg-stone-50 rounded-xl text-sm text-stone-600">
              <p className="font-medium text-stone-800 mb-1">Localização:</p>
              <p>Ibiza Central Shopping</p>
              <p>Av. Central Ewerton Xavier, 2101 - sala 206</p>
              <p>Itaipu, Niterói - RJ</p>
            </div>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-6 text-center rounded-xl font-medium text-white bg-teal-700 hover:bg-teal-800 transition-colors"
            >
              Agendar Presencial
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
