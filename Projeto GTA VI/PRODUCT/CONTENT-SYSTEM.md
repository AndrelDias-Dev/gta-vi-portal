# LITORÉA — Content System

**Versão:** 0.1  
**Status:** Base editorial e de dados  
**Produto:** LITORÉA  
**Escopo:** V1 + preparação para expansão

---

# 1. Objetivo

Este documento define como o conteúdo da LITORÉA deve existir, ser organizado, relacionado, verificado, protegido contra spoilers e preparado para busca, filtros, páginas internas e futuras experiências imersivas.

O portal não deve ser estruturado como uma coleção de artigos independentes.

O princípio central é:

> Conteúdo como entidades conectadas, não como páginas isoladas.

Isso significa que personagens, locais, missões, descobertas, patches, bugs, veículos, armas e outros conteúdos devem poder se relacionar entre si.

---

# 2. Princípios do sistema de conteúdo

1. Cada conteúdo importante deve possuir identidade própria.
2. Cada entidade deve possuir URL estável por `slug`.
3. Relações devem ser registradas como dados.
4. Spoilers devem existir no nível dos dados, não apenas no visual.
5. Informações importantes devem possuir fonte e evidência.
6. Conteúdo dependente de versão deve registrar a versão do jogo.
7. Conteúdo dependente de plataforma deve registrar a plataforma.
8. Rumor, relato, informação oficial e informação verificada não podem parecer equivalentes.
9. Busca e filtros devem usar dados estruturados.
10. Nenhuma informação relevante deve depender exclusivamente de uma animação ou experiência visual.

---

# 3. Macroarquitetura editorial

A base editorial da LITORÉA contempla:

```text
Universo
Gameplay
Banco de Dados
Guias
Descobertas
Atualizações
Mídia
Arquivo Editorial
```

No produto final, essas áreas não precisam aparecer todas como itens de navegação principal.

Elas servem principalmente para organizar o conhecimento.

---

# 4. Núcleo comum de todas as entidades

Toda entidade editorial deve possuir um conjunto comum de campos.

```text
id
slug
nome
tipo
resumo_sem_spoiler
conteudo
spoiler_level
status_confiabilidade
fonte_primaria
fontes_secundarias
data_primeira_verificacao
data_ultima_verificacao
versao_do_jogo
plataformas
autor_editorial
revisor
status_publicacao
evidencia
tags
relacionamentos
```

## Descrição

### `id`

Identificador interno único.

Nunca deve depender do nome exibido ao usuário.

### `slug`

Identificador utilizado na URL.

Exemplo:

```text
lucia
vice-city
misterio-do-farol
```

### `nome`

Nome principal exibido.

### `tipo`

Tipo da entidade.

Exemplos:

```text
character
location
mission
discovery
bug
patch
vehicle
weapon
guide
video
source
```

### `resumo_sem_spoiler`

Resumo seguro para usuários com proteção máxima contra spoilers.

### `conteudo`

Conteúdo editorial principal.

Pode ser dividido posteriormente em blocos estruturados.

### `spoiler_level`

Nível máximo de spoiler presente no campo ou registro.

### `status_confiabilidade`

Indica a força da informação.

### `fonte_primaria`

Principal fonte utilizada.

### `fontes_secundarias`

Fontes adicionais.

### `data_primeira_verificacao`

Primeira data em que o conteúdo foi verificado editorialmente.

### `data_ultima_verificacao`

Última revisão.

### `versao_do_jogo`

Versão a que a informação se aplica.

### `plataformas`

Plataformas relevantes.

### `autor_editorial`

Responsável pelo conteúdo.

### `revisor`

Responsável pela revisão.

### `status_publicacao`

Estado interno de publicação.

### `evidencia`

Referência para screenshots, vídeos, timestamps, reprodução ou outros elementos comprobatórios.

### `tags`

Classificação transversal.

### `relacionamentos`

Conexões com outras entidades.

---

# 5. Sistema de tipos

