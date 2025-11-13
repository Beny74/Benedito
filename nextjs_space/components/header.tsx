
'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Menu, X, Heart, Phone } from 'lucide-react'
import { motion } from 'framer-motion'

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
    setIsOpen(false)
  }

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <div className="flex items-center space-x-2">
            <Heart className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">
              Benedito Santos
            </span>
          </div>

          <nav className="hidden lg:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('inicio')}
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              Início
            </button>
            <button
              onClick={() => scrollToSection('sobre')}
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              Sobre
            </button>
            <button
              onClick={() => scrollToSection('metodo')}
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              Método
            </button>
            <button
              onClick={() => scrollToSection('servicos')}
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              Serviços
            </button>
            <button
              onClick={() => scrollToSection('depoimentos')}
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              Depoimentos
            </button>
            <Button
              onClick={() => scrollToSection('contato')}
              className="bg-blue-600 hover:bg-blue-700"
            >
              <Phone className="h-4 w-4 mr-2" />
              Agende sua Sessão
            </Button>
          </nav>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:hidden bg-white border-t"
          >
            <div className="px-4 py-6 space-y-4">
              <button
                onClick={() => scrollToSection('inicio')}
                className="block text-gray-700 hover:text-blue-600 font-medium"
              >
                Início
              </button>
              <button
                onClick={() => scrollToSection('sobre')}
                className="block text-gray-700 hover:text-blue-600 font-medium"
              >
                Sobre
              </button>
              <button
                onClick={() => scrollToSection('metodo')}
                className="block text-gray-700 hover:text-blue-600 font-medium"
              >
                Método
              </button>
              <button
                onClick={() => scrollToSection('servicos')}
                className="block text-gray-700 hover:text-blue-600 font-medium"
              >
                Serviços
              </button>
              <button
                onClick={() => scrollToSection('depoimentos')}
                className="block text-gray-700 hover:text-blue-600 font-medium"
              >
                Depoimentos
              </button>
              <Button
                onClick={() => scrollToSection('contato')}
                className="w-full bg-blue-600 hover:bg-blue-700 mt-4"
              >
                <Phone className="h-4 w-4 mr-2" />
                Agende sua Sessão
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.header>
  )
}
