'use client';

import { Quote } from 'lucide-react';
import { Button } from './ui/Button';

const testimonials = [
  {
    name: 'Jerônimo H. S',
    text: 'Fui vítima de renegociações abusivas e estava pagando mais do que devia, sem sair do lugar, cada vez devia mais. Tinha contratado outro escritório e nem me respondiam mais, a equipe do escritório me deu apoio de verdade e estamos na fase final da negociação. Recomendo. ',
  },
  {
    name: 'Marcelo M.',
    text: 'A equipe foi impecável: cuidaram de tudo com seriedade, transparência e estratégia.',
  },
  {
    name: 'Diuliana V. L.',
    text: 'Sou fotógrafa e depois da pandemia fiquei com muitas dívidas em vários bancos e cartões, isso nunca tinha acontecido antes, fiquei desesperada. Depois de muito tempo decidi procurar ajuda e sempre fui atendida muito bem por todos, desde a secretaria até pelas advogadas e peritos, até fora do horário.',
  },
];

export const Testimonials = () => {
  return (
    <section
      id="testimonials"
      className="bg-black py-24"
    >
      <div className="max-w-screen-xl mx-auto px-4 text-white">
        <h2 className="text-4xl md:text-5xl text-center font-medium pb-20">
          O que nossos clientes dizem
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-xl p-6 shadow-md hover:shadow-lg transition"
            >
              <Quote className="text-accent w-6 h-6 mb-4" />
              <p className="text-gray-700 text-base leading-relaxed mb-6">“{testimonial.text}”</p>
              <span className="text-sm font-semibold text-gray-900 block">
                — {testimonial.name}
              </span>
            </div>
          ))}
        </div>

        <div className="text-center mt-24">
          <Button
            href="https://wa.me/5551989560443?text=Olá,%20vim%20do%20site%20e%20gostaria%20de%20falar%20com%20um%20advogado"
            variant="outline"
            size="md"
            className="max-sm:w-full"
          >
            Falar com um Advogado
          </Button>
        </div>
      </div>
    </section>
  );
};