Tipos principais previstos:

```text
Character
Location
PointOfInterest
Mission
StoryEvent
Discovery
EasterEgg
Mystery
Bug
Glitch
Cheat
Patch
GameVersion
Platform
Vehicle
Weapon
Activity
Mechanic
Collectible
Achievement
Guide
Article
Video
Source
MediaAsset
```

Nem todos precisam existir no V1.

---

# 6. Personagem — Character

## Campos específicos

```text
aliases
relacoes
afiliacoes
ator
primeira_aparicao
status_narrativo
```

Além do núcleo comum.

## Estrutura editorial possível

```text
Apresentação
Biografia
Relações
Afiliações
Timeline
Missões
Locais
Eventos
Descobertas
Fontes
```

## Relações possíveis

```text
Character → related_to → Character
Character → member_of → Faction
Character → appears_in → Mission
Character → located_at → Location
Character → involved_in → StoryEvent
```

---

# 7. Local — Location

O local deve funcionar como entidade, não apenas como texto dentro de uma missão.

## Campos sugeridos

```text
categoria
regiao_pai
coordenada_editorial
descricao_geografica
pontos_de_interesse
personagens_relacionados
missoes_relacionadas
atividades
descobertas
```

`coordenada_editorial` deve ser utilizada apenas quando houver base confiável.

Não criar falsa precisão cartográfica.

## Relações

```text
Location → part_of → Region
Mission → occurs_at → Location
Character → located_at → Location
Discovery → found_at → Location
Vehicle → found_at → Location
```

---

# 8. Point of Interest — POI

Ponto específico dentro de uma região.

Exemplos conceituais:

```text
prédio
praia
loja
ponte
estrada
ponto turístico
local de descoberta
```

## Campos

```text
location_parent
tipo_poi
descricao
acesso
relacoes
```

---

# 9. Missão — Mission

## Campos específicos

```text
capitulo
giver
personagens
localizacao
pre_requisitos
recompensa
missable
consequencias
walkthrough
```

O walkthrough deve ser tratado separadamente da ficha principal quando necessário.

## Relações

```text
Mission → involves → Character
Mission → occurs_at → Location
Mission → unlocks → Weapon
Mission → unlocks → Vehicle
Mission → rewards → Item
Mission → requires → Mission
Mission → leads_to → Mission
```

---

# 10. Evento narrativo — StoryEvent

Serve para acontecimentos importantes que não precisam ser tratados como missão.

## Campos sugeridos

```text
titulo
ordem_narrativa
personagens
locais
missoes_relacionadas
consequencias
```

Spoiler deve ser tratado com cuidado especial.

---

# 11. Descoberta — Discovery

Tipo genérico para conteúdos de exploração e investigação.

Subtipos:

```text
EasterEgg
Mystery
Bug
Glitch
Cheat
Curiosity
CommunityObservation
```

## Campos gerais

```text
subtipo
status_descoberta
local
versao
plataformas
evidencias
fontes
ultima_verificacao
```

---

# 12. Easter Egg

## Campos sugeridos

```text
titulo
descricao
local
como_encontrar
requisitos
evidencias
status_verificacao
versao
plataformas
```

## Status possíveis

```text
relato
reproduzido
corroborado
confirmado
refutado
obsoleto
```

---

# 13. Mistério / Case File

Mistérios podem receber tratamento editorial especial.

## Campos

```text
titulo
resumo
status
local
hipoteses
evidencias
contra_evidencias
videos
fontes
timeline
entidades_relacionadas
conclusao_atual
ultima_verificacao
```

## Status

```text
em_investigacao
confirmado
refutado
inconclusivo
```

---

# 14. Bug

## Campos específicos

```text
sintoma
passos_reproducao
severidade
plataforma
versao_afetada
workaround
patch_corretivo
evidencia
```

## Regra histórica

Um bug não deve simplesmente ser sobrescrito quando for corrigido.

O histórico precisa preservar:

