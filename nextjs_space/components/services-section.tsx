
'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { User, Users, Sparkles, Target } from 'lucide-react'

export function ServicesSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const services = [
    {
      icon: User,
      title: 'Sessões Individuais',
      description: 'Trabalho personalizado focado em suas necessidades específicas, ajudando você a superar barreiras internas e despertar sua consciência.',
      benefits: ['Atendimento personalizado', 'Transformação profunda', 'Resultados duradouros'],
    },
    {
      icon: Users,
      title: 'Terapia de Casal',
      description: 'Reconexão emocional e fortalecimento do relacionamento através da compreensão mútua e desenvolvimento conjunto.',
      benefits: ['Comunicação efetiva', 'Resolução de conflitos', 'Fortalecimento do vínculo'],
    },
    {
      icon: Sparkles,
      title: 'Método Transformação',
      description: 'Programa completo que ativa sua identidade e propósito, promovendo transformação emocional, espiritual e física.',
      benefits: ['Método exclusivo', 'Transformação integral', 'Acompanhamento contínuo'],
    },
    {
      icon: Target,
      title: 'Mentoria',
      description: 'Desenvolvimento contínuo com orientação especializada para alcançar seus objetivos de vida e carreira com clareza e propósito.',
      benefits: ['Orientação estratégica', 'Desenvolvimento profissional', 'Clareza de objetivos'],
    },
  ]

  const scrollToContact = () => {
    document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="servicos" className="py-24 lg:py-32 bg-white" ref={ref}>
      <div className="container-custom">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-[#C4A891] text-xl mb-4 heading-script"
            style={{ fontFamily: "'Cormorant', serif" }}
          >
            trabalhe comigo
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-[#1A4D4D] mb-6 heading-main"
            style={{ fontFamily: "'Cormorant', serif" }}
          >
            Serviços Oferecidos
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-gray-700 leading-relaxed"
          >
            Escolha a modalidade que melhor atende suas necessidades de transformação pessoal.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              className="bg-[#F5F1ED] p-8 group hover:shadow-xl transition-all duration-300"
            >
              <div className="bg-white w-14 h-14 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#1A4D4D] transition-colors duration-300">
                <service.icon className="h-7 w-7 text-[#1A4D4D] group-hover:text-white transition-colors duration-300" />
              </div>
              
              <h3 className="text-2xl font-semibold text-[#1A4D4D] mb-4 heading-main" style={{ fontFamily: "'Cormorant', serif" }}>
                {service.title}
              </h3>
              
              <p className="text-gray-700 leading-relaxed mb-6">
                {service.description}
              </p>

              <ul className="space-y-2 mb-6">
                {service.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-center text-sm text-gray-600">
                    <span className="w-1.5 h-1.5 bg-[#1A4D4D] rounded-full mr-3"></span>
                    {benefit}
                  </li>
                ))}
              </ul>

              <button
                onClick={scrollToContact}
                className="text-[#1A4D4D] font-medium text-sm uppercase tracking-wider hover:text-[#0F3E3E] transition-colors duration-300"
              >
                Saiba Mais →
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
