
'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Star, Quote, User, MapPin } from 'lucide-react'

export function TestimonialsSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const testimonials = [
    {
      name: 'Maria Santos',
      location: 'San Jose, CA',
      service: 'Método Transformação',
      rating: 5,
      text: 'Depois de anos tentando diferentes abordagens, finalmente encontrei no Benedito alguém que entende profundamente a alma brasileira. O Método Transformação me ajudou a descobrir quem eu realmente sou e me libertou de padrões que me limitavam há décadas. Minha vida mudou completamente!',
      highlight: 'Descobri quem eu realmente sou'
    },
    {
      name: 'Carlos Rodriguez',
      location: 'Fremont, CA',
      service: 'Terapia de Casal',
      rating: 5,
      text: 'Minha esposa e eu estávamos à beira do divórcio. O trabalho do Benedito não apenas salvou nosso casamento, mas nos ajudou a criar uma conexão que nunca havíamos experimentado. Hoje somos mais unidos e autênticos um com o outro.',
      highlight: 'Salvou nosso casamento'
    },
    {
      name: 'Ana Oliveira',
      location: 'Mountain View, CA',
      service: 'Sessões Individuais',
      rating: 5,
      text: 'Como executiva, estava sempre correndo atrás de metas externas, mas me sentia vazia por dentro. Benedito me ajudou a encontrar meu verdadeiro propósito e hoje lidero minha equipe com muito mais autenticidade e satisfação pessoal.',
      highlight: 'Encontrei meu verdadeiro propósito'
    },
    {
      name: 'Roberto Silva',
      location: 'Palo Alto, CA',
      service: 'Mentoria Premium',
      rating: 5,
      text: 'A mentoria com Benedito transformou não apenas minha vida pessoal, mas também minha liderança profissional. Aprendi a tomar decisões baseadas na minha essência verdadeira, o que trouxe resultados extraordinários tanto na empresa quanto em casa.',
      highlight: 'Liderança autêntica'
    },
    {
      name: 'Lucia Costa',
      location: 'San Francisco, CA',
      service: 'Método Transformação',
      rating: 5,
      text: 'Estava perdida após grandes mudanças na minha vida. O Método Transformação me deu clareza total sobre minha identidade e direção. Hoje vivo com propósito claro e uma paz interior que nunca pensei ser possível.',
      highlight: 'Clareza total sobre minha identidade'
    },
    {
      name: 'Fernando Alves',
      location: 'San Mateo, CA',
      service: 'Sessões Individuais',
      rating: 5,
      text: 'Benedito tem um dom especial para ver além da superfície. Em poucas sessões, ele me ajudou a identificar e transformar questões que carregava há anos. Sua abordagem vai muito além da terapia tradicional.',
      highlight: 'Dom especial para transformação'
    }
  ]

  return (
    <section id="depoimentos" className="py-20 section-bg-odd">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Star className="h-6 w-6 text-yellow-500" />
            <span className="text-blue-600 font-semibold text-lg">Transformações Reais</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            O que dizem quem já se <span className="text-gradient">Transformou</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Centenas de pessoas já experimentaram a transformação real através do Método Transformação
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-8 relative group hover:-translate-y-1 transform transition-transform"
            >
              <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity">
                <Quote className="h-12 w-12 text-blue-600" />
              </div>
              
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              
              <div className="mb-6">
                <p className="text-gray-700 leading-relaxed text-lg mb-4">
                  "{testimonial.text}"
                </p>
                <div className="bg-gradient-to-r from-blue-50 to-green-50 p-3 rounded-lg">
                  <p className="text-blue-600 font-semibold text-sm">
                    "{testimonial.highlight}"
                  </p>
                </div>
              </div>
              
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="bg-gradient-to-br from-blue-100 to-green-100 p-3 rounded-full">
                    <User className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <div className="flex items-center space-x-1 text-sm text-gray-600">
                      <MapPin className="h-3 w-3" />
                      <span>{testimonial.location}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="bg-blue-100 text-blue-600 text-xs font-semibold px-3 py-1 rounded-full">
                    {testimonial.service}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-16 p-8 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-2xl"
        >
          <Star className="h-16 w-16 mx-auto mb-6 text-yellow-300" />
          <h3 className="text-3xl font-bold mb-4">
            Seja a Próxima História de Transformação
          </h3>
          <p className="text-xl text-blue-50 mb-6 max-w-2xl mx-auto">
            Centenas de pessoas já descobriram sua verdadeira identidade e propósito de vida. 
            <strong className="text-yellow-300"> Quando será a sua vez?</strong>
          </p>
          <div className="grid grid-cols-3 gap-8 max-w-xl mx-auto">
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-300 mb-2">500+</div>
              <div className="text-blue-100 text-sm">Vidas transformadas</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-300 mb-2">10+</div>
              <div className="text-blue-100 text-sm">Anos de experiência</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-300 mb-2">5⭐</div>
              <div className="text-blue-100 text-sm">Avaliação média</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
