
'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { GraduationCap, Award, MapPin, Calendar, BookOpen, Heart } from 'lucide-react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'

export function AboutSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const scrollToContact = () => {
    document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })
  }

  const qualifications = [
    'Formação em Economia e Administração de Empresas',
    'Especialização em Gestão de Pessoas',
    'Docência Universitária',
    'Formação em Psicanálise e Psicologia',
    'Especialista em Filosofia',
    'Certificado em PNL (Programação Neurolinguística)',
    'Hipnoterapeuta certificado',
    'Coach profissional',
    'Especialista em Eneagrama',
    'Formação em Neuroterapia'
  ]

  return (
    <section id="sobre" className="py-20 section-bg-even">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Heart className="h-6 w-6 text-blue-600" />
            <span className="text-blue-600 font-semibold text-lg">Conheça o Terapeuta</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            <span className="text-gradient">Benedito Santos</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Mais de uma década transformando vidas na comunidade brasileira da Bay Area de São Francisco
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative aspect-[4/5] max-w-md mx-auto bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-6">
              <Image
                src="/IMG_8063.JPEG"
                alt="Benedito Santos - Foto profissional do terapeuta"
                fill
                className="object-cover object-center rounded-xl shadow-xl"
              />
            </div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="grid grid-cols-3 gap-4 mt-8"
            >
              <div className="text-center p-4 bg-white rounded-xl shadow-sm">
                <Calendar className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">10+</div>
                <div className="text-sm text-gray-600">Anos</div>
              </div>
              <div className="text-center p-4 bg-white rounded-xl shadow-sm">
                <BookOpen className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">500+</div>
                <div className="text-sm text-gray-600">Clientes</div>
              </div>
              <div className="text-center p-4 bg-white rounded-xl shadow-sm">
                <MapPin className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">Bay</div>
                <div className="text-sm text-gray-600">Area</div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Uma Trajetória Única de Transformação
              </h3>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Com uma formação multidisciplinar que une o rigor acadêmico à sabedoria prática das terapias transformacionais, 
                Benedito Santos desenvolveu uma abordagem única que vai além do autodesenvolvimento tradicional.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Há mais de uma década atendendo a comunidade brasileira na Bay Area, ele criou o <strong className="text-blue-600">Método Transformação</strong> - 
                uma síntese poderosa que ativa a identidade verdadeira e o propósito de vida das pessoas.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="flex items-center space-x-3 mb-4">
                <GraduationCap className="h-6 w-6 text-blue-600" />
                <h4 className="text-xl font-semibold text-gray-900">Formação Completa</h4>
              </div>
              <div className="grid md:grid-cols-2 gap-2">
                {qualifications.map((qual, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                    className="flex items-center space-x-2"
                  >
                    <Award className="h-4 w-4 text-green-600 flex-shrink-0" />
                    <span className="text-sm text-gray-600">{qual}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1 }}
              className="p-6 bg-gradient-to-r from-blue-50 to-green-50 rounded-xl"
            >
              <h4 className="text-lg font-semibold text-gray-900 mb-3">
                Por que escolher Benedito Santos?
              </h4>
              <ul className="space-y-2 text-gray-700">
                <li>• Atendimento especializado à comunidade brasileira</li>
                <li>• Método exclusivo comprovado por centenas de transformações</li>
                <li>• Flexibilidade de horários para profissionais ocupados</li>
                <li>• Sessões online para sua comodidade</li>
              </ul>
            </motion.div>

            <Button
              onClick={scrollToContact}
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 font-semibold px-8 py-3"
            >
              Quero Conhecer o Método
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
