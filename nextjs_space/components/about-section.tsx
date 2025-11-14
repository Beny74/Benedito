
'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'
import { GraduationCap, Brain, Heart, Target } from 'lucide-react'

export function AboutSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const qualifications = [
    { icon: GraduationCap, text: 'Economia, Administração, Gestão de Pessoas e Docência' },
    { icon: Brain, text: 'Psicanálise, Psicologia e Filosofia' },
    { icon: Heart, text: 'PNL, Hipnoterapia e Coaching' },
    { icon: Target, text: 'Eneagrama e Neuroterapia' },
  ]

  const scrollToMethod = () => {
    document.getElementById('metodo')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="sobre" className="py-24 lg:py-32 bg-white" ref={ref}>
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <p className="text-[#C4A891] text-xl heading-script" style={{ fontFamily: "'Cormorant', serif" }}>
              conheça sua jornada
            </p>
            
            <h2 className="text-4xl md:text-5xl font-bold text-[#1A4D4D] mb-6 heading-main" style={{ fontFamily: "'Cormorant', serif" }}>
              Sobre Benedito Santos
            </h2>
            
            <p className="text-lg text-gray-700 leading-relaxed">
              Benedito Santos é especialista em despertar uma maior consciência de si nas pessoas, indo além do autodesenvolvimento ou autoconhecimento.
            </p>

            <p className="text-base text-gray-600 leading-relaxed">
              Com uma vasta formação acadêmica que inclui economia, administração de empresas, gestão de pessoas e docência universitária, ele se especializou em áreas como psicanálise, psicologia, filosofia, programação neurolinguística, hipnoterapia, coaching, eneagrama e neuroterapia.
            </p>

            <p className="text-base text-gray-600 leading-relaxed">
              Com mais de uma década de atuação, ele já ajudou centenas de pessoas a superar barreiras internas, a se reconectarem com quem realmente são, e a viverem com mais equilíbrio emocional e clareza em seus objetivos.
            </p>

            <div className="space-y-4 pt-6">
              {qualifications.map((qual, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex items-start space-x-4"
                >
                  <div className="bg-[#F5F1ED] p-3 rounded-full flex-shrink-0">
                    <qual.icon className="h-5 w-5 text-[#1A4D4D]" />
                  </div>
                  <p className="text-gray-700 pt-2">{qual.text}</p>
                </motion.div>
              ))}
            </div>

            <button
              onClick={scrollToMethod}
              className="bg-[#1A4D4D] text-white px-10 py-4 text-sm uppercase tracking-wider font-medium transition-all duration-300 hover:bg-[#0F3E3E] mt-8"
            >
              Conhecer o Método
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[3/4] max-w-md mx-auto overflow-hidden">
              <Image
                src="/IMG_8057-removebg-preview.png"
                alt="Benedito Santos - Especialista em transformação pessoal"
                fill
                className="object-contain object-center"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
