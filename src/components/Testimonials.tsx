import { motion } from 'motion/react';
import { Star } from 'lucide-react';

const testimonials = [
  {
    text: "Na primeira sessão, já me senti confortado e amparado pela Dra Daniela.",
    author: "Paciente F.",
    rating: 5
  },
  {
    text: "Excelente profissional, eu indico!",
    author: "Paciente A.",
    rating: 5
  },
  {
    text: "Recomendo e indico a todas as pessoas que necessitam de terapia.",
    author: "Paciente G.",
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex justify-center items-center gap-2 mb-4">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={24} fill="currentColor" />
              ))}
            </div>
            <span className="text-xl font-bold text-stone-800">5,0</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-serif text-stone-800 mb-4">
            O que dizem os pacientes
          </h2>
          <p className="text-stone-600">Avaliações reais no Google Meu Negócio</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-stone-50 p-8 rounded-3xl relative"
            >
              <div className="flex text-amber-400 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="text-stone-700 italic mb-6">"{testimonial.text}"</p>
              <p className="font-medium text-stone-800">{testimonial.author}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
