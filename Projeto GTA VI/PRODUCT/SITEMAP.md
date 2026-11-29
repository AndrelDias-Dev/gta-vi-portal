# LITORÉA — Sitemap e Arquitetura de Informação

**Versão:** 0.1  
**Status:** Proposta para aprovação  
**Produto:** LITORÉA  
**Escopo:** V1 + arquitetura preparada para expansão

---

# 1. Princípio da arquitetura

A LITORÉA não deve funcionar como uma coleção de artigos independentes.

O portal será estruturado em torno de **entidades conectadas**:

Personagem ↔ Missão ↔ Local ↔ Veículo ↔ Arma ↔ Descoberta ↔ Patch ↔ Bug ↔ Plataforma

Isso permite que o usuário entre procurando uma informação específica e continue explorando naturalmente o universo.

Existem dois modos principais de navegação:

**Consulta**  
Busca, filtros, índices e URLs diretas.

**Exploração**  
Relações, histórias, territórios, descobertas, timelines e experiências imersivas.

---

# 2. Navegação global — V1

A navegação principal deve permanecer relativamente curta.

```text
LITORÉA

Início
Personagens
Locais
Histórias
Descobertas
Busca
Novidades
```

Nem toda área do banco editorial precisa aparecer diretamente no header.

Gameplay, veículos, armas, guias, patches e outras áreas podem ser acessadas através de hubs, busca, relações e páginas contextuais.

---

# 3. Sitemap geral

```text
LITORÉA
│
├── INÍCIO
│   └── /
│
├── PERSONAGENS
│   ├── /personagens
│   └── /personagens/[slug]
│
├── LOCAIS
│   ├── /locais
│   └── /locais/[slug]
│
├── HISTÓRIAS
│   ├── /historias
│   ├── /missoes
│   └── /missoes/[slug]
│
├── DESCOBERTAS
│   ├── /descobertas
│   ├── /descobertas/easter-eggs
│   ├── /descobertas/misterios
│   ├── /descobertas/bugs
│   ├── /descobertas/glitches
│   ├── /descobertas/cheats
│   └── /descobertas/[slug]
│
├── GAMEPLAY
│   ├── /gameplay
│   ├── /veiculos
│   ├── /veiculos/[slug]
│   ├── /armas
│   ├── /armas/[slug]
│   ├── /atividades
│   └── /mecanicas
│
├── GUIAS
│   ├── /guias
│   ├── /guias/[slug]
│   ├── /colecionaveis
│   └── /trofeus
│
├── ATUALIZAÇÕES
│   ├── /atualizacoes
│   ├── /atualizacoes/[slug]
│   ├── /patches
│   └── /patches/[versao]
│
├── ESTADO DO JOGO
│   └── /status
│
├── MÍDIA
│   ├── /midia
│   ├── /trailers
│   └── /videos
│
├── BUSCA
│   └── /buscar
│
├── ARQUIVO
│   └── /arquivo
│
└── INSTITUCIONAL
    ├── /sobre
    ├── /privacidade
    ├── /termos
    ├── /direitos-autorais
    └── /contato
```

---

# 4. Home

**Rota:** `/`  
**Status:** V1

A Home funciona como entrada cinematográfica para o universo, e não como catálogo completo.

Estrutura aprovada:

```text
Hero
↓
Agora em Leonida
↓
Explore o Universo
↓
Case File
↓
Personagens em Foco
↓
Territórios de Leonida
↓
Missões e Histórias
↓
Footer
```

Destinos principais:

- Agora em Leonida → `/atualizacoes`
- Explore o Universo → múltiplos hubs
- Case File → `/descobertas/[slug]`
- Personagens em Foco → `/personagens`
- Territórios de Leonida → `/locais`
- Missões e Histórias → `/historias` ou `/missoes`

---

# 5. Personagens

## Hub

**Rota:** `/personagens`  
**Status:** V1

Conteúdo previsto:

- personagens em destaque;
- protagonistas;
- personagens secundários;
- busca;
- filtros;
- relações;
- localização associada;
- aparições;
- nível de spoiler.

## Personagem individual

