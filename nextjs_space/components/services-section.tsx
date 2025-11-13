
'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { User, Heart, Zap, Crown, Clock, MapPin, Calendar, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function ServicesSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const scrollToContact = () => {
    document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })
  }

  const services = [
    {
      icon: User,
      title: 'Sessões Individuais',
      subtitle: 'Transformação Pessoal Completa',
      description: 'Sessões profundas focadas no seu despertar de consciência e ativação do propósito de vida.',
      benefits: [
        'Dissolução de padrões limitantes inconscientes',
        'Reconexão com sua identidade verdadeira', 
        'Clareza sobre objetivos e direção de vida',
        'Equilíbrio emocional e mental duradouro'
      ],
      duration: '60-90 minutos',
      format: 'Online ou presencial',
      color: 'blue',
      popular: false
    },
    {
      icon: Heart,
      title: 'Terapia de Casal',
      subtitle: 'Relacionamentos Autênticos',
      description: 'Transformação profunda na dinâmica do casal, criando conexões mais genuínas e harmoniosas.',
      benefits: [
        'Comunicação autêntica e profunda',
        'Dissolução de conflitos recorrentes',
        'Reconexão emocional e espiritual',
        'Crescimento mútuo e individual'
      ],
      duration: '90 minutos',
      format: 'Online ou presencial',
      color: 'red',
      popular: false
    },
    {
      icon: Zap,
      title: 'Método Transformação',
      subtitle: 'Programa Completo de Transformação',
      description: 'Experiência transformacional completa com acompanhamento intensivo usando minha metodologia exclusiva.',
      benefits: [
        'Protocolo completo do Método Transformação',
        'Acompanhamento intensivo personalizado',
        'Ferramentas práticas para sustentação',
        'Resultados profundos e duradouros'
      ],
      duration: 'Programa personalizado',
      format: 'Online e presencial',
      color: 'green',
      popular: true
    },
    {
      icon: Crown,
      title: 'Mentoria Premium',
      subtitle: 'Desenvolvimento de Alto Nível',
      description: 'Mentoria exclusiva para líderes e profissionais que buscam excelência pessoal e profissional.',
      benefits: [
        'Desenvolvimento de liderança autêntica',
        'Estratégias avançadas de crescimento',
        'Acesso prioritário e flexibilidade total',
        'Acompanhamento contínuo e personalizado'
      ],
      duration: 'Flexível',
      format: 'Híbrido personalizado',
      color: 'purple',
      popular: false
    }
  ]

  const getColorClasses = (color: string) => {
    const colors = {
      blue: { 
        text: 'text-blue-600', 
        bg: 'bg-blue-50', 
        button: 'bg-blue-600 hover:bg-blue-700',
        border: 'border-blue-200',
        gradient: 'from-blue-50 to-blue-100'
      },
      red: { 
        text: 'text-red-600', 
        bg: 'bg-red-50', 
        button: 'bg-red-600 hover:bg-red-700',
        border: 'border-red-200',
        gradient: 'from-red-50 to-red-100'
      },
      green: { 
        text: 'text-green-600', 
        bg: 'bg-green-50', 
        button: 'bg-green-600 hover:bg-green-700',
        border: 'border-green-200',
        gradient: 'from-green-50 to-green-100'
      },
      purple: { 
        text: 'text-purple-600', 
        bg: 'bg-purple-50', 
        button: 'bg-purple-600 hover:bg-purple-700',
        border: 'border-purple-200',
        gradient: 'from-purple-50 to-purple-100'
      }
    }
    return colors[color as keyof typeof colors]
  }

  return (
    <section id="servicos" className="py-20 section-bg-even">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Zap className="h-6 w-6 text-blue-600" />
            <span className="text-blue-600 font-semibold text-lg">Serviços de Transformação</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Caminhos para sua <span className="text-gradient">Transformação</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Escolha a modalidade que melhor se adapta ao seu momento de vida e objetivos de transformação
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon
            const colorClasses = getColorClasses(service.color)
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 group hover:-translate-y-1 border-2 ${
                  service.popular ? 'border-yellow-400' : colorClasses?.border
                }`}
              >
                {service.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-to-r from-yellow-400 to-orange-400 text-black px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                      MAIS PROCURADO
                    </div>
                  </div>
                )}
                
                <div className={`inline-flex p-4 rounded-full ${colorClasses?.bg} mb-6 group-hover:scale-110 transition-transform`}>
                  <IconComponent className={`h-8 w-8 ${colorClasses?.text}`} />
                </div>
                
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{service.title}</h3>
                  <p className={`font-semibold ${colorClasses?.text} mb-4`}>{service.subtitle}</p>
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                </div>

                <div className="space-y-3 mb-6">
                  {service.benefits.map((benefit, benefitIndex) => (
                    <div key={benefitIndex} className="flex items-start space-x-3">
                      <div className={`w-5 h-5 rounded-full ${colorClasses?.bg} flex items-center justify-center mt-0.5`}>
                        <div className={`w-2 h-2 ${colorClasses?.text.replace('text-', 'bg-')} rounded-full`}></div>
                      </div>
                      <span className="text-gray-700 text-sm leading-relaxed">{benefit}</span>
                    </div>
                  ))}
                </div>

                <div className={`bg-gradient-to-r ${colorClasses?.gradient} p-4 rounded-xl mb-6`}>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <Clock className={`h-4 w-4 ${colorClasses?.text}`} />
                      <span className="text-gray-700">{service.duration}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className={`h-4 w-4 ${colorClasses?.text}`} />
                      <span className="text-gray-700">{service.format}</span>
                    </div>
                  </div>
                </div>

                <Button
                  onClick={scrollToContact}
                  className={`w-full ${colorClasses?.button} font-semibold group-hover:scale-105 transition-transform`}
                  size="lg"
                >
                  <Calendar className="h-4 w-4 mr-2" />
                  Agendar {service.title}
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16 p-8 bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Não tem certeza qual serviço é ideal para você?
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Agende uma conversa inicial gratuita de 15 minutos para descobrirmos juntos o melhor caminho para sua transformação.
          </p>
          <Button
            onClick={scrollToContact}
            size="lg"
            variant="outline"
            className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-semibold px-8"
          >
            Conversa Inicial Gratuita
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
