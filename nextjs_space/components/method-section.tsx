
'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Zap, Target, Brain, Heart, Compass, Sparkles, ArrowRight, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function MethodSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const scrollToContact = () => {
    document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })
  }

  const pillars = [
    {
      icon: Brain,
      title: 'Despertar da Consciência',
      description: 'Identificação e dissolução de padrões limitantes inconscientes',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      icon: Target,
      title: 'Ativação da Identidade',
      description: 'Reconexão com sua essência verdadeira e autenticidade',
      color: 'text-green-600', 
      bgColor: 'bg-green-50'
    },
    {
      icon: Compass,
      title: 'Descoberta do Propósito',
      description: 'Clareza sobre sua missão de vida e direcionamento',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    }
  ]

  const benefits = [
    'Libertação de crenças limitantes que impedem seu crescimento',
    'Clareza total sobre quem você realmente é e o que quer da vida',
    'Equilíbrio emocional, mental, espiritual e físico',
    'Relacionamentos mais autênticos e profundos',
    'Propósito de vida ativado com direcionamento claro',
    'Autoconfiança genuína baseada em autoconhecimento real'
  ]

  const problems = [
    'Sente que não está vivendo sua vida verdadeira?',
    'Sempre tentando mudanças superficiais sem resultados duradouros?',
    'Preso em padrões repetitivos que sabota seu potencial?',
    'Falta de clareza sobre seu propósito e direção de vida?',
    'Desequilíbrio emocional constante apesar dos esforços?'
  ]

  return (
    <section id="metodo" className="py-20 section-bg-odd">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Sparkles className="h-6 w-6 text-blue-600" />
            <span className="text-blue-600 font-semibold text-lg">Exclusivo e Comprovado</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            O <span className="text-gradient">Método Transformação</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Vai além do autodesenvolvimento comum - uma abordagem revolucionária que desperta sua consciência verdadeira
          </p>
        </motion.div>

        {/* Seção Problema */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-gradient-to-r from-red-50 to-orange-50 p-8 rounded-2xl mb-16 border-l-4 border-red-500"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Você se identifica com alguma dessas situações?
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {problems.map((problem, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                className="flex items-start space-x-3 bg-white p-4 rounded-lg shadow-sm"
              >
                <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center mt-0.5">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                </div>
                <span className="text-gray-700 text-sm leading-relaxed">{problem}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Três Pilares */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-16"
        >
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Os 3 Pilares da Transformação Real
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {pillars.map((pillar, index) => {
              const IconComponent = pillar.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.2 }}
                  className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 text-center group hover:-translate-y-2 transform transition-transform"
                >
                  <div className={`inline-flex p-4 rounded-full ${pillar.bgColor} mb-6 group-hover:scale-110 transition-transform`}>
                    <IconComponent className={`h-8 w-8 ${pillar.color}`} />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-4">{pillar.title}</h4>
                  <p className="text-gray-600 leading-relaxed">{pillar.description}</p>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Benefícios */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-gradient-to-r from-green-50 to-blue-50 p-8 rounded-2xl mb-16"
        >
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-8">
            Resultados que Você Pode Esperar
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                className="flex items-start space-x-3 bg-white p-4 rounded-lg shadow-sm"
              >
                <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700 leading-relaxed">{benefit}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Diferencial */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="bg-gradient-to-r from-blue-600 to-green-600 text-white p-12 rounded-2xl text-center"
        >
          <Zap className="h-16 w-16 mx-auto mb-6 text-yellow-300" />
          <h3 className="text-3xl font-bold mb-6">
            Por que o Método Transformação é Diferente?
          </h3>
          <p className="text-xl leading-relaxed max-w-4xl mx-auto mb-8">
            Enquanto outras abordagens focam apenas em sintomas superficiais, o Método Transformação 
            trabalha diretamente na <strong>raiz da sua essência</strong>, promovendo mudanças profundas 
            que se refletem em todas as áreas da sua vida - emocional, mental, espiritual e física.
          </p>
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white/10 p-6 rounded-xl backdrop-blur-sm">
              <Heart className="h-8 w-8 mx-auto mb-3 text-yellow-300" />
              <h4 className="font-semibold mb-2">Abordagem Integral</h4>
              <p className="text-blue-100 text-sm">Trabalha todas as dimensões do ser humano simultaneamente</p>
            </div>
            <div className="bg-white/10 p-6 rounded-xl backdrop-blur-sm">
              <Target className="h-8 w-8 mx-auto mb-3 text-yellow-300" />
              <h4 className="font-semibold mb-2">Resultados Duradouros</h4>
              <p className="text-blue-100 text-sm">Transformações que permanecem porque vêm de dentro</p>
            </div>
            <div className="bg-white/10 p-6 rounded-xl backdrop-blur-sm">
              <Brain className="h-8 w-8 mx-auto mb-3 text-yellow-300" />
              <h4 className="font-semibold mb-2">Personalizado</h4>
              <p className="text-blue-100 text-sm">Adaptado à sua realidade e necessidades únicas</p>
            </div>
          </div>
          <Button
            onClick={scrollToContact}
            size="lg"
            className="bg-yellow-500 text-black hover:bg-yellow-400 font-semibold text-xl px-8 py-4 h-auto"
          >
            Quero Experimentar o Método Transformação
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