```text
versão em que existia
versão em que foi reproduzido
versão em que foi corrigido
plataformas afetadas
```

Isso permite consultar o estado do jogo em diferentes momentos.

---

# 15. Glitch

Pode compartilhar parte da estrutura de Bug.

Campos adicionais podem incluir:

```text
efeito
utilidade
impacto_gameplay
reproducao
persistencia
```

Bug e glitch não precisam ser tratados como sinônimos.

---

# 16. Cheat

## Campos sugeridos

```text
nome
efeito
ativacao
plataformas
versao
status_verificacao
efeitos_colaterais
evidencia
```

## Status possíveis

```text
descoberto
parcial
verificado_em_video
reproduzido
nao_reproduzido
obsoleto
```

---

# 17. Patch

## Campos

```text
versao
data
plataformas
mudancas
correcoes
bugs_corrigidos
bugs_introduzidos
entidades_afetadas
fontes
```

## Relações

```text
Patch → fixes → Bug
Patch → introduces → Bug
Patch → affects → Platform
Patch → changes → Mechanic
Patch → changes → Vehicle
Patch → changes → Weapon
```

---

# 18. Game Version

Versões devem ser entidades próprias quando o volume de dados justificar.

## Campos

```text
numero
data
plataformas
patch_relacionado
estado
```

Isso evita espalhar strings de versão sem controle.

---

# 19. Plataforma

## Campos

```text
nome
familia
status
versao_jogo
caracteristicas_relevantes
```

Exemplos de relações:

```text
Bug → affects → Platform
Patch → available_on → Platform
GameVersion → available_on → Platform
```

---

# 20. Veículo

## Campos específicos

```text
fabricante
classe
variantes
performance
aquisicao
localizacao
preco
personalizacao
versao
```

## Relações

```text
Vehicle → found_at → Location
Vehicle → used_in → Mission
Vehicle → owned_by → Character
Vehicle → changed_by → Patch
```

---

# 21. Arma

## Campos específicos

```text
categoria
stats
municao
mods
desbloqueio
armazenamento
```

## Relações

```text
Weapon → unlocked_by → Mission
Weapon → found_at → Location
Weapon → used_by → Character
Weapon → changed_by → Patch
```

---

# 22. Atividade

## Campos sugeridos

```text
tipo
local
requisitos
recompensas
personagens
versao
```

---

# 23. Mecânica

Representa sistemas do gameplay.

Exemplos:

```text
combate
wanted
economia
transporte
inventario
interacao
```

## Campos

```text
descricao
regras
mudancas_por_versao
plataformas
entidades_relacionadas
```

---

# 24. Colecionável

## Campos sugeridos

```text
nome
tipo
local
regiao
requisitos
recompensa
valor_reportado
fonte_valor
data_verificacao
versao
valor_validado
divergencia
```

Quando fontes discordarem, a divergência deve ser armazenada em vez de apagada.

---

# 25. Achievement / Troféu

## Campos sugeridos

```text
nome
descricao
plataforma
requisitos
missao_relacionada
colecionavel_relacionado
spoiler_level
```

---

# 26. Guia

Guias são conteúdos editoriais orientados à solução.

## Campos

```text
titulo
objetivo
passos
pre_requisitos
entidades_relacionadas
versao
plataformas
spoiler_level
```

Um guia deve apontar para entidades existentes sempre que possível, evitando duplicar dados.

---

# 27. Atualização / Artigo

Conteúdo editorial temporal.

## Campos

```text
titulo
resumo
conteudo
data_publicacao
data_atualizacao
categoria
entidades_relacionadas
fontes
```

Categorias possíveis:

```text
noticia
analise
atualizacao
patch_note
descoberta
editorial
```

---

# 28. Vídeo

## Campos específicos

```text
canal
youtube_id
url
data_publicacao
duracao
timecodes
embeddable
idioma
spoiler_level
direitos
```

## Regra

Preferir player oficial incorporado quando permitido.

