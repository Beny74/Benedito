
'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Calendar, Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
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
    servico: '',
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
        body: JSON.stringify(agendamentoData)
      })

      if (response.ok) {
        toast({
          title: "Agendamento Enviado!",
          description: "Benedito entrará em contato em breve para confirmar sua sessão.",
          duration: 5000,
        })
        setAgendamentoData({
          nome: '', email: '', telefone: '', servico: '', dataHorario: '', mensagem: ''
        })
      } else {
        throw new Error('Erro no envio')
      }
    } catch (error) {
      toast({
        title: "Erro no envio",
        description: "Tente novamente ou entre em contato por telefone.",
        variant: "destructive",
        duration: 5000,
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
        body: JSON.stringify(contatoData)
      })

      if (response.ok) {
        // Abrir Gmail Compose
        const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=benneditosantos@gmail.com&su=${encodeURIComponent('Contato pelo Site - ' + contatoData.nome)}&body=${encodeURIComponent(`Nome: ${contatoData.nome}\nTelefone: ${contatoData.telefone}\n\nMensagem:\n${contatoData.mensagem}`)}`
        window.open(gmailUrl, '_blank')
        
        toast({
          title: "Mensagem Enviada!",
          description: "Seu Gmail foi aberto para enviar a mensagem. Dados salvos com sucesso.",
          duration: 5000,
        })
        setContatoData({ nome: '', email: '', telefone: '', mensagem: '' })
      } else {
        throw new Error('Erro no envio')
      }
    } catch (error) {
      toast({
        title: "Erro no envio",
        description: "Tente novamente ou entre em contato por telefone.",
        variant: "destructive",
        duration: 5000,
      })
    } finally {
      setLoading(prev => ({ ...prev, contato: false }))
    }
  }

  return (
    <section id="contato" className="py-20 section-bg-even">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Calendar className="h-6 w-6 text-blue-600" />
            <span className="text-blue-600 font-semibold text-lg">Inicie sua Transformação</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Agende sua <span className="text-gradient">Primeira Sessão</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            O primeiro passo para sua transformação está a um clique de distância. Vamos conversar?
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Formulário de Agendamento */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white rounded-2xl shadow-xl p-8"
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-blue-100 p-3 rounded-full">
                <Calendar className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">Agendar Sessão</h3>
                <p className="text-gray-600">Escolha o serviço e agende sua transformação</p>
              </div>
            </div>

            <form onSubmit={handleAgendamentoSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nome-agend">Nome Completo</Label>
                  <Input
                    id="nome-agend"
                    value={agendamentoData.nome}
                    onChange={(e) => handleAgendamentoChange('nome', e.target.value)}
                    required
                    className="pl-4"
                    placeholder="Seu nome completo"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email-agend">E-mail</Label>
                  <Input
                    id="email-agend"
                    type="email"
                    value={agendamentoData.email}
                    onChange={(e) => handleAgendamentoChange('email', e.target.value)}
                    required
                    className="pl-4"
                    placeholder="seu@email.com"
                  />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="telefone-agend">Telefone</Label>
                  <Input
                    id="telefone-agend"
                    value={agendamentoData.telefone}
                    onChange={(e) => handleAgendamentoChange('telefone', e.target.value)}
                    required
                    className="pl-4"
                    placeholder="(415) 000-0000"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="servico">Serviço de Interesse</Label>
                  <Select value={agendamentoData.servico} onValueChange={(value) => handleAgendamentoChange('servico', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione um serviço" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sessao-individual">Sessão Individual</SelectItem>
                      <SelectItem value="terapia-casal">Terapia de Casal</SelectItem>
                      <SelectItem value="metodo-transformacao">Método Transformação</SelectItem>
                      <SelectItem value="mentoria-premium">Mentoria Premium</SelectItem>
                      <SelectItem value="conversa-inicial">Conversa Inicial (Gratuita)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="data-horario">Data/Horário Preferido</Label>
                <Input
                  id="data-horario"
                  value={agendamentoData.dataHorario}
                  onChange={(e) => handleAgendamentoChange('dataHorario', e.target.value)}
                  required
                  className="pl-4"
                  placeholder="Ex: Segunda-feira, manhã / 15/12 às 14h"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="mensagem-agend">Mensagem (Opcional)</Label>
                <Textarea
                  id="mensagem-agend"
                  value={agendamentoData.mensagem}
                  onChange={(e) => handleAgendamentoChange('mensagem', e.target.value)}
                  className="min-h-[100px] pl-4"
                  placeholder="Conte-me brevemente o que te trouxe até aqui..."
                />
              </div>

              <Button
                type="submit"
                disabled={loading.agendamento}
                className="w-full bg-blue-600 hover:bg-blue-700 font-semibold py-3 text-lg"
              >
                {loading.agendamento ? (
                  'Enviando...'
                ) : (
                  <>
                    <Calendar className="h-5 w-5 mr-2" />
                    Agendar Minha Sessão
                  </>
                )}
              </Button>
            </form>
          </motion.div>

          {/* Formulário de Contato + Informações */}
          <div className="space-y-8">
            {/* Informações de Contato */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="bg-gradient-to-br from-blue-600 to-green-600 text-white rounded-2xl p-8"
            >
              <h3 className="text-2xl font-bold mb-6">Informações de Contato</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="bg-white/20 p-3 rounded-full">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-semibold">E-mail</div>
                    <div className="text-blue-100">benneditosantos@gmail.com</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="bg-white/20 p-3 rounded-full">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-semibold">Telefone</div>
                    <div className="text-blue-100">(415) 504-5239</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="bg-white/20 p-3 rounded-full">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-semibold">Localização</div>
                    <div className="text-blue-100">Bay Area de São Francisco</div>
                    <div className="text-blue-100 text-sm">Atendimento Online</div>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 p-6 bg-white/10 rounded-xl backdrop-blur-sm">
                <h4 className="font-bold mb-3">Horários de Atendimento</h4>
                <div className="text-blue-100 space-y-1 text-sm">
                  <div>Segunda a Sexta: 9h às 19h</div>
                  <div>Sábado: 9h às 15h</div>
                  <div>Domingo: Somente emergências</div>
                </div>
              </div>
            </motion.div>

            {/* Formulário de Contato Simples */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="bg-white rounded-2xl shadow-xl p-8"
            >
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-green-100 p-3 rounded-full">
                  <Mail className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Enviar Mensagem</h3>
                  <p className="text-gray-600">Ou envie uma mensagem direta</p>
                </div>
              </div>

              <form onSubmit={handleContatoSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="nome-cont">Nome</Label>
                    <Input
                      id="nome-cont"
                      value={contatoData.nome}
                      onChange={(e) => handleContatoChange('nome', e.target.value)}
                      required
                      className="pl-4"
                      placeholder="Seu nome"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email-cont">E-mail</Label>
                    <Input
                      id="email-cont"
                      type="email"
                      value={contatoData.email}
                      onChange={(e) => handleContatoChange('email', e.target.value)}
                      required
                      className="pl-4"
                      placeholder="seu@email.com"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="telefone-cont">Telefone (Opcional)</Label>
                  <Input
                    id="telefone-cont"
                    value={contatoData.telefone}
                    onChange={(e) => handleContatoChange('telefone', e.target.value)}
                    className="pl-4"
                    placeholder="(415) 000-0000"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="mensagem-cont">Mensagem</Label>
                  <Textarea
                    id="mensagem-cont"
                    value={contatoData.mensagem}
                    onChange={(e) => handleContatoChange('mensagem', e.target.value)}
                    required
                    className="min-h-[80px] pl-4"
                    placeholder="Como posso ajudá-lo?"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={loading.contato}
                  className="w-full bg-green-600 hover:bg-green-700 font-semibold"
                >
                  {loading.contato ? (
                    'Enviando...'
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      Enviar Mensagem
                    </>
                  )}
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
