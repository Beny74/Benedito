
'use client'

import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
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
        isScrolled ? 'bg-white/98 backdrop-blur-sm shadow-sm' : 'bg-[#F5F1ED]/95'
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-20 lg:h-24">
          <button
            onClick={() => scrollToSection('inicio')}
            className="text-2xl lg:text-3xl font-cormorant font-semibold text-[#1A4D4D] hover:opacity-80 transition-opacity"
            style={{ fontFamily: "'Cormorant', serif" }}
          >
            BENEDITO SANTOS
          </button>

          <nav className="hidden lg:flex items-center space-x-10">
            <button
              onClick={() => scrollToSection('inicio')}
              className="text-sm uppercase tracking-wider text-gray-700 hover:text-[#1A4D4D] font-medium transition-colors"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('sobre')}
              className="text-sm uppercase tracking-wider text-gray-700 hover:text-[#1A4D4D] font-medium transition-colors"
            >
              Sobre
            </button>
            <button
              onClick={() => scrollToSection('metodo')}
              className="text-sm uppercase tracking-wider text-gray-700 hover:text-[#1A4D4D] font-medium transition-colors"
            >
              Método
            </button>
            <button
              onClick={() => scrollToSection('servicos')}
              className="text-sm uppercase tracking-wider text-gray-700 hover:text-[#1A4D4D] font-medium transition-colors"
            >
              Serviços
            </button>
            <button
              onClick={() => scrollToSection('contato')}
              className="bg-[#1A4D4D] text-white px-6 py-3 text-sm uppercase tracking-wider font-medium transition-all duration-300 hover:bg-[#0F3E3E]"
            >
              Contato
            </button>
          </nav>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-[#1A4D4D]"
            aria-label="Menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:hidden bg-white border-t border-gray-200"
          >
            <div className="px-4 py-6 space-y-4">
              <button
                onClick={() => scrollToSection('inicio')}
                className="block w-full text-left text-sm uppercase tracking-wider text-gray-700 hover:text-[#1A4D4D] font-medium py-2"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('sobre')}
                className="block w-full text-left text-sm uppercase tracking-wider text-gray-700 hover:text-[#1A4D4D] font-medium py-2"
              >
                Sobre
              </button>
              <button
                onClick={() => scrollToSection('metodo')}
                className="block w-full text-left text-sm uppercase tracking-wider text-gray-700 hover:text-[#1A4D4D] font-medium py-2"
              >
                Método
              </button>
              <button
                onClick={() => scrollToSection('servicos')}
                className="block w-full text-left text-sm uppercase tracking-wider text-gray-700 hover:text-[#1A4D4D] font-medium py-2"
              >
                Serviços
              </button>
              <button
                onClick={() => scrollToSection('contato')}
                className="w-full bg-[#1A4D4D] text-white px-6 py-3 text-sm uppercase tracking-wider font-medium transition-all duration-300 hover:bg-[#0F3E3E] mt-4"
              >
                Contato
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.header>
  )
}
