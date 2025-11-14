
'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export function HeroSection() {
  const scrollToContact = () => {
    document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToMethod = () => {
    document.getElementById('metodo')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="inicio" className="relative min-h-screen flex items-center bg-[#F5F1ED] pt-24 lg:pt-32">
      <div className="container-custom w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1 text-center lg:text-left"
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-[#C4A891] text-xl mb-4 heading-script"
              style={{ fontFamily: "'Cormorant', serif" }}
            >
              transforme sua vida
            </motion.p>
            
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-5xl md:text-7xl font-bold leading-tight mb-8 text-[#1A4D4D] heading-main"
              style={{ fontFamily: "'Cormorant', serif" }}
            >
              Benedito Santos
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="text-lg md:text-xl text-gray-700 mb-4 leading-relaxed max-w-lg mx-auto lg:mx-0"
            >
              Especialista em Despertar uma Maior Consciência de Si
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="text-base md:text-lg text-gray-600 mb-10 leading-relaxed max-w-lg mx-auto lg:mx-0"
            >
              Mais de uma década ajudando a comunidade brasileira na Bay Area a superar barreiras internas e viver com propósito.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <button
                onClick={scrollToContact}
                className="bg-[#1A4D4D] text-white px-10 py-4 text-sm uppercase tracking-wider font-medium transition-all duration-300 hover:bg-[#0F3E3E] shadow-lg hover:shadow-xl"
              >
                Agende Sua Sessão
              </button>
              <button
                onClick={scrollToMethod}
                className="bg-[#F4D5C6] text-[#1A4D4D] px-10 py-4 text-sm uppercase tracking-wider font-medium transition-all duration-300 hover:bg-[#F0C9BA]"
              >
                Conheça o Método
              </button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-1 lg:order-2 relative"
          >
            <div className="relative aspect-[3/4] max-w-md mx-auto overflow-hidden">
              <Image
                src="/IMG_8063.JPEG"
                alt="Benedito Santos - Terapeuta especialista em transformação pessoal"
                fill
                className="object-cover object-center"
                priority
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
