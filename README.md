
# Benedito Santos - Website Profissional

Website profissional de Benedito Santos, especialista em terapias breves com foco em despertar uma maior consciência nas pessoas.

## 🌟 Sobre o Projeto

Este é um website moderno e elegante desenvolvido com Next.js, apresentando:

- **Design Sofisticado**: Inspirado em designs minimalistas e elegantes
- **Responsivo**: Otimizado para todos os dispositivos (desktop, tablet e mobile)
- **Performance**: Construído com Next.js 14 para máxima velocidade
- **SEO Otimizado**: Metadados e estrutura otimizada para motores de busca

## 🚀 Tecnologias Utilizadas

- **Framework**: Next.js 14.2.28
- **Linguagem**: TypeScript
- **Estilização**: Tailwind CSS
- **Animações**: Framer Motion
- **Componentes UI**: Radix UI
- **Banco de Dados**: PostgreSQL com Prisma ORM
- **Ícones**: Lucide React

## 📋 Funcionalidades

- ✅ Seção Sobre com informações profissionais
- ✅ Apresentação do Método Transformação
- ✅ Serviços oferecidos
- ✅ Depoimentos de clientes
- ✅ Formulário de contato funcional
- ✅ Sistema de agendamento de sessões
- ✅ Tema elegante com paleta de cores personalizada
- ✅ Animações suaves e interativas

## 🎨 Paleta de Cores

- **Verde Escuro**: #1A4D4D (Primário)
- **Bege Claro**: #F5F1ED (Fundo)
- **Coral/Dourado**: #C4A891 (Destaque)

## 📦 Estrutura do Projeto

```
benedito_santos_terapia/
├── nextjs_space/
│   ├── app/
│   │   ├── api/           # Endpoints da API
│   │   ├── layout.tsx     # Layout principal
│   │   ├── page.tsx       # Página inicial
│   │   └── globals.css    # Estilos globais
│   ├── components/        # Componentes React
│   │   ├── about-section.tsx
│   │   ├── contact-section.tsx
│   │   ├── footer.tsx
│   │   ├── header.tsx
│   │   ├── hero-section.tsx
│   │   ├── method-section.tsx
│   │   ├── services-section.tsx
│   │   ├── testimonials-section.tsx
│   │   └── ui/           # Componentes UI reutilizáveis
│   ├── lib/              # Utilitários e configurações
│   ├── prisma/           # Schema do banco de dados
│   └── public/           # Arquivos estáticos
└── README.md
```

## 🛠️ Instalação e Desenvolvimento

### Pré-requisitos

- Node.js 18+ 
- Yarn
- PostgreSQL

### Passos para Instalação

1. Clone o repositório:
```bash
git clone <seu-repositorio>
cd benedito_santos_terapia/nextjs_space
```

2. Instale as dependências:
```bash
yarn install
```

3. Configure as variáveis de ambiente:
```bash
# Crie um arquivo .env na raiz do projeto nextjs_space
DATABASE_URL="postgresql://..."
```

4. Execute as migrações do banco de dados:
```bash
yarn prisma generate
yarn prisma db push
```

5. Inicie o servidor de desenvolvimento:
```bash
yarn dev
```

6. Acesse http://localhost:3000

## 🚀 Build para Produção

```bash
yarn build
yarn start
```

## 📧 Contato

**Benedito Santos**
- Email: benneditosantos@gmail.com
- Telefone: (650) 504-8000
- Instagram: [@benneditosantos](https://www.instagram.com/benneditosantos/)

## 📝 Licença

© 2024 Benedito Santos. Todos os direitos reservados.

---

Desenvolvido com ❤️ usando Next.js