**Rota:** `/personagens/[slug]`

Estrutura possível:

- Apresentação
- Biografia
- Relações
- Timeline
- Locais relacionados
- Missões relacionadas
- Eventos importantes
- Descobertas relacionadas
- Fontes / proveniência

---

# 6. Locais

**Hub:** `/locais` — V1  
**Individual:** `/locais/[slug]`

Pode organizar regiões, cidades, bairros, estradas, praias, pântanos e pontos de interesse.

Estrutura individual:

- Apresentação do local
- Região
- Descrição
- Pontos importantes
- Personagens relacionados
- Missões relacionadas
- Atividades
- Descobertas
- Mídia
- Fontes

---

# 7. Histórias e Missões

**Histórias:** `/historias` — V1  
**Missões:** `/missoes` — V1 simplificado  
**Missão individual:** `/missoes/[slug]`

Categorias:

- Principais
- Secundárias
- Eventos

Missão individual:

- Resumo sem spoiler
- Tipo
- Personagens envolvidos
- Local
- Pré-requisitos
- Objetivos
- Recompensas
- Consequências
- Itens desbloqueados
- Missões relacionadas
- Fontes

---

# 8. Descobertas

**Rota:** `/descobertas`  
**Status:** V1

Reúne:

- Easter Eggs
- Mistérios
- Case Files
- Bugs
- Glitches
- Cheats
- Curiosidades

Rotas:

- `/descobertas/easter-eggs`
- `/descobertas/misterios`
- `/descobertas/bugs`
- `/descobertas/glitches`
- `/descobertas/cheats`
- `/descobertas/[slug]`

Case File pode conter:

- Caso
- Resumo
- Status
- Local
- Evidências
- Contra-evidências
- Vídeos
- Fontes
- Timeline
- Entidades relacionadas
- Conclusão atual
- Última verificação

Status: Em investigação, Confirmado, Refutado, Inconclusivo.

Bugs/glitches podem registrar sintoma, reprodução, plataforma, versão, severidade, workaround, evidência, patch corretivo e status.

---

# 9. Gameplay

**Rota:** `/gameplay`  
**Status:** Pós-V1

Áreas:

- Veículos
- Armas
- Atividades
- Mecânicas
- Combate
- Transporte
- Economia
- Wanted / Heat

---

# 10. Veículos

**Hub:** `/veiculos`  
**Individual:** `/veiculos/[slug]`  
**Status:** Pós-V1

Campos futuros: classe, fabricante, região, aquisição, preço, versão, variantes, performance, personalização e missões relacionadas.

---

# 11. Armas

**Hub:** `/armas`  
**Individual:** `/armas/[slug]`  
**Status:** Pós-V1

Campos: categoria, estatísticas, munição, mods, desbloqueio, armazenamento, missões e versão.

---

# 12. Guias

**Rota:** `/guias`  
**Status:** Pós-V1

Inclui guias de localização, desbloqueio, conclusão, missões, atividades, colecionáveis, troféus e 100%.

---

# 13. Colecionáveis

**Rota:** `/colecionaveis`  
**Status:** Pós-V1

Pode relacionar local, região, requisito, missão, recompensa e progresso. Tracker persistente fica para depois.

---

# 14. Troféus / Conquistas

**Rota:** `/trofeus`  
**Status:** Pós-V1

Filtros, requisitos, spoiler, progresso e relações com missões/colecionáveis.

---

# 15. Atualizações

**Hub:** `/atualizacoes` — V1  
**Publicação:** `/atualizacoes/[slug]`

Destino natural da seção **Agora em Leonida**. Reúne notícias, atualizações, mudanças, patches e novidades relevantes.

---

# 16. Patches e versões

**Timeline:** `/patches`  
**Patch:** `/patches/[versao]`  
**Status:** Pós-V1

Relaciona mudanças, correções, bugs corrigidos/introduzidos, plataformas e entidades afetadas.

Pode evoluir para o **Patch Time Machine**.

---

# 17. Estado do Jogo

**Rota:** `/status`  
**Status:** V1 simplificado

Pode mostrar:

