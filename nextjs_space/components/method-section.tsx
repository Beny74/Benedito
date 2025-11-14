
'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Lightbulb, Target, Sparkles } from 'lucide-react'

export function MethodSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const pillars = [
    {
      icon: Lightbulb,
      title: 'Consciência',
      description: 'Despertar uma consciência profunda sobre si mesmo, indo além das camadas superficiais do autoconhecimento.',
    },
    {
      icon: Target,
      title: 'Identidade',
      description: 'Ativar sua verdadeira identidade, reconectando você com quem realmente é, sem máscaras ou padrões limitantes.',
    },
    {
      icon: Sparkles,
      title: 'Propósito',
      description: 'Encontrar e viver seu propósito autêntico, com clareza, equilíbrio emocional e direção em todos os aspectos da vida.',
    },
  ]

  const scrollToContact = () => {
    document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="metodo" className="py-24 lg:py-32 bg-[#F5F1ED]" ref={ref}>
      <div className="container-custom">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-[#C4A891] text-xl mb-4 heading-script"
            style={{ fontFamily: "'Cormorant', serif" }}
          >
            descubra o caminho
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-[#1A4D4D] mb-6 heading-main"
            style={{ fontFamily: "'Cormorant', serif" }}
          >
            O Método Transformação
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-gray-700 leading-relaxed"
          >
            Um método exclusivo criado para ativar sua identidade e propósito, promovendo uma transformação completa: emocional, espiritual e até física.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
          {pillars.map((pillar, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              className="bg-white p-8 text-center group hover:shadow-xl transition-all duration-300"
            >
              <div className="bg-[#F5F1ED] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-[#1A4D4D] transition-colors duration-300">
                <pillar.icon className="h-8 w-8 text-[#1A4D4D] group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-2xl font-semibold text-[#1A4D4D] mb-4 heading-main" style={{ fontFamily: "'Cormorant', serif" }}>
                {pillar.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center"
        >
          <button
            onClick={scrollToContact}
            className="bg-[#1A4D4D] text-white px-12 py-4 text-sm uppercase tracking-wider font-medium transition-all duration-300 hover:bg-[#0F3E3E] shadow-lg hover:shadow-xl"
          >
            Agendar Consulta
          </button>
        </motion.div>
      </div>
    </section>
  )
}
