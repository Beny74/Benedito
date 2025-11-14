
'use client'

import { Instagram, Mail, Phone, MapPin } from 'lucide-react'

export function Footer() {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-[#1A4D4D] text-white">
      <div className="container-custom py-16">
        <div className="max-w-5xl mx-auto text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 heading-main" style={{ fontFamily: "'Cormorant', serif" }}>
            BENEDITO SANTOS
          </h2>
          <p className="text-lg text-white/80">
            Especialista em Transformação Pessoal
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto mb-12">
          <div className="text-center">
            <h3 className="text-lg font-semibold mb-4 uppercase tracking-wider">Navegação</h3>
            <div className="space-y-2">
              <button
                onClick={() => scrollToSection('inicio')}
                className="block w-full text-white/80 hover:text-white transition-colors text-sm uppercase tracking-wider"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('sobre')}
                className="block w-full text-white/80 hover:text-white transition-colors text-sm uppercase tracking-wider"
              >
                Sobre
              </button>
              <button
                onClick={() => scrollToSection('metodo')}
                className="block w-full text-white/80 hover:text-white transition-colors text-sm uppercase tracking-wider"
              >
                Método
              </button>
              <button
                onClick={() => scrollToSection('servicos')}
                className="block w-full text-white/80 hover:text-white transition-colors text-sm uppercase tracking-wider"
              >
                Serviços
              </button>
            </div>
          </div>

          <div className="text-center">
            <h3 className="text-lg font-semibold mb-4 uppercase tracking-wider">Contato</h3>
            <div className="space-y-3">
              <a
                href="mailto:benneditosantos@gmail.com"
                className="flex items-center justify-center text-white/80 hover:text-white transition-colors text-sm"
              >
                <Mail className="h-4 w-4 mr-2" />
                benneditosantos@gmail.com
              </a>
              <a
                href="tel:+14155045239"
                className="flex items-center justify-center text-white/80 hover:text-white transition-colors text-sm"
              >
                <Phone className="h-4 w-4 mr-2" />
                (415) 504-5239
              </a>
              <div className="flex items-center justify-center text-white/80 text-sm">
                <MapPin className="h-4 w-4 mr-2" />
                Bay Area, San Francisco
              </div>
            </div>
          </div>

          <div className="text-center">
            <h3 className="text-lg font-semibold mb-4 uppercase tracking-wider">Redes Sociais</h3>
            <div className="flex justify-center space-x-6">
              <a
                href="https://www.instagram.com/benneditosantos/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 hover:text-white transition-colors"
              >
                <Instagram className="h-6 w-6" />
              </a>
            </div>
            <p className="mt-4 text-sm text-white/60">
              @benneditosantos
            </p>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 text-center">
          <p className="text-sm text-white/60">
            © {new Date().getFullYear()} Benedito Santos. Todos os direitos reservados.
          </p>
          <p className="text-xs text-white/40 mt-2">
            Atendimento online para a comunidade brasileira
          </p>
        </div>
      </div>
    </footer>
  )
}
