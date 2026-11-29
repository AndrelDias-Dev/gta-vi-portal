# LITORÉA — Architecture

**Versão:** 0.1  
**Status:** Base técnica para implementação  
**Produto:** LITORÉA  
**Escopo:** V1 + preparação para expansão

---

# 1. Objetivo

Este documento traduz as decisões de produto, conteúdo, motion e experiência da LITORÉA para uma arquitetura técnica implementável.

Ele deve orientar:

- criação do projeto;
- estrutura de pastas;
- divisão entre Server e Client Components;
- organização de componentes;
- modelagem inicial de dados;
- animações;
- busca;
- spoiler system;
- proveniência;
- performance;
- acessibilidade;
- SEO;
- testes;
- integração futura com CMS e banco de dados.

Princípio principal:

> A experiência imersiva nunca deve contaminar ou impedir o funcionamento do núcleo editorial.

---

# 2. Princípios arquiteturais

A arquitetura deve seguir quatro camadas.

```text
Editorial Core
↓
Cinematic Enhancement
↓
Immersive Modules

Experience Governance
↕ atua sobre todas as camadas
```

## 2.1 Editorial Core

Camada obrigatória e sempre funcional.

Responsabilidades:

```text
conteúdo
dados
rotas
busca
SEO
proveniência
spoilers
acessibilidade
links
relações
metadados
renderização semântica
```

Se motion, WebGL ou qualquer módulo criativo falhar, o Editorial Core continua utilizável.

---

## 2.2 Cinematic Enhancement

Camada responsável por atmosfera e movimento.

Inclui:

```text
transições
parallax
reveals
scroll storytelling
vídeo
microinterações
movimento de câmera 2.5D
iluminação simulada
```

Deve ser progressiva.

Nunca deve ser requisito para acessar informação.

---

## 2.3 Immersive Modules

Módulos especializados e carregados apenas quando justificarem seu custo.

Exemplos futuros:

```text
Leonida Constellation
mapa interativo
relationship graph
Patch Time Machine
visualizações temporais
3D
WebGL
```

Não fazem parte do carregamento inicial do V1.

---

## 2.4 Experience Governance

Camada de decisão que determina quando um enhancement deve:

```text
carregar
ser simplificado
ser adiado
ser desativado
usar fallback
```

Fatores:

```text
device
viewport
prefers-reduced-motion
tipo de input
capacidade gráfica
conexão
performance
relevância editorial
estado de visibilidade
```

---

# 3. Stack principal

## V1

```text
Next.js
TypeScript
React
Tailwind CSS
CSS nativo
GSAP
ScrollTrigger
```

## APIs nativas prioritárias

Usar quando forem suficientes:

```text
Intersection Observer
Web Animations API
View Transitions API
CSS Scroll-driven Animations
matchMedia
prefers-reduced-motion
```

## Regra

Não instalar uma biblioteca apenas porque ela existe.

Cada dependência precisa resolver um problema real do produto.

---

# 4. Tecnologias não obrigatórias no V1

Não fazem parte da base inicial:

```text
Three.js
React Three Fiber
Drei
Lenis
Motion
Rive
MapLibre
WebGPU
Howler
```

Podem entrar posteriormente em módulos específicos.

## Critério

Adicionar apenas quando:

```text
valor editorial > custo técnico
```

---

# 5. Estrutura inicial do projeto

