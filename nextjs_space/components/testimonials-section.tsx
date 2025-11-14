
'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Quote } from 'lucide-react'

export function TestimonialsSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const testimonials = [
    {
      name: 'Maria Silva',
      location: 'San Francisco, CA',
      text: 'Benedito mudou minha vida completamente. Depois de anos me sentindo perdida, finalmente encontrei meu propósito e identidade verdadeira. O Método Transformação vai muito além do que eu imaginava.',
    },
    {
      name: 'João Oliveira',
      location: 'Oakland, CA',
      text: 'A abordagem do Benedito é única. Ele não oferece soluções superficiais, mas sim uma transformação real e duradoura. Hoje vivo com mais clareza, equilíbrio e propósito.',
    },
    {
      name: 'Ana Costa',
      location: 'Berkeley, CA',
      text: 'O trabalho de terapia de casal que fizemos com o Benedito salvou nosso relacionamento. Ele nos ajudou a nos reconectar de uma forma que não achávamos mais possível.',
    },
  ]

  return (
    <section id="depoimentos" className="py-24 lg:py-32 bg-[#F5F1ED]" ref={ref}>
      <div className="container-custom">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-[#C4A891] text-xl mb-4 heading-script"
            style={{ fontFamily: "'Cormorant', serif" }}
          >
            palavras gentis
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-[#1A4D4D] mb-6 heading-main"
            style={{ fontFamily: "'Cormorant', serif" }}
          >
            O Que Dizem Meus Clientes
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              className="bg-white p-8 relative"
            >
              <Quote className="h-10 w-10 text-[#C4A891] mb-6" />
              
              <p className="text-gray-700 leading-relaxed mb-6 text-lg" style={{ fontFamily: "'Cormorant', serif" }}>
                "{testimonial.text}"
              </p>

              <div className="border-t border-gray-200 pt-4">
                <p className="font-semibold text-[#1A4D4D]">{testimonial.name}</p>
                <p className="text-sm text-gray-500">{testimonial.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
