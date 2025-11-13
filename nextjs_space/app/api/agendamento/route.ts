
import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

export const dynamic = "force-dynamic"

const prisma = new PrismaClient()

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    
    const { nome, email, telefone, servico, dataHorario, mensagem } = data

    // Validação básica
    if (!nome || !email || !telefone || !servico || !dataHorario) {
      return NextResponse.json(
        { error: 'Todos os campos obrigatórios devem ser preenchidos' },
        { status: 400 }
      )
    }

    // Criar agendamento no banco
    const agendamento = await prisma.agendamento.create({
      data: {
        nome,
        email,
        telefone,
        servico,
        dataHorario,
        mensagem: mensagem || ''
      }
    })

    return NextResponse.json(
      { 
        success: true, 
        message: 'Agendamento criado com sucesso',
        id: agendamento.id
      },
      { status: 201 }
    )
    
  } catch (error) {
    console.error('Erro ao criar agendamento:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  } finally {
    await prisma.$disconnect()
  }
}
