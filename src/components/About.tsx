import { motion } from 'motion/react';
import { Heart, Brain, Sparkles, ShieldCheck } from 'lucide-react';

const features = [
  {
    icon: Brain,
    title: 'Terapia Cognitivo-Comportamental',
    description: 'Abordagem baseada em evidências, focada em identificar e alterar padrões de pensamento e comportamento disfuncionais.'
  },
  {
    icon: Heart,
    title: 'Ansiedade e Depressão',
    description: 'Suporte especializado para o enfrentamento e manejo de transtornos de ansiedade, depressão e estresse crônico.'
  },
  {
    icon: Sparkles,
    title: 'Crescimento Pessoal',
    description: 'Ferramentas para romper ciclos limitantes, promovendo autoconhecimento e desenvolvimento de habilidades emocionais.'
  },
  {
    icon: ShieldCheck,
    title: 'Ambiente Seguro',
    description: 'Um espaço de escuta ativa, sem julgamentos, onde você pode se expressar livremente e com total sigilo.'
  }
];

export default function About() {
  return (
    <section id="sobre" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-serif text-stone-800 mb-4"
          >
            Sobre a Profissional e a Abordagem
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-stone-600"
          >
            Sou Daniela Juliar, Psicóloga Clínica. Meu objetivo é oferecer um suporte eficaz e acolhedor para que você possa viver com mais leveza e propósito.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-stone-50 p-6 rounded-2xl border border-stone-100 hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 bg-teal-100 text-teal-700 rounded-xl flex items-center justify-center mb-6">
                <feature.icon size={24} />
              </div>
              <h3 className="text-xl font-medium text-stone-800 mb-3">{feature.title}</h3>
              <p className="text-stone-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
