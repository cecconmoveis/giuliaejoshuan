# Nuptia

Plataforma SaaS para criação de sites de casamento. Esta é a **Fase 1 — Fundação**: autenticação, banco, RLS, dashboard e site público.

## Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS + shadcn/ui + Lucide
- Supabase (PostgreSQL, Auth, Storage)
- Deploy na Vercel

## Pré-requisitos

- Node.js 20+
- Um projeto no [Supabase](https://supabase.com)

## Configuração

### 1. Instalar dependências

```bash
npm install
```

### 2. Variáveis de ambiente

Copie o arquivo de exemplo e preencha com as chaves do projeto Supabase:

```bash
cp .env.example .env.local
```

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

As chaves públicas ficam em **Project Settings → API**.

### 3. Banco de dados

No SQL Editor do Supabase, execute a migration:

`supabase/migrations/20240826120000_init.sql`

Ela cria:

- Tabelas: `profiles`, `weddings`, `wedding_settings`, `themes`, `guests`, `rsvp`, `photos`, `gifts`, `gift_contributions`, `messages`, `wedding_sections`
- Temas iniciais: Grace, Black Tie e Garden
- Triggers de profile e seções padrão
- Row Level Security
- Buckets de Storage: `wedding-covers`, `wedding-photos`, `avatars`, `theme-assets`

### 4. Auth no Supabase

Em **Authentication → URL Configuration**:

- Site URL: `http://localhost:3000`
- Redirect URLs: `http://localhost:3000/auth/callback`

Para desenvolvimento local, em **Authentication → Providers → Email**, você pode desativar a confirmação de e-mail para testar o fluxo imediatamente.

### 5. Rodar o projeto

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Scripts

| Comando         | Descrição              |
| --------------- | ---------------------- |
| `npm run dev`   | Ambiente de desenvolvimento |
| `npm run build` | Build de produção      |
| `npm run start` | Servir o build         |
| `npm run lint`  | ESLint                 |

## Rotas

| Rota | Acesso |
| ---- | ------ |
| `/` | Landing pública |
| `/login` `/register` `/forgot-password` | Auth |
| `/dashboard` | Área privada do casal |
| `/w/[slug]` | Site público do casamento |

O middleware protege `/dashboard`. Páginas públicas não exigem login.

## Arquitetura

```text
src/
├── app/                 # Rotas (App Router) e server actions
├── components/
│   ├── ui/              # shadcn/ui
│   ├── landing/
│   ├── dashboard/
│   ├── wedding/         # Site público
│   ├── themes/
│   ├── guests/
│   ├── rsvp/
│   ├── auth/
│   └── shared/
├── lib/                 # Supabase, auth, validações, helpers
├── services/            # Acesso a dados por domínio
├── types/
├── hooks/
└── constants/
```

Cada casamento é um espaço isolado (multi-tenant). O `owner_id` liga o site ao usuário autenticado. RLS impede acesso cruzado entre casais. A área pública lê apenas casamentos com `status = published`.

## Deploy na Vercel

1. Conecte o repositório à Vercel.
2. Configure as mesmas variáveis de ambiente.
3. Em produção, atualize Site URL e Redirect URLs no Supabase para o domínio da Vercel.

## O que esta fase não inclui

Pagamentos, PIX, editor visual, domínio personalizado, WhatsApp, e-mail transacional, analytics avançado, planos e IA. A estrutura de dados já está preparada para essas frentes.

## Próximos passos recomendados

1. Editor de tema (cores, fontes, ordem das seções e preview).
2. Cadastro de convidados, grupos e RSVP público.
3. Upload de fotos, história, mapa e mural de recados.
4. Lista de presentes com checkout.
5. Planos, domínio próprio e diferenciais.