Não tratar download ou reupload como comportamento padrão.

Um vídeo pode funcionar como evidência de:

```text
Bug
Glitch
EasterEgg
Mystery
Cheat
Mission
```

---

# 29. Fonte

Fontes devem ser entidades auditáveis.

## Campos específicos

```text
dominio
owner
tier
api
rss
robots
termos
ultima_auditoria
```

## Tier

A implementação final pode definir níveis como:

```text
primaria
secundaria_forte
secundaria
comunidade
nao_verificada
```

A nomenclatura final deve ser formalizada na governança editorial.

---

# 30. Evidência

Evidência não deve ser apenas um campo de texto solto.

Tipos possíveis:

```text
source_reference
video
timestamp
screenshot
reproduction
patch_note
official_statement
comparison
```

## Campos sugeridos

```text
id
tipo
descricao
source_id
media_id
timestamp
data
versao
plataforma
autor_verificacao
```

---

# 31. Sistema de confiabilidade

A LITORÉA precisa separar claramente o grau de certeza.

Estados principais:

```text
oficial
verificado
relato
rumor
```

Para descobertas de comunidade, pode existir progressão mais granular:

```text
relato
reproduzido
corroborado
confirmado
refutado
```

A interface não deve apresentar estados diferentes com aparência equivalente.

---

# 32. Spoiler System

Spoiler é um atributo estrutural.

Níveis:

```text
0 — Nenhum spoiler
1 — Contexto leve
2 — Progressão
3 — Narrativa crítica
```

## Nível 0

Informações oficiais e mecânicas gerais.

## Nível 1

Contexto leve, personagens e locais já apresentados publicamente.

## Nível 2

Progressão, nomes e recompensas de missões, desbloqueios.

## Nível 3

Finais, mortes, identidades e grandes reviravoltas.

## Regra

A preferência global do usuário deve afetar:

```text
conteúdo
busca
snippets
recomendações
cards
relações
Open Graph
JSON-LD
breadcrumbs
metadados sociais
```

Não basta aplicar blur no HTML.

---

# 33. Tags

Tags são transversais.

Exemplos:

```text
vice-city
leonida-keys
grassrivers
port-gellhorn
ambrosia
mount-kalaga

lucia
jason

missao-principal
side-mission

easter-egg
bug
patch

ps5
ps5-pro
xbox-series-x
xbox-series-s

spoiler-leve
spoiler-medio
spoiler-pesado

oficial
verificado
relato
rumor
```

Tags não substituem relações estruturadas.

---

# 34. Relacionamentos

O sistema deve tratar relações como dados.

Estrutura conceitual:

```text
source_entity
relation_type
target_entity
metadata
```

Exemplos:

```text
Character → resides_at → Location
Character → related_to → Character
Mission → involves → Character
Mission → occurs_at → Location
Mission → unlocks → Weapon
Patch → fixes → Bug
Bug → affects → Platform
Discovery → found_at → Location
```

Essas relações alimentam:

- páginas relacionadas;
- busca;
- filtros;
- timelines;
- mapas;
- grafos;
- recomendações;
- experiências imersivas.

---

# 35. Busca

A busca deve combinar:

```text
full-text search
+
filtros estruturados
+
relações
```

Exemplos de consultas que a arquitetura deve suportar futuramente:

```text
veículos de Port Gellhorn encontrados após determinado patch

missões opcionais de Lucia sem spoiler

bugs de autosave em determinada plataforma

easter eggs confirmados em Vice City

armas desbloqueáveis sem completar a história
```

Filtros possíveis:

```text
tipo
região
personagem
plataforma
versão
spoiler
status
confiabilidade
```

---

# 36. Proveniência

Informações importantes devem permitir responder:

```text
Quem afirmou?
Onde?
Quando?
Em qual versão?
Em qual plataforma?
Com qual nível de confiança?
Qual evidência sustenta?
```

Esse conjunto pode ser apresentado visualmente como um cartão de proveniência.