```text
litorea/
│
├── public/
│   ├── images/
│   ├── videos/
│   ├── icons/
│   └── fonts/
│
├── src/
│   │
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   │
│   │   ├── personagens/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   │
│   │   ├── locais/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   │
│   │   ├── historias/
│   │   │   └── page.tsx
│   │   │
│   │   ├── missoes/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   │
│   │   ├── descobertas/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   │
│   │   ├── atualizacoes/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   │
│   │   ├── status/
│   │   │   └── page.tsx
│   │   │
│   │   ├── buscar/
│   │   │   └── page.tsx
│   │   │
│   │   ├── sobre/
│   │   ├── privacidade/
│   │   ├── termos/
│   │   ├── direitos-autorais/
│   │   └── contato/
│   │
│   ├── components/
│   │   ├── layout/
│   │   ├── navigation/
│   │   ├── ui/
│   │   ├── editorial/
│   │   ├── motion/
│   │   ├── media/
│   │   └── home/
│   │
│   ├── features/
│   │   ├── spoiler/
│   │   ├── search/
│   │   ├── provenance/
│   │   └── relations/
│   │
│   ├── data/
│   │   ├── characters/
│   │   ├── locations/
│   │   ├── missions/
│   │   ├── discoveries/
│   │   └── updates/
│   │
│   ├── lib/
│   │   ├── content/
│   │   ├── search/
│   │   ├── seo/
│   │   ├── motion/
│   │   └── utils/
│   │
│   ├── types/
│   ├── hooks/
│   └── config/
│
├── tests/
├── docs/
├── package.json
└── tsconfig.json
```

Essa estrutura é inicial e pode evoluir.

---

# 6. App Router

Usar App Router.

Princípios:

```text
Server Component por padrão
Client Component somente quando necessário
```

Client Components devem ser usados para:

```text
motion
estado local
eventos de interação
busca interativa
spoiler preference
modais
componentes dependentes do browser
```

Conteúdo editorial não deve virar Client Component sem necessidade.

---

# 7. Server Components

Usar para:

```text
páginas editoriais
conteúdo
listas iniciais
metadados
SEO
relações
dados estáticos
renderização de artigos
```

Benefícios:

```text
menos JavaScript no cliente
melhor performance
melhor SEO
menos hidratação
```

---

# 8. Client Components

Manter pequenos e isolados.

Exemplo:

```text
Page Server Component
│
├── conteúdo estático
├── dados
├── SEO
│
└── InteractiveSection.client.tsx
```

Evitar transformar uma página inteira em:

```tsx
"use client"
```

apenas porque uma parte possui animação.

---

# 9. Arquitetura da Home

A Home deve ser dividida por seção.

```text
HomePage
│
├── Header
├── HeroSection
├── NowInLeonidaSection
├── ExploreUniverseSection
├── CaseFileSection
├── FeaturedCharactersSection
├── TerritoriesSection
├── MissionsStoriesSection
└── Footer
```

Cada seção deve possuir sua própria responsabilidade.

---

# 10. Motion por módulo

Não criar um único arquivo gigante controlando toda a Home.

Preferir:

```text
HeroSection
└── useHeroMotion()

ExploreUniverseSection
└── useExploreMotion()

CaseFileSection
└── useCaseFileMotion()
```

ou timelines encapsuladas dentro da própria seção.

## Regra

Cada seção:

```text
cria timeline
registra triggers
remove triggers ao desmontar
```

---

# 11. GSAP

GSAP e ScrollTrigger são ferramentas especializadas.

Usar em:

```text
pin
scrub
sequências complexas
2.5D
timeline controlada por scroll
SVG route drawing
transições cinematográficas
```

Não usar em:

```text
hover simples
fade simples
botão
mudança de cor simples
microinteração trivial
```

Para esses casos, CSS é preferível.

---

# 12. Home — mapa técnico

```text
Hero
CSS + GSAP opcional

Agora em Leonida
CSS + Intersection Observer

Explore o Universo
GSAP + ScrollTrigger

Case File
GSAP + ScrollTrigger

Personagens em Foco
GSAP + ScrollTrigger

Territórios
SVG + GSAP + ScrollTrigger

Missões e Histórias
CSS + GSAP leve

Footer
CSS
```

---

# 13. Dados no V1

O V1 não precisa começar com um CMS completo.

Pode iniciar com conteúdo estruturado localmente.

Exemplo:

```text
src/data/
```

ou arquivos:

```text
JSON
TypeScript objects
MDX
```

