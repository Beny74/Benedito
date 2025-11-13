
'use client'

import { Button } from '@/components/ui/button'
import { ArrowRight, Sparkles, Clock, Users } from 'lucide-react'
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
    <section id="inicio" className="relative min-h-screen flex items-center hero-gradient">
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="flex items-center space-x-2 mb-6"
            >
              <Sparkles className="h-6 w-6 text-yellow-300" />
              <span className="text-yellow-300 font-semibold text-lg">
                Método Transformação Exclusivo
              </span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-4xl md:text-6xl font-bold leading-tight mb-6"
            >
              Desperte sua{' '}
              <span className="text-yellow-300">Consciência</span> e
              Transforme sua Vida
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="text-xl text-blue-50 mb-8 leading-relaxed"
            >
              Você sente que está preso em padrões limitantes? Já tentou mudanças superficiais mas nada transformou sua essência? É hora de ir além do autodesenvolvimento comum.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 mb-8"
            >
              <Button
                onClick={scrollToContact}
                size="lg"
                className="bg-yellow-500 text-black hover:bg-yellow-400 font-semibold text-lg px-8 py-4 h-auto"
              >
                Agende Agora sua Transformação
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                onClick={scrollToMethod}
                variant="outline"
                size="lg"
                className="border-2 border-white text-white hover:bg-white hover:text-blue-600 bg-transparent font-semibold text-lg px-8 py-4 h-auto transition-all duration-300"
              >
                Conhecer o Método
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="grid grid-cols-2 gap-6 text-center sm:text-left"
            >
              <div className="flex items-center space-x-3">
                <div className="bg-white/20 p-2 rounded-full">
                  <Clock className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-2xl font-bold">10+</div>
                  <div className="text-blue-100 text-sm">Anos de experiência</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="bg-white/20 p-2 rounded-full">
                  <Users className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-2xl font-bold">500+</div>
                  <div className="text-blue-100 text-sm">Vidas transformadas</div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-square max-w-md mx-auto bg-white/10 rounded-full p-8 backdrop-blur-sm">
              <Image
                src="/IMG_8057-removebg-preview.png"
                alt="Benedito Santos - Terapeuta especialista em transformação pessoal"
                fill
                className="object-cover object-center rounded-full"
                priority
              />
            </div>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-4 -right-4 w-20 h-20 border-4 border-dashed border-yellow-300 rounded-full"
            ></motion.div>
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute -bottom-4 -left-4 w-16 h-16 border-4 border-dashed border-green-300 rounded-full"
            ></motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