- Versão atual
- Patch atual
- Plataformas
- Última atualização
- Problemas conhecidos
- Links para patches

---

# 18. Mídia

**Rota:** `/midia`  
**Status:** Pós-V1

Áreas possíveis: trailers, vídeos, gameplays e material editorial.

Preferir players oficiais incorporados quando aplicável.

---

# 19. Busca Global

**Rota:** `/buscar`  
**Status:** V1 — essencial

Pesquisa transversal por entidades e, futuramente, filtros por tipo, região, personagem, plataforma, versão, status, spoiler e confiabilidade.

---

# 20. Spoiler Horizon

**Status:** V1 básico  
**Tipo:** sistema transversal

Níveis:

- 0 — Sem spoiler
- 1 — Contexto leve
- 2 — Progressão
- 3 — Narrativa crítica

Deve influenciar conteúdo, imagens, busca, recomendações, relações, previews e metadados quando necessário.

---

# 21. Proveniência e Evidence Lens

**Status:** V1 básico  
**Tipo:** sistema transversal

Registros importantes podem apresentar origem, fonte, data, versão, plataforma, última verificação, confiabilidade e evidência.

Estados editoriais:

- Oficial
- Verificado
- Relato
- Rumor / Teoria
- Indisponível

---

# 22. Arquivo Editorial

**Rota:** `/arquivo`  
**Status:** Futuro

Notícias antigas, período pré-lançamento, trailers, mudanças históricas e conteúdo arquivado.

---

# 23. Institucional

Rotas:

- `/sobre`
- `/privacidade`
- `/termos`
- `/direitos-autorais`
- `/contato`

O footer será o principal acesso.

---

# 24. Sistemas futuros

- Leonida Constellation
- Mapa avançado
- Patch Time Machine
- Evidence Lens avançado
- Discovery Relay
- Leonida Memory Trails
- Route of Consequence
- Tracker de progresso
- Favoritos
- Listas
- Alertas
- Conta
- Perfil
- Premium
- Comunidade / UGC
- Sincronização de progresso
- Personalização

---

# 25. Escopo recomendado para V1

```text
/
├── /personagens
│   └── /personagens/[slug]
├── /locais
│   └── /locais/[slug]
├── /historias
├── /missoes
│   └── /missoes/[slug]
├── /descobertas
│   └── /descobertas/[slug]
├── /atualizacoes
│   └── /atualizacoes/[slug]
├── /status
├── /buscar
├── /sobre
├── /privacidade
├── /termos
├── /direitos-autorais
└── /contato
```

Sistemas V1:

- Spoiler Horizon básico
- Proveniência básica
- Busca
- Relações entre entidades
- SEO
- Acessibilidade
- Responsividade
- Reduced Motion

---

# 26. Pós-V1

- `/gameplay`
- `/veiculos`
- `/veiculos/[slug]`
- `/armas`
- `/armas/[slug]`
- `/guias`
- `/guias/[slug]`
- `/colecionaveis`
- `/trofeus`
- `/patches`
- `/patches/[versao]`
- `/midia`

---

# 27. Futuro / expansão premium

- Contas
- Favoritos
- Tracker
- Listas
- Alertas
- Progresso sincronizado
- Premium
- Comunidade
- UGC
- Mapa avançado
- Leonida Constellation
- Patch Time Machine
- Discovery Relay
- Ferramentas avançadas de investigação

---

# 28. Regra de conexão entre páginas

Nenhuma página importante deve terminar isolada.

Exemplo:

```text
LUCIA
↓
Missão relacionada
↓
Local da missão
↓
Easter egg encontrado naquele local
↓
Case File relacionado
```

Outro:

```text
BUG
↓
Versão afetada
↓
Patch
↓
Correção
↓
Plataforma afetada
```

---

# 29. Princípio final

A arquitetura da LITORÉA deve permitir duas experiências igualmente válidas:

**“Eu sei exatamente o que estou procurando.”**

e

**“Quero entrar nesse universo e descobrir alguma coisa.”**

A busca atende à primeira.

A experiência imersiva e as relações entre conteúdos atendem à segunda.

A LITORÉA deve fazer as duas coexistirem.
