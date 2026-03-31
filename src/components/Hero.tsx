import { motion } from 'motion/react';
import { WHATSAPP_URL } from './FloatingWhatsApp';
import { ImagePlus } from 'lucide-react';

const PROFILE_IMAGE_URL = '';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <span className="inline-block py-1 px-3 rounded-full bg-teal-100 text-teal-800 text-sm font-medium mb-6">
              Psicologia Clínica • TCC
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-stone-800 leading-tight mb-6">
              Cuidar da mente é tão importante quanto cuidar do corpo.
            </h1>
            <p className="text-lg md:text-xl text-stone-600 mb-8 max-w-2xl mx-auto lg:mx-0">
              Atendimento psicológico especializado para ajudar você a romper ciclos que limitam seu crescimento pessoal. Enfrente a ansiedade, depressão e estresse com acolhimento.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex justify-center items-center px-8 py-4 text-base font-medium rounded-full text-white bg-teal-700 hover:bg-teal-800 transition-colors shadow-md hover:shadow-lg"
              >
                Agendar minha consulta
              </a>
              <a
                href="#sobre"
                className="inline-flex justify-center items-center px-8 py-4 text-base font-medium rounded-full text-teal-800 bg-teal-50 hover:bg-teal-100 transition-colors"
              >
                Conhecer a abordagem
              </a>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mx-auto w-full max-w-md lg:max-w-full"
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl relative bg-stone-200 flex items-center justify-center">
              {PROFILE_IMAGE_URL ? (
                <>
                  <img
                    src={PROFILE_IMAGE_URL}
                    alt="Psicóloga Daniela Juliar"
                    className="object-cover w-full h-full absolute inset-0"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-teal-900/10 mix-blend-multiply pointer-events-none"></div>
                </>
              ) : (
                <div className="text-center p-8 flex flex-col items-center text-stone-500">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/80 text-lg font-semibold text-teal-700 shadow-sm">
                    DJ
                  </div>
                  <ImagePlus size={40} className="mb-3 opacity-40" />
                  <p className="text-sm font-medium">Foto profissional em atualização</p>
                  <p className="text-xs mt-2 max-w-[220px] text-stone-400">
                    Conheça a abordagem terapêutica e agende seu atendimento pelo WhatsApp.
                  </p>
                </div>
              )}
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-rose-100 rounded-full -z-10 blur-2xl opacity-60"></div>
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-teal-200 rounded-full -z-10 blur-3xl opacity-60"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
