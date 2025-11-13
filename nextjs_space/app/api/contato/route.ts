
import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

export const dynamic = "force-dynamic"

const prisma = new PrismaClient()

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    
    const { nome, email, telefone, mensagem } = data

    // Validação básica
    if (!nome || !email || !mensagem) {
      return NextResponse.json(
        { error: 'Nome, email e mensagem são obrigatórios' },
        { status: 400 }
      )
    }

    // Criar contato no banco
    const contato = await prisma.contato.create({
      data: {
        nome,
        email,
        telefone: telefone || '',
        mensagem
      }
    })

    return NextResponse.json(
      { 
        success: true, 
        message: 'Contato salvo com sucesso',
        id: contato.id
      },
      { status: 201 }
    )
    
  } catch (error) {
    console.error('Erro ao criar contato:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  } finally {
    await prisma.$disconnect()
  }
}
