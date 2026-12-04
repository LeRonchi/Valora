Valora Contabilidade Digital

Site institucional da Valora Contabilidade Digital, escritório de contabilidade com atendimento próximo e linguagem clara para MEI, Simples Nacional e Lucro Presumido.

Projeto em desenvolvimento, construído passo a passo como estudo de React.

Tecnologias
React + TypeScript
Vite
Tailwind CSS (v3)
React Router
Lucide (ícones)
Páginas
Rota	Conteúdo
/	Início: apresentação, serviços em destaque e chamada final
/servicos	Serviços detalhados, com botão de conversa por serviço
/sobre	Quem somos e as fundadoras
/contato	Formulário de orçamento que abre o WhatsApp
/politica-de-privacidade	Política de Privacidade (LGPD)
*	Página 404

O botão flutuante de WhatsApp aparece em todas as páginas.

Como rodar no seu computador

Pré-requisitos: Node.js (versão LTS) e pnpm.

bash
# 1. Clonar o repositório
git clone https://github.com/LeRonchi/Valora.git

# 2. Entrar na pasta
cd Valora

# 3. Instalar as dependências
pnpm install

# 4. Iniciar o servidor de desenvolvimento
pnpm dev

Abra o endereço mostrado no terminal (normalmente http://localhost:5173).

Scripts
Comando	O que faz
pnpm dev	Inicia o servidor de desenvolvimento
pnpm build	Verifica os tipos e gera a pasta dist
pnpm preview	Mostra a versão gerada pelo build
pnpm lint	Procura erros de código com o oxlint
Estrutura do projeto
public/
├── favicon.svg                   # Monograma VC
├── icons.svg
├── og-image.png                  # Imagem de prévia do link (WhatsApp, redes)
├── logo/                         # Logotipos em SVG (cabeçalho, horizontais, monograma)
├── robots.txt                    # Libera os buscadores e aponta o sitemap
└── sitemap.xml                   # Lista das páginas do site

src/
├── components/
│   ├── common/
│   │   ├── brand-logo.tsx       # Logotipo (imagem SVG)
│   │   ├── button.tsx            # Botão ou link com aparência de botão
│   │   ├── button-styles.ts      # Classes compartilhadas pelos botões
│   │   ├── founder-card.tsx
│   │   ├── section-heading.tsx
│   │   ├── service-card.tsx
│   │   ├── structured-data.tsx   # Dados estruturados (JSON-LD) da home, lidos do site-config
│   │   └── whatsapp-button.tsx   # Abre o WhatsApp com mensagem pronta
│   ├── layout/
│   │   ├── floating-whatsapp-button.tsx  # Botão fixo no canto da tela
│   │   ├── site-header.tsx       # Cabeçalho com menu do celular
│   │   ├── site-footer.tsx
│   │   └── site-layout.tsx       # Cabeçalho + <Outlet /> + rodapé + botão flutuante
│   └── sections/
│       └── final-cta.tsx         # Chamada final (Home e Sobre)
├── hooks/
│   └── use-page-meta.ts          # Título, descrição, canonical e og:url de cada página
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
└── main.tsx                      # Entrada do app e aviso de número provisório
Como editar o conteúdo

Textos, contatos, menu, serviços, perguntas frequentes e fundadoras ficam em src/lib/site-config.ts. Ao alterar um valor nesse arquivo, o site inteiro se atualiza. Por exemplo, um novo item em navigation aparece no cabeçalho e no rodapé, e um novo serviço aparece na Home, na página Serviços e no formulário de contato.

O texto da política de privacidade fica em src/pages/politica-de-privacidade/policy-sections.ts.

Como o formulário funciona

O formulário de /contato não envia dados para nenhum servidor. Ele valida os campos no navegador, monta a mensagem e abre o WhatsApp do próprio visitante com o texto pronto. Se a pessoa escolhe "Ainda não sei", a mensagem usa a saudação padrão, sem assunto. Por isso a política de privacidade informa que nada é armazenado.

Identidade visual
Cor	Uso
Dourado #C9A646	Destaques e botões
Preto #0A0A0A	Fundos escuros
Off-white #F5F2EB	Fundo claro

As cores são variáveis em src/index.css e ficam registradas em tailwind.config.ts. Fontes: Manrope (títulos) e Inter (textos).

Antes de publicar

Estes itens ainda são provisórios e precisam ser trocados pelos dados reais:

[ ] Número de WhatsApp (whatsappNumber em site-config.ts)
[ ] E-mail de contato
[ ] Registro profissional (CRC)
[ ] Nomes, formação e experiência das fundadoras
[ ] Razão social e CNPJ na política de privacidade
[ ] Revisão profissional do texto da política de privacidade
[ ] Domínio real em public/sitemap.xml e public/robots.txt (hoje valoracontabilidade.exemplo.com)
[ ] Domínio real nas tags og:url e og:image do index.html (hoje o endereço de teste da Vercel)

Enquanto o número de WhatsApp for o provisório (começa com 5500000), o site mostra um aviso no console do navegador (F12 → aba Console). O aviso some sozinho quando o número real é colocado. Não divulgue o link antes de trocar os dados.

Publicação

O site é uma SPA e usa BrowserRouter. Por isso a hospedagem precisa redirecionar qualquer endereço para o index.html; sem isso, abrir /servicos direto ou apertar F5 devolve um erro 404. O pnpm dev e o pnpm preview já fazem isso sozinhos, então o problema só aparece no servidor real.

Vercel: crie vercel.json na raiz:
json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
Netlify ou Cloudflare Pages: crie public/_redirects com:
/*    /index.html   200

Configuração de build na hospedagem:

Campo	Valor
Comando de build	pnpm build
Pasta de saída	dist

Depois de publicar, abra /servicos e /contato, aperte F5 e confirme que carregam normalmente. Um endereço inexistente (ex.: /abc) deve mostrar a página 404 do site.

Andamento
[x] Ambiente, Tailwind e cores da marca
[x] Conteúdo centralizado em site-config.ts
[x] Peças reutilizáveis e layout (cabeçalho, rodapé)
[x] Rotas e navegação (React Router)
[x] Página inicial, Serviços e Sobre
[x] Botão de WhatsApp e formulário de contato
[x] Política de privacidade (texto-base)
[x] Título e descrição por página
[x] Aviso no console enquanto o WhatsApp for provisório
[x] Botão flutuante de WhatsApp em todas as páginas
[x] robots.txt e sitemap.xml
[x] canonical e og:url por página
[x] Logotipo da Valora (cabeçalho, rodapé e favicon)
[x] Imagem de prévia do link e tags og:image
[x] Dados estruturados (JSON-LD) na home
[x] Regra de redirecionamento e versão de teste publicada na Vercel
[ ] Dados reais da Valora
[ ] Domínio definitivo
[ ] Revisão final no celular
[ ] Divulgação