A escolha final deve ser simples o suficiente para implementação inicial, mas respeitar o modelo do `CONTENT-SYSTEM.md`.

---

# 14. Tipos TypeScript

O domínio deve ser tipado.

Base conceitual:

```ts
type SpoilerLevel = 0 | 1 | 2 | 3

type ReliabilityStatus =
  | "official"
  | "verified"
  | "report"
  | "rumor"

interface BaseEntity {
  id: string
  slug: string
  name: string
  type: EntityType
  spoilerLevel: SpoilerLevel
  reliabilityStatus: ReliabilityStatus
  tags: string[]
}
```

Tipos especializados devem estender o núcleo comum.

Exemplo:

```text
Character
Location
Mission
Discovery
Patch
```

Não duplicar campos comuns manualmente em todos.

---

# 15. Relações

Relações devem ser armazenadas como dados.

Modelo conceitual:

```ts
interface EntityRelation {
  sourceId: string
  type: RelationType
  targetId: string
}
```

Exemplos:

```text
Lucia
→ appears_in
→ Mission X

Mission X
→ occurs_at
→ Vice City

Patch X
→ fixes
→ Bug Y
```

Isso permite gerar conteúdo relacionado automaticamente.

---

# 16. Resolver de entidades

Criar uma camada responsável por:

```text
buscar entidade por id
buscar entidade por slug
resolver relações
obter entidades relacionadas
```

Exemplo conceitual:

```text
getEntityBySlug()
getRelatedEntities()
getCharactersByMission()
getLocationsByCharacter()
```

A UI não deve precisar entender como os dados são armazenados.

---

# 17. Spoiler System

Spoiler deve existir como feature isolada.

```text
features/spoiler/
```

Responsabilidades:

```text
preferência global
comparação de nível
ocultação de conteúdo
safe summaries
busca filtrada
recomendações
metadados
```

Função conceitual:

```text
canReveal(userLevel, contentLevel)
```

## Persistência

No V1:

```text
localStorage
```

Não exige conta.

---

# 18. Spoiler e Server Rendering

A preferência local do usuário só existe no browser.

Portanto:

- conteúdo público indexável deve possuir versão segura;
- conteúdo crítico não deve vazar por título ou metadata;
- páginas precisam de `resumo_sem_spoiler`;
- metadata sensível deve ser criada de forma conservadora.

Não depender apenas de blur visual.

---

# 19. Busca

V1:

```text
busca textual local
+
filtros simples
```

Pode ser construída inicialmente com os próprios dados estruturados.

Campos indexáveis:

```text
name
aliases
summary
tags
type
relations
location
status
```

## Futuro

Quando o volume justificar:

```text
Postgres full-text
serviço de busca dedicado
índice externo
```

Não adicionar infraestrutura de busca complexa antes da necessidade.

---

# 20. Proveniência

Criar componente editorial reutilizável:

```text
ProvenanceCard
```

Dados:

```text
source
date
gameVersion
platform
reliability
evidence
lastVerified
```

Pode ser usado em:

```text
descobertas
bugs
patches
missões
personagens
artigos
```

---

# 21. Evidence

Evidências devem ser separadas do conteúdo visual.

Exemplos:

```text
video
timestamp
source
screenshot autorizado
reprodução
nota oficial
```

Componentes podem exibir evidência, mas os dados devem existir independentemente da apresentação.

---

# 22. Media

## Imagens

Usar:

```text
next/image
```

quando aplicável.

Regras:

```text
dimensões explícitas
srcset automático
lazy loading fora da dobra
prioridade apenas para LCP
formatos modernos
```

## Hero

O principal asset above-the-fold deve ser cuidadosamente otimizado.

Não marcar várias imagens como priority.

---

# 23. Vídeo

Vídeo não essencial deve ficar fora do caminho do LCP.

Trailer:

```text
thumbnail
↓
ação do usuário
↓
carrega embed
```

Evitar carregar player completo do YouTube antes da intenção do usuário.

---

# 24. Fonts

