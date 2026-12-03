# Valora Contabilidade Digital

Site institucional da **Valora Contabilidade Digital**, escritório de contabilidade
com atendimento próximo e linguagem clara para MEI, Simples Nacional e Lucro Presumido.

> Projeto em desenvolvimento, construído passo a passo como estudo de React.

## Tecnologias

- [React](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com) (v3)
- [React Router](https://reactrouter.com)
- [Lucide](https://lucide.dev) (ícones)

## Como rodar no seu computador

Pré-requisitos: [Node.js](https://nodejs.org) (versão LTS) e [pnpm](https://pnpm.io).

```bash
# 1. Clonar o repositório
git clone https://github.com/LeRonchi/Valora.git

# 2. Entrar na pasta
cd Valora

# 3. Instalar as dependências
pnpm install

# 4. Iniciar o servidor de desenvolvimento
pnpm dev
```

Abra o endereço mostrado no terminal (normalmente `http://localhost:5173`).

## Scripts

| Comando        | O que faz                                  |
| -------------- | ------------------------------------------ |
| `pnpm dev`     | Inicia o servidor de desenvolvimento       |
| `pnpm build`   | Verifica os tipos e gera a pasta `dist`    |
| `pnpm preview` | Mostra a versão gerada pelo `build`        |
| `pnpm lint`    | Procura erros de código com o oxlint       |

## Estrutura do projeto

```
src/
├── components/
│   ├── common/
│   │   ├── brand-logo.tsx
│   │   ├── button.tsx            # Botão ou link com aparência de botão
│   │   ├── button-styles.ts      # Classes compartilhadas pelos botões
│   │   ├── founder-card.tsx
│   │   ├── section-heading.tsx
│   │   ├── service-card.tsx
│   │   └── whatsapp-button.tsx   # Abre o WhatsApp com mensagem pronta
│   ├── layout/
│   │   ├── site-header.tsx       # Cabeçalho com menu do celular
│   │   ├── site-footer.tsx
│   │   └── site-layout.tsx       # Cabeçalho + <Outlet /> + rodapé
│   └── sections/
│       └── final-cta.tsx         # Chamada final (Home e Sobre)
├── hooks/
│   └── use-page-meta.ts          # Título e descrição de cada página
├── lib/
│   ├── site-config.ts            # Todo o conteúdo editável
│   ├── utils.ts                  # Função cn (junta classes do Tailwind)
│   └── whatsapp.ts               # Monta o link do WhatsApp
├── pages/
│   ├── home/
│   ├── servicos/
│   ├── sobre/
│   ├── contato/                  # Formulário de orçamento (envia pelo WhatsApp)
│   ├── politica-de-privacidade/  # Texto em policy-sections.ts
│   └── not-found/
├── router.tsx                    # Mapa de rotas
├── App.tsx
├── index.css                     # Cores da marca e classe .section-shell
└── main.tsx
```

## Como editar o conteúdo

Textos, contatos, menu, serviços, perguntas frequentes e fundadoras ficam em
**`src/lib/site-config.ts`**. Ao alterar um valor nesse arquivo, o site inteiro se
atualiza. Por exemplo, um novo item em `navigation` aparece no cabeçalho e no rodapé,
e um novo serviço aparece na Home, na página Serviços e no formulário de contato.

O texto da política de privacidade fica em
**`src/pages/politica-de-privacidade/policy-sections.ts`**.

## Identidade visual

| Cor                 | Uso                  |
| ------------------- | -------------------- |
| Dourado `#C9A646`   | Destaques e botões   |
| Preto `#0A0A0A`     | Fundos escuros       |
| Off-white `#F5F2EB` | Fundo claro          |

As cores são variáveis em `src/index.css` e ficam registradas em `tailwind.config.ts`.
Fontes: **Manrope** (títulos) e **Inter** (textos).

## Antes de publicar

Estes itens ainda são provisórios e precisam ser trocados pelos dados reais:

- [ ] Número de WhatsApp (`whatsappNumber` em `site-config.ts`)
- [ ] E-mail de contato
- [ ] Registro profissional (CRC)
- [ ] Nomes, formação e experiência das fundadoras
- [ ] Razão social e CNPJ na política de privacidade
- [ ] Revisão profissional do texto da política de privacidade
- [ ] Favicon da Valora (hoje é o padrão do Vite)

## Andamento

- [x] Ambiente, Tailwind e cores da marca
- [x] Conteúdo centralizado em `site-config.ts`
- [x] Peças reutilizáveis e layout (cabeçalho, rodapé)
- [x] Rotas e navegação (React Router)
- [x] Página inicial, Serviços e Sobre
- [x] Botão de WhatsApp e formulário de contato
- [x] Política de privacidade (texto-base)
- [x] Título e descrição por página
- [ ] Dados reais da Valora
- [ ] Imagem de prévia, `canonical` e domínio definitivo
- [ ] Publicação