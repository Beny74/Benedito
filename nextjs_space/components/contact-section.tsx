'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Mail, Phone, MapPin, Instagram } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useToast } from '@/hooks/use-toast'

export function ContactSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const { toast } = useToast()
  
  const [agendamentoData, setAgendamentoData] = useState({
    nome: '',
    email: '',
    telefone: '',
    servico: 'sessao-individual',
    dataHorario: '',
    mensagem: ''
  })
  
  const [contatoData, setContatoData] = useState({
    nome: '',
    email: '',
    telefone: '',
    mensagem: ''
  })
  
  const [loading, setLoading] = useState({ agendamento: false, contato: false })

  const handleAgendamentoChange = (field: string, value: string) => {
    setAgendamentoData(prev => ({ ...prev, [field]: value }))
  }

  const handleContatoChange = (field: string, value: string) => {
    setContatoData(prev => ({ ...prev, [field]: value }))
  }

  const handleAgendamentoSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(prev => ({ ...prev, agendamento: true }))
    
    try {
      const response = await fetch('/api/agendamento', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(agendamentoData),
      })

      if (response.ok) {
        toast({
          title: "Solicitação enviada!",
          description: "Entraremos em contato em breve para confirmar seu agendamento.",
        })
        setAgendamentoData({
          nome: '',
          email: '',
          telefone: '',
          servico: 'sessao-individual',
          dataHorario: '',
          mensagem: ''
        })
      } else {
        throw new Error('Erro ao enviar')
      }
    } catch (error) {
      toast({
        title: "Erro",
        description: "Não foi possível enviar sua solicitação. Tente novamente.",
        variant: "destructive",
      })
    } finally {
      setLoading(prev => ({ ...prev, agendamento: false }))
    }
  }

  const handleContatoSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(prev => ({ ...prev, contato: true }))
    
    try {
      const response = await fetch('/api/contato', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contatoData),
      })

      if (response.ok) {
        const emailSubject = `Contato de ${contatoData.nome}`
        const emailBody = `Nome: ${contatoData.nome}%0D%0AEmail: ${contatoData.email}%0D%0ATelefone: ${contatoData.telefone}%0D%0A%0D%0AMensagem:%0D%0A${contatoData.mensagem}`
        window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=benneditosantos@gmail.com&su=${emailSubject}&body=${emailBody}`, '_blank')
        
        toast({
          title: "Mensagem enviada!",
          description: "Obrigado pelo contato. Responderemos em breve.",
        })
        setContatoData({
          nome: '',
          email: '',
          telefone: '',
          mensagem: ''
        })
      } else {
        throw new Error('Erro ao enviar')
      }
    } catch (error) {
      toast({
        title: "Erro",
        description: "Não foi possível enviar sua mensagem. Tente novamente.",
        variant: "destructive",
      })
    } finally {
      setLoading(prev => ({ ...prev, contato: false }))
    }
  }

  return (
    <section id="contato" className="py-24 lg:py-32 bg-white" ref={ref}>
      <div className="container-custom">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-[#C4A891] text-xl mb-4 heading-script"
            style={{ fontFamily: "'Cormorant', serif" }}
          >
            vamos conversar
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-[#1A4D4D] mb-6 heading-main"
            style={{ fontFamily: "'Cormorant', serif" }}
          >
            Entre em Contato
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-gray-700 leading-relaxed"
          >
            Dê o primeiro passo para sua transformação. Entre em contato e agende sua sessão.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Formulário de Agendamento */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="bg-[#F5F1ED] p-8"
          >
            <h3 className="text-2xl font-semibold text-[#1A4D4D] mb-6 heading-main" style={{ fontFamily: "'Cormorant', serif" }}>
              Agende sua Sessão
            </h3>
            
            <form onSubmit={handleAgendamentoSubmit} className="space-y-6">
              <div>
                <Label htmlFor="agendamento-nome" className="text-gray-700">Nome Completo</Label>
                <Input
                  id="agendamento-nome"
                  value={agendamentoData.nome}
                  onChange={(e) => handleAgendamentoChange('nome', e.target.value)}
                  required
                  className="mt-2 bg-white border-gray-300 focus:border-[#1A4D4D] focus:ring-[#1A4D4D]"
                />
              </div>

              <div>
                <Label htmlFor="agendamento-email" className="text-gray-700">Email</Label>
                <Input
                  id="agendamento-email"
                  type="email"
                  value={agendamentoData.email}
                  onChange={(e) => handleAgendamentoChange('email', e.target.value)}
                  required
                  className="mt-2 bg-white border-gray-300 focus:border-[#1A4D4D] focus:ring-[#1A4D4D]"
                />
              </div>

              <div>
                <Label htmlFor="agendamento-telefone" className="text-gray-700">Telefone</Label>
                <Input
                  id="agendamento-telefone"
                  type="tel"
                  value={agendamentoData.telefone}
                  onChange={(e) => handleAgendamentoChange('telefone', e.target.value)}
                  required
                  className="mt-2 bg-white border-gray-300 focus:border-[#1A4D4D] focus:ring-[#1A4D4D]"
                />
              </div>

              <div>
                <Label htmlFor="agendamento-servico" className="text-gray-700">Serviço de Interesse</Label>
                <Select value={agendamentoData.servico} onValueChange={(value) => handleAgendamentoChange('servico', value)}>
                  <SelectTrigger className="mt-2 bg-white border-gray-300 focus:border-[#1A4D4D] focus:ring-[#1A4D4D]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sessao-individual">Sessão Individual</SelectItem>
                    <SelectItem value="terapia-casal">Terapia de Casal</SelectItem>
                    <SelectItem value="metodo-transformacao">Método Transformação</SelectItem>
                    <SelectItem value="mentoria">Mentoria</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="agendamento-data" className="text-gray-700">Data/Horário Preferido</Label>
                <Input
                  id="agendamento-data"
                  type="datetime-local"
                  value={agendamentoData.dataHorario}
                  onChange={(e) => handleAgendamentoChange('dataHorario', e.target.value)}
                  required
                  className="mt-2 bg-white border-gray-300 focus:border-[#1A4D4D] focus:ring-[#1A4D4D]"
                />
              </div>

              <div>
                <Label htmlFor="agendamento-mensagem" className="text-gray-700">Mensagem (opcional)</Label>
                <Textarea
                  id="agendamento-mensagem"
                  value={agendamentoData.mensagem}
                  onChange={(e) => handleAgendamentoChange('mensagem', e.target.value)}
                  rows={4}
                  className="mt-2 bg-white border-gray-300 focus:border-[#1A4D4D] focus:ring-[#1A4D4D]"
                />
              </div>

              <button
                type="submit"
                disabled={loading.agendamento}
                className="w-full bg-[#1A4D4D] text-white px-8 py-4 text-sm uppercase tracking-wider font-medium transition-all duration-300 hover:bg-[#0F3E3E] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading.agendamento ? 'Enviando...' : 'Solicitar Agendamento'}
              </button>
            </form>
          </motion.div>

          {/* Informações de Contato e Formulário de Contato */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="bg-[#F5F1ED] p-8">
              <h3 className="text-2xl font-semibold text-[#1A4D4D] mb-6 heading-main" style={{ fontFamily: "'Cormorant', serif" }}>
                Informações de Contato
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <Mail className="h-5 w-5 text-[#1A4D4D] mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-gray-800">Email</p>
                    <a href="mailto:benneditosantos@gmail.com" className="text-gray-600 hover:text-[#1A4D4D] transition-colors">
                      benneditosantos@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Phone className="h-5 w-5 text-[#1A4D4D] mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-gray-800">Telefone</p>
                    <a href="tel:+14155045239" className="text-gray-600 hover:text-[#1A4D4D] transition-colors">
                      (415) 504-5239
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <MapPin className="h-5 w-5 text-[#1A4D4D] mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-gray-800">Localização</p>
                    <p className="text-gray-600">Bay Area, San Francisco</p>
                    <p className="text-sm text-gray-500">Atendimento Online</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Instagram className="h-5 w-5 text-[#1A4D4D] mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-gray-800">Instagram</p>
                    <a 
                      href="https://www.instagram.com/benneditosantos/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-gray-600 hover:text-[#1A4D4D] transition-colors"
                    >
                      @benneditosantos
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#F5F1ED] p-8">
              <h3 className="text-2xl font-semibold text-[#1A4D4D] mb-6 heading-main" style={{ fontFamily: "'Cormorant', serif" }}>
                Envie uma Mensagem
              </h3>
              
              <form onSubmit={handleContatoSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="contato-nome" className="text-gray-700">Nome</Label>
                  <Input
                    id="contato-nome"
                    value={contatoData.nome}
                    onChange={(e) => handleContatoChange('nome', e.target.value)}
                    required
                    className="mt-2 bg-white border-gray-300 focus:border-[#1A4D4D] focus:ring-[#1A4D4D]"
                  />
                </div>

                <div>
                  <Label htmlFor="contato-email" className="text-gray-700">Email</Label>
                  <Input
                    id="contato-email"
                    type="email"
                    value={contatoData.email}
                    onChange={(e) => handleContatoChange('email', e.target.value)}
                    required
                    className="mt-2 bg-white border-gray-300 focus:border-[#1A4D4D] focus:ring-[#1A4D4D]"
                  />
                </div>

                <div>
                  <Label htmlFor="contato-telefone" className="text-gray-700">Telefone</Label>
                  <Input
                    id="contato-telefone"
                    type="tel"
                    value={contatoData.telefone}
                    onChange={(e) => handleContatoChange('telefone', e.target.value)}
                    required
                    className="mt-2 bg-white border-gray-300 focus:border-[#1A4D4D] focus:ring-[#1A4D4D]"
                  />
                </div>

                <div>
                  <Label htmlFor="contato-mensagem" className="text-gray-700">Mensagem</Label>
                  <Textarea
                    id="contato-mensagem"
                    value={contatoData.mensagem}
                    onChange={(e) => handleContatoChange('mensagem', e.target.value)}
                    required
                    rows={4}
                    className="mt-2 bg-white border-gray-300 focus:border-[#1A4D4D] focus:ring-[#1A4D4D]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading.contato}
                  className="w-full bg-[#1A4D4D] text-white px-8 py-4 text-sm uppercase tracking-wider font-medium transition-all duration-300 hover:bg-[#0F3E3E] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading.contato ? 'Enviando...' : 'Enviar Mensagem'}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