Fontes iniciais devem ser limitadas.

Preferir:

```text
next/font
subset necessário
pesos realmente usados
```

Evitar muitas famílias e pesos simultaneamente.

---

# 25. Performance Budgets

Metas oficiais de referência:

```text
LCP ≤ 2.5s
INP ≤ 200ms
CLS ≤ 0.1
```

Meta interna recomendada:

```text
LCP ≤ 2.0s
INP ≤ 150ms
CLS ≤ 0.05
```

Budget inicial de prototipagem:

```text
JS inicial próprio da rota ≤ 170 KB gzip
CSS crítico ≤ 50 KB
mídia above-the-fold mobile ≤ 350 KB
fontes iniciais ≤ 120 KB
3D inicial = 0 MB
```

Esses budgets devem ser tratados como metas de engenharia, não valores absolutos eternos.

---

# 26. Performance de módulos futuros 3D

Quando existirem:

```text
chunk separado
lazy load
carregamento por intenção
```

Referência inicial:

```text
texturas desktop ≤ 6 MB
texturas mobile intermediário ≤ 3 MB

GPU memory experimental:
mobile < 150 MB
desktop < 300 MB
```

Render loop deve parar:

```text
offscreen
aba em background
componente desmontado
```

---

# 27. Carregamento por intenção

Módulos caros podem começar a carregar quando houver sinal real de uso.

Possíveis triggers:

```text
proximidade da viewport
focus
pointerenter
click
ação explícita
```

Não pré-carregar megabytes apenas por precaução.

---

# 28. Code Splitting

Aplicar por:

```text
rota
feature
módulo imersivo
biblioteca pesada
```

Objetivo:

> impedir que código de motion ou 3D contamine rotas editoriais simples.

---

# 29. Lazy Loading

Usar para:

```text
vídeos
embeds
módulos interativos
mapas
componentes pesados
imagens abaixo da dobra
```

Não usar de forma que prejudique o LCP.

---

# 30. content-visibility

Pode ser avaliado em páginas editoriais longas:

```css
content-visibility: auto;
```

Especialmente para seções offscreen extensas.

Validar cuidadosamente acessibilidade e comportamento real.

---

# 31. Mobile First

Mobile não deve ser apenas desktop reduzido.

Pode existir experiência diferente.

Exemplo:

```text
Desktop:
pin + parallax + composição espacial

Mobile:
scroll normal + reveals + menos camadas
```

Mesma direção criativa.

Menor complexidade técnica.

---

# 32. Responsive Motion

Criar breakpoints de comportamento, não apenas layout.

Exemplo:

```text
desktop
tablet
mobile
reduced-motion
```

GSAP pode usar:

```text
gsap.matchMedia()
```

para criar timelines diferentes.

---

# 33. Reduced Motion

Obrigatório.

Detectar:

```text
prefers-reduced-motion: reduce
```

Quando ativo:

```text
sem câmera contínua
sem pin longo
sem parallax
sem flicker
sem movimentos 2.5D
sem scrub pesado
```

Substituir por:

```text
estado estático
fade curto
corte
```

Toda informação continua disponível.

---

# 34. Accessibility

Meta:

```text
WCAG 2.2 AA
```

Obrigatório:

```text
teclado
focus visível
sem hover-only
contraste
sem canvas como única fonte de informação
alternativas para mapas/grafos
reduced motion
áudio opt-in
transcript quando áudio transmitir informação
```

---

# 35. Semântica

Usar elementos HTML corretos:

```text
header
nav
main
section
article
aside
footer
button
a
```

Não reconstruir elementos nativos com `div` sem necessidade.

---

# 36. SEO

Cada entidade importante deve possuir:

```text
URL estável
title
description
canonical
Open Graph
structured data quando apropriado
```

Spoiler deve ser considerado também em metadata.

---

# 37. URLs

Manter simples e previsíveis.

```text
/personagens/lucia
/locais/vice-city
/missoes/[slug]
/descobertas/[slug]
/atualizacoes/[slug]
```

