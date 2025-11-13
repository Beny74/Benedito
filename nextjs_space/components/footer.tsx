
'use client'

import { Heart, Instagram, Mail, Phone, MapPin } from 'lucide-react'
import { motion } from 'framer-motion'

export function Footer() {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container-custom">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Logo e Descrição */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="flex items-center space-x-2 mb-4">
              <Heart className="h-8 w-8 text-blue-400" />
              <span className="text-2xl font-bold">Benedito Santos</span>
            </div>
            <p className="text-gray-300 leading-relaxed mb-6 max-w-md">
              Mais de uma década transformando vidas na comunidade brasileira da Bay Area através do 
              Método Transformação - despertar de consciência e ativação do propósito de vida.
            </p>
            <div className="flex items-center space-x-4">
              <a
                href="https://www.instagram.com/benneditosantos/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 hover:bg-blue-600 p-3 rounded-full transition-colors duration-300 group"
              >
                <Instagram className="h-5 w-5 group-hover:scale-110 transition-transform" />
              </a>
              <a
                href="mailto:benneditosantos@gmail.com"
                className="bg-gray-800 hover:bg-green-600 p-3 rounded-full transition-colors duration-300 group"
              >
                <Mail className="h-5 w-5 group-hover:scale-110 transition-transform" />
              </a>
              <a
                href="tel:+14155045239"
                className="bg-gray-800 hover:bg-blue-600 p-3 rounded-full transition-colors duration-300 group"
              >
                <Phone className="h-5 w-5 group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </motion.div>

          {/* Links Rápidos */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-lg font-semibold mb-4 text-blue-400">Navegação</h4>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => scrollToSection('inicio')}
                  className="text-gray-300 hover:text-white transition-colors duration-300"
                >
                  Início
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('sobre')}
                  className="text-gray-300 hover:text-white transition-colors duration-300"
                >
                  Sobre
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('metodo')}
                  className="text-gray-300 hover:text-white transition-colors duration-300"
                >
                  Método Transformação
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('servicos')}
                  className="text-gray-300 hover:text-white transition-colors duration-300"
                >
                  Serviços
                </button>
              </li>
            </ul>
          </motion.div>

          {/* Informações de Contato */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h4 className="text-lg font-semibold mb-4 text-blue-400">Contato</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-blue-400 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-gray-300 text-sm">E-mail</div>
                  <a 
                    href="mailto:benneditosantos@gmail.com" 
                    className="text-white hover:text-blue-400 transition-colors"
                  >
                    benneditosantos@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Phone className="h-5 w-5 text-blue-400 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-gray-300 text-sm">Telefone</div>
                  <a 
                    href="tel:+14155045239" 
                    className="text-white hover:text-blue-400 transition-colors"
                  >
                    (415) 504-5239
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-blue-400 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-gray-300 text-sm">Localização</div>
                  <div className="text-white">Bay Area de São Francisco</div>
                  <div className="text-gray-300 text-sm">Atendimento Online</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Divisor e Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="border-t border-gray-800 mt-12 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm text-center md:text-left">
              © 2024 Benedito Santos. Todos os direitos reservados.
            </div>
            <div className="text-gray-400 text-sm text-center md:text-right">
              Transformando vidas na Bay Area desde 2014
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