---

# 37. Status de publicação

Estados internos sugeridos:

```text
draft
review
approved
published
archived
rejected
rejeitado_origem_ilicita
```

## `rejeitado_origem_ilicita`

Conteúdo oriundo de material não autorizado ou vazamentos rejeitados deve ser marcado para evitar reentrada posterior por outra fonte secundária.

---

# 38. Fluxo editorial

Fluxo recomendado:

```text
Fonte identificada
↓
Coleta autorizada / monitoramento
↓
Triagem
↓
Classificação
↓
Deduplicação
↓
Draft
↓
Verificação
↓
Revisão humana
↓
Aprovação
↓
Publicação
↓
Reverificação futura
```

Automação pode auxiliar classificação e organização.

Publicação automática sem revisão humana não deve ser o padrão.

---

# 39. Conteúdo dependente de versão

Informações que mudam ao longo do tempo devem preservar histórico.

Não fazer:

```text
valor antigo → sobrescrever → valor novo
```

Fazer:

```text
Version A
valor X

Version B
valor Y
```

Isso é especialmente importante para:

```text
bugs
patches
veículos
armas
economia
mecânicas
cheats
colecionáveis
```

---

# 40. Contagens e números divergentes

Quando diferentes fontes apresentarem contagens diferentes de:

```text
missões
veículos
colecionáveis
atividades
```

não escolher um número arbitrariamente.

Registrar:

```text
contagem
definição usada
fonte
data
versão
```

---

# 41. Mídia e direitos

Cada ativo de mídia deve possuir registro editorial próprio quando necessário.

Campos recomendados:

```text
asset_id
autor_titular
url_original
data_captura
tipo
copyright_status
licenca_explicita
uso_permitido_conhecido
necessidade_autorizacao
credito_recomendado
arquivo_local_autorizado
```

Crédito não deve ser tratado como substituto de licença.

---

# 42. V1 — tipos prioritários

No primeiro lançamento, priorizar:

```text
Character
Location
Mission
StoryEvent
Discovery
EasterEgg
Mystery
Article
Patch básico
GameVersion
Platform
Video
Source
Evidence
```

Bugs podem existir no V1 se houver material confiável suficiente.

---

# 43. Pós-V1

Adicionar com maior profundidade:

```text
Vehicle
Weapon
Activity
Mechanic
Bug database completo
Glitch
Cheat
Collectible
Achievement
Guide
Patch histórico completo
```

---

# 44. Futuro

O mesmo modelo deve permitir posteriormente:

```text
mapa relacional
relationship graph
Patch Time Machine
Evidence Lens
progress tracker
favoritos
listas
alertas
community submissions
Discovery Relay
Premium
```

Sem precisar reconstruir todo o banco editorial.

---

# 45. Relação com o Sitemap

O Sitemap define:

> onde o conteúdo aparece.

O Content System define:

> o que o conteúdo é.

Exemplo:

```text
/personagens/lucia
```

é uma rota definida pelo Sitemap.

`Character` é a entidade definida pelo Content System.

Essa separação é importante para a arquitetura.

---

# 46. Relação com o código

Este documento não é ainda o schema final do banco de dados.

Ele é a especificação de domínio.

Na etapa de arquitetura técnica, estes conceitos serão convertidos em:

```text
TypeScript types
database tables
relations
validation schemas
CMS models
API contracts
search indexes
```

A estrutura técnica deve implementar o domínio, e não o contrário.

---

# 47. Regra final

A LITORÉA deve ser capaz de responder:

> O que é isso?

> Com o que isso se relaciona?

> De onde veio essa informação?

> Em qual versão isso é verdadeiro?

> Isso contém spoiler?

> Qual é o grau de confiança?

> O que o usuário pode explorar a partir daqui?

Se o sistema de conteúdo responder bem a essas perguntas, a experiência imersiva poderá crescer sem perder organização, confiabilidade ou usabilidade.