Evitar URLs dependentes de parâmetros desnecessários.

---

# 38. Metadata

Gerar metadata próxima do dado.

No App Router:

```text
generateMetadata()
```

quando aplicável.

Não duplicar títulos e descrições manualmente entre conteúdo e metadata.

---

# 39. Conteúdo relacionado

Cada página individual deve possuir algum tipo de continuidade.

Exemplo:

```text
Character
↓
Mission
↓
Location
↓
Discovery
```

A arquitetura deve oferecer helpers para isso.

---

# 40. Estado do jogo

`/status` deve ser uma rota leve.

Não precisa de experiência cinematográfica pesada.

Prioridade:

```text
clareza
versão atual
patch
plataformas
problemas conhecidos
```

---

# 41. Modal de Novidades

V1:

```text
modal leve
formulário de email
```

A integração real com serviço de email pode entrar quando necessário.

O modal não deve adicionar dependência grande ao bundle.

---

# 42. CMS — estratégia

O V1 pode começar sem CMS completo.

Fases:

```text
Fase 1
dados locais estruturados

Fase 2
CMS / banco

Fase 3
workflow editorial
automação
```

O código deve evitar acoplamento direto a um fornecedor desde o início.

---

# 43. Data Repository Pattern

Criar uma camada simples entre UI e origem dos dados.

Exemplo:

```text
UI
↓
content repository
↓
local data agora
CMS/database depois
```

Assim podemos trocar:

```text
JSON → CMS
```

sem reescrever páginas inteiras.

---

# 44. Backend futuro

Candidatos podem ser avaliados posteriormente.

Necessidades futuras:

```text
database
auth
CMS
favoritos
listas
Premium
progress tracking
community submissions
```

Nenhum backend complexo é obrigatório para a primeira Home.

---

# 45. Automação editorial futura

Arquitetura esperada:

```text
fonte autorizada
↓
monitoramento
↓
automação
↓
classificação
↓
deduplicação
↓
draft
↓
revisão humana
↓
publicação
```

Não publicar automaticamente conteúdo gerado ou coletado sem revisão.

---

# 46. Asset Rights Registry

No futuro CMS, ativos devem possuir registro de direitos.

Campos como:

```text
owner
source
license
permission status
credit
local use allowed
```

Não misturar arquivos visuais sem origem conhecida.

---

# 47. Testes

## Unitários

Para:

```text
spoiler rules
relation resolvers
search
data helpers
```

## End-to-end

Playwright para:

```text
rotas
navigation
modal
search
spoiler states
mobile
reduced motion
```

## Acessibilidade

```text
axe-core
teclado manual
screen reader manual
```

---

# 48. Performance Testing

Ferramentas recomendadas:

```text
Lighthouse CI
web-vitals
Chrome DevTools
Performance panel
Memory panel
CPU throttling
network throttling
```

Testar também em:

```text
Safari
iOS real
Android intermediário
```

---

# 49. Critério de simplificação

Uma experiência deve ser simplificada ou desativada quando:

```text
prejudicar INP
interferir no LCP
ficar abaixo de 30 fps sustentados no mobile-alvo
consumir memória excessiva
não possuir alternativa acessível
causar instabilidade de layout
```

---

# 50. Error Boundaries

Módulos criativos não podem derrubar a página.

Áreas complexas devem permitir fallback.

Exemplo:

```text
InteractiveMap
falha
↓
LocationList
```

---

# 51. Progressive Enhancement

Estado base:

```text
HTML + CSS + conteúdo
```

Depois:

```text
JavaScript
↓
motion
↓
experiência imersiva
```

O site não deve inverter essa lógica.

---

# 52. Imersão sem WebGL

O V1 deve provar que a LITORÉA consegue ser imersiva usando:

```text
fotografia
composição
tipografia
scroll
motion
SVG
profundidade 2.5D
luz
somente quando apropriado
```

WebGL não é sinônimo de imersão.

---

# 53. Git

Fluxo recomendado:

```text
main
develop opcional
feature/*
fix/*
```

Para projeto individual, pode simplificar:

```text
main
feature/*
```

Evitar complexidade de branching sem necessidade.

---

# 54. Commits

Usar commits pequenos e claros.

Exemplos:

```text
feat: build hero section
feat: add spoiler preference
fix: reduce hero layout shift
perf: lazy load trailer embed
a11y: improve keyboard navigation
```

---

# 55. Deploy

Plataforma alvo inicial:

```text
Vercel
```

Ambientes:

```text
local
preview
production
```

Preview deployments podem ser usados para validar:

```text
desktop
mobile
motion
performance
conteúdo
```

antes do merge final.

---

# 56. Variáveis de ambiente

Qualquer integração externa futura deve usar:

```text
.env.local
```

Nunca versionar:

```text
API keys
tokens
secrets
```

---

# 57. Configuração do projeto

Base recomendada:

```text
Next.js
TypeScript
ESLint
Tailwind CSS
App Router
src/ directory
```

Não adicionar dependências futuras no setup inicial.

---

# 58. Ordem de implementação

## Fase 1 — Fundação

```text
criar Next.js
configurar fontes
tokens
layout global
header
footer
tipos básicos
dados mockados
```

## Fase 2 — Home estática

```text
Hero
Agora em Leonida
Explore o Universo
Case File
Personagens
Territórios
Missões
```

Sem motion complexo inicialmente.

## Fase 3 — Responsive

```text
desktop
tablet
mobile
```

## Fase 4 — Motion

Na ordem:

```text
Hero
Explore
Case File
Personagens
Territórios
Missões
```

## Fase 5 — Sistemas editoriais

```text
spoiler
proveniência
relações
busca
```

## Fase 6 — Páginas internas

```text
/personagens
/personagens/[slug]
/locais
/locais/[slug]
/descobertas
/descobertas/[slug]
/missoes
```

## Fase 7 — QA

```text
performance
a11y
SEO
cross-browser
motion
mobile
```

---

# 59. O que NÃO fazer no início

Não começar instalando:

```text
Three.js
R3F
MapLibre
Lenis
Motion
Rive
Supabase
n8n
```

simultaneamente.

Não criar:

```text
CMS completo
auth
Premium
community
tracker
mapa 3D
```

antes da Home e do Editorial Core estarem sólidos.

---

# 60. Definição de pronto — Home V1

A Home está tecnicamente pronta quando:

```text
layout aprovado reproduzido
desktop funcional
mobile funcional
links corretos
motion implementado
reduced motion funcional
sem overflow inesperado
sem layout shift relevante
SEO básico
teclado funcional
imagens otimizadas
trailer sob demanda
performance dentro dos budgets
```

---

# 61. Definição de pronto — rota editorial

Uma rota editorial está pronta quando:

```text
URL estável
conteúdo semântico
dados tipados
spoiler respeitado
fontes disponíveis
relações funcionando
metadata correta
responsive
teclado
reduced motion
performance aceitável
```

---

# 62. Arquitetura futura

A arquitetura deve permitir posteriormente adicionar:

```text
CMS
database
auth
Premium
favoritos
tracker
listas
alerts
MapLibre
relationship graphs
Patch Time Machine
Leonida Constellation
Discovery Relay
WebGL seletivo
```

sem precisar destruir o Editorial Core.

---

# 63. Regra final

A ordem de prioridade técnica da LITORÉA é:

```text
conteúdo
↓
usabilidade
↓
acessibilidade
↓
performance
↓
motion
↓
imersão avançada
```

Isso não reduz a ambição criativa.

É justamente o que permite que a experiência seja ambiciosa sem se tornar frágil.

A LITORÉA deve continuar funcionando quando os efeitos forem removidos.

Quando os efeitos estiverem presentes, eles devem transformar uma boa experiência editorial em uma experiência memorável.
