# LITORÉA — Motion Storyboard

**Versão:** 0.1  
**Status:** Base de implementação  
**Escopo:** Home V1  
**Produto:** LITORÉA

---

# 1. Objetivo

Este documento define como a Home da LITORÉA deve se comportar em movimento.

A proposta não é adicionar animação por decoração, mas usar motion para:

- criar sensação de presença;
- reforçar profundidade;
- orientar a navegação;
- conectar uma seção à seguinte;
- destacar informação importante;
- manter a interface viva sem cansar o usuário.

Princípio central:

> Movimento de chegada, não movimento permanente.

A interface deve ser silenciosa. O universo deve ser expressivo.

---

# 2. Regras gerais de motion

## 2.1 Princípios

1. Uma coisa importante por vez.
2. Nem toda seção precisa ser pinned.
3. Movimento deve servir à narrativa, orientação ou profundidade.
4. Evitar animações simultâneas demais.
5. Evitar loops constantes sem função.
6. Evitar efeitos genéricos de “site criativo”.
7. Mobile deve usar uma versão simplificada da experiência.
8. `prefers-reduced-motion` deve ser respeitado.
9. Nenhuma informação essencial pode depender de animação.
10. O scroll deve funcionar como transição entre cenas.

---

# 3. Tecnologias sugeridas

## Base

- CSS Transitions
- CSS Animations
- Intersection Observer
- Web Animations API quando suficiente

## Motion complexo

- GSAP
- ScrollTrigger

## Não usar por padrão

- Three.js
- React Three Fiber
- Lenis
- Motion
- shaders
- WebGL global

Essas tecnologias só devem entrar se houver ganho real de experiência.

---

# 4. Ritmo global

A Home deve alternar momentos de impacto e momentos de respiro.

```text
Hero
↓ impacto cinematográfico

Agora em Leonida
↓ leitura editorial

Explore o Universo
↓ exploração visual

Case File
↓ tensão / investigação

Personagens em Foco
↓ presença humana

Territórios de Leonida
↓ exploração espacial

Missões e Histórias
↓ movimento / progressão

Footer
↓ desaceleração
```

A sensação não deve ser de “efeito atrás de efeito”.

---

# 5. Navegação global

## Header

### Início
Destino: `/`

### Personagens
Destino: `/personagens`

### Locais
Destino: `/locais`

### Descobertas
Destino: `/descobertas`

### Histórias
Destino: `/historias`

### Busca
Ação: abrir busca global ou navegar para `/buscar`

### Novidades
Ação: abrir modal de inscrição / novidades

O header começa transparente sobre a Hero.

Ao sair da Hero:

- fundo ganha opacidade;
- blur discreto;
- contraste aumenta;
- transição curta;
- sem mudança brusca de altura.

---

# 6. HERO

## Objetivo

Criar a primeira sensação de entrada no universo da LITORÉA.

A Hero não deve parecer carregada nem funcionar como uma intro que bloqueia o usuário.

## Estado inicial

- câmera levemente afastada;
- imagem com pequena redução de escala;
- headline com opacidade reduzida;
- interface parcialmente escondida;
- luz e atmosfera ligeiramente mais baixas.

## Entrada

Duração sugerida:

`1.8s – 3.2s`

Sequência:

1. imagem ganha presença;
2. câmera avança discretamente;
3. personagens entram em foco;
4. headline aparece;
5. subtítulo aparece;
6. CTAs aparecem;
7. elementos secundários entram por último.

Não usar stagger exagerado.

## Movimento ambiental

Permitido:

- movimento muito sutil de palmeiras;
- cabelo / roupas;
- reflexos;
- luz distante;
- nuvens;
- profundidade entre planos.

Evitar:

- personagem respirando de forma perceptível;
- zoom contínuo;
- câmera flutuando eternamente;
- partículas constantes.

## Estado de repouso

Depois da entrada, a cena estabiliza.

Movimento restante deve ser quase imperceptível.

## Scroll

Ao iniciar o scroll:

- Hero perde presença lentamente;
- foreground pode mover um pouco mais rápido;
- background move mais devagar;
- headline pode subir poucos pixels;
- próxima seção começa a assumir a tela.

## Pin

Não usar pin longo.

No máximo, pequeno atraso visual antes da liberação.

## Desktop

Experiência completa.

## Mobile

- sem zoom complexo;
- menos camadas;
- evitar parallax pesado;
- texto prioritário;
- imagem centralizada para preservar personagens.

## Reduced Motion

- Hero já aparece em estado final;
- apenas fade curto opcional;
- nenhum movimento de câmera.

## Destinos

**Explorar agora**  
Destino sugerido: scroll para `#explore-universo`

**Assistir ao trailer**  
Abrir modal com embed oficial ou rota dedicada.

---

# 7. AGORA EM LEONIDA

## Objetivo

Reduzir intensidade depois da Hero e transformar o usuário de espectador em leitor.

## Estrutura

- uma matéria principal;
- duas matérias secundárias;
- layout editorial;
- sem carrossel automático.

## Entrada

Ao atingir aproximadamente 20–30% da viewport:

1. título aparece;
2. matéria principal entra;
3. matérias secundárias entram em sequência curta.

## Motion

- deslocamento vertical pequeno;
- fade;
- imagem com scale mínimo;
- sem grandes rotações;
- sem pin.

## Hover

Desktop:

- imagem aumenta muito pouco;
- título pode mudar contraste;
- card não deve “pular”.

## Scroll de saída

Nenhuma animação especial.

A seção simplesmente entrega o fluxo para a seguinte.

## Mobile

Empilhamento vertical.

Matéria principal primeiro.

## Reduced Motion

Somente estado final.

## Destinos

CTA geral:

`/atualizacoes`

Cada matéria:

`/atualizacoes/[slug]`

---

# 8. EXPLORE O UNIVERSO

## Objetivo

Transformar a Home em exploração.

É a primeira seção onde o usuário percebe claramente que o portal possui profundidade.

## Categorias

- Personagens
- Locais
- Missões
- Descobertas
- Veículos

## Entrada

A composição pode começar parcialmente desmontada.

Ao entrar:

1. título aparece;
2. bloco principal entra;
3. blocos secundários ocupam suas posições;
4. profundidade entre planos é revelada;
5. composição estabiliza.

## Pin

Sim, mas curto.

Sugestão inicial:

`80vh – 140vh` de progressão adicional.

O pin deve existir apenas enquanto a composição é montada.

## Scroll Progress

### 0–25%
Título e ambiente.

### 25–60%
Cards/blocos entram na composição.

### 60–85%
Profundidade e relações visuais aparecem.

### 85–100%
Composição estabiliza e libera scroll.

## Parallax

Pode existir em 2–3 camadas.

Não usar parallax individual em todos os elementos.

## Mobile

Sem pin ou pin muito curto.

Cards entram naturalmente em sequência.

## Reduced Motion

Grid completo já visível.

## Destinos

Personagens → `/personagens`

Locais → `/locais`

Missões → `/missoes`

Descobertas → `/descobertas`

Veículos → `/veiculos`

Caso `/veiculos` ainda não exista no lançamento, o card deve ser removido ou apontar para uma experiência válida. Não usar link morto.

---

# 9. CASE FILE — O MISTÉRIO DO FAROL

## Objetivo

Criar mudança de ritmo.

A seção deve parecer investigativa, tátil e física.

## Elementos principais

- mesa;
- luminária;
- fotografia;
- mapa;
- anotações;
- selo “EM INVESTIGAÇÃO”;
- CTA.

## Entrada

Sequência obrigatória da luminária:

1. luminária acende;
2. primeira piscada rápida;
3. pausa curta irregular;
4. segunda piscada rápida;
5. estabiliza;
6. permanece acesa.

Não repetir.

Não criar loop.

## Ambiente

A iluminação da mesa acompanha as duas piscadas.

Depois estabiliza.

## Restante da sequência

Após a luz:

1. fotografia ganha profundidade;
2. mapa revela parte do conteúdo;
3. elementos pequenos entram;
4. selo surge com impacto curto;
5. CTA aparece por último.

## Pin

Pode usar pin curto.

A experiência não deve parecer uma tela travada.

## Motion de objetos

Muito leve.

Exemplo:

- foto: 4–10 px;
- mapa: 3–6 px;
- papel: rotação mínima;
- luz: apenas intensidade.

## Áudio

Não usar automaticamente.

## Mobile

- reduzir quantidade de camadas;
- não animar todos os papéis;
- preservar efeito da luminária;
- evitar pin longo.

## Reduced Motion

- luminária já acesa;
- sem flicker;
- elementos em estado final.

## CTA

**Abrir investigação**

Destino:

`/descobertas/[slug]`

---

# 10. PERSONAGENS EM FOCO

## Objetivo

Criar presença humana e conexão emocional.

## Estrutura

Sequência visual:

```text
Lucia
↓
transição
↓
Jason
↓
CTA
```

## Pin

Sim.

Esta é uma das seções que justifica pin.

## Entrada

1. ambiente aparece;
2. Lucia entra como foco principal;
3. conteúdo textual acompanha;
4. scroll começa transição.

## Progressão

### 0–35%
Lucia em foco.

### 35–65%
Transição entre os dois personagens.

### 65–90%
Jason assume o foco.

### 90–100%
CTA e saída.

## Transição

Pode combinar:

- máscara;
- parallax;
- leve alteração de enquadramento;
- transição de cor/luz;
- sobreposição controlada.

Evitar simples fade entre duas fotos.

## 2.5D

Permitido.

Camadas possíveis:

- personagem;
- foreground;
- cenário;
- tipografia.

## Desktop

Experiência completa.

## Mobile

- sem excesso de profundidade;
- transição vertical;
- pin reduzido;
- texto sempre legível.

## Reduced Motion

Lucia e Jason aparecem em blocos estáticos separados.

## CTA

Destino:

`/personagens`

Cada personagem:

`/personagens/[slug]`

---

# 11. TERRITÓRIOS DE LEONIDA

## Objetivo

Introduzir exploração espacial sem depender de mapa avançado.

## Entrada

1. fundo e mapa entram;
2. mapa começa mais escuro;
3. rota principal aparece;
4. câmera aproxima uma região;
5. callout aparece;
6. transição para próxima região.

## Pin

Sim.

Curto ou médio.

## Sequência sugerida

```text
Pântanos
↓
Portos & Estradas
↓
Vice City
↓
Costa & Keys
```

A ordem final pode mudar conforme conteúdo real.

## Route Drawing

Preferir:

- SVG stroke;
- mask;
- clip-path;
- transform.

Evitar Canvas/WebGL no V1.

## Callouts

Mostrar um por vez.

Não deixar quatro labels competindo simultaneamente.

## Saída

No final:

- câmera recua;
- mapa completo reaparece;
- CTA entra;
- seção libera scroll.

## Desktop

Pode usar zoom e movimento lateral.

## Mobile

- foco por região;
- sem zoom de câmera complexo;
- callouts maiores;
- pin reduzido.

## Reduced Motion

Mapa completo estático com regiões identificadas.

## CTA

Destino:

`/locais`

---

# 12. MISSÕES E HISTÓRIAS

## Objetivo

Encerrar as grandes seções com sensação de movimento, progressão e narrativa.

## Elementos

- cenário costeiro;
- estrada;
- veículo;
- painéis:
  - Missões Principais
  - Missões Secundárias
  - Eventos da História

## Entrada

1. cenário aparece;
2. veículo entra em movimento relativo;
3. primeiro painel aparece;
4. segundo painel;
5. terceiro painel;
6. CTA.

## Movimento do veículo

Não precisa realmente atravessar toda a tela.

Pode ser parallax combinado com movimento do cenário.

## Painéis

Devem parecer desbloqueados/revelados em sequência.

Sem animação de card genérica.

## Pin

Preferencialmente não.

O movimento pode acontecer durante scroll normal.

## Reflexos

Pode haver mudança sutil em:

- luz;
- estrada molhada;
- brilho;
- contraste.

## Mobile

Painéis empilhados.

Veículo com movimento reduzido.

## Reduced Motion

Cena estática.

## Destinos

Missões Principais → `/missoes`

Missões Secundárias → `/missoes`

Eventos da História → `/historias`

CTA geral → `/missoes`

---

# 13. FOOTER

## Objetivo

Desacelerar a experiência e fechar a narrativa visualmente.

O footer não deve introduzir um novo grande efeito.

## Entrada

- fade muito discreto;
- pequena mudança de luz;
- sem pin;
- sem parallax complexo.

## Logo

Usar exatamente a linguagem visual aprovada da LITORÉA.

## Navegação

### Explorar

- Personagens
- Locais
- Missões e Histórias
- Descobertas

### Portal

- Novidades
- Gameplay
- Guias
- Busca

### Institucional

- Sobre o LITORÉA
- Privacidade
- Termos de Uso
- Contato

## Social

- YouTube
- Twitch
- Instagram
- TikTok
- X

## Reduced Motion

Sem diferença relevante.

---

# 14. Transições entre seções

As transições devem parecer contínuas, mas não iguais.

Evitar:

```text
fade
fade
fade
fade
fade
```

Cada seção pode possuir uma lógica diferente:

```text
Hero
→ profundidade

Agora em Leonida
→ editorial

Explore
→ montagem espacial

Case File
→ luz / investigação

Personagens
→ presença / transição humana

Territórios
→ deslocamento espacial

Missões
→ velocidade / progressão

Footer
→ desaceleração
```

---

# 15. Easing

Evitar aplicar o mesmo easing em tudo.

Base sugerida:

## Entradas editoriais

`power2.out`

## Movimentos cinematográficos

`power3.inOut`

## Câmera / profundidade

`power2.inOut`

## Pequenos impactos

`back.out(1.2)` somente quando fizer sentido.

Evitar bounce.

---

# 16. Duração

Referência inicial:

```text
Microinteração:
150–300ms

Entrada simples:
400–700ms

Entrada editorial:
600–1000ms

Transição cinematográfica:
900–1800ms

Hero:
1800–3200ms
```

Duração real deve ser validada visualmente.

---

# 17. Reduced Motion

Detectar:

```css
@media (prefers-reduced-motion: reduce)
```

Ao ativar:

- remover parallax;
- remover pin longo;
- remover zoom de câmera;
- remover flicker;
- remover movimentos 2.5D;
- reduzir transições;
- preservar leitura;
- manter layout final completo.

Reduced motion não significa esconder conteúdo.

---

# 18. Mobile

O mobile não deve tentar reproduzir cada efeito do desktop.

Princípio:

> Mesma direção criativa, menor complexidade técnica.

No mobile:

- reduzir pins;
- reduzir número de layers;
- evitar efeitos dependentes de hover;
- diminuir parallax;
- preservar hierarquia;
- priorizar touch;
- evitar animações pesadas durante scroll.

---

# 19. Performance

## Regras

1. Animações preferencialmente em `transform` e `opacity`.
2. Evitar animar `width`, `height`, `top` e `left` continuamente.
3. Evitar múltiplos filtros pesados.
4. Imagens devem estar corretamente dimensionadas.
5. Vídeos pesados não devem carregar automaticamente sem necessidade.
6. GSAP deve ser usado apenas onde agrega valor.
7. ScrollTrigger deve ser registrado por módulo.
8. Componentes fora de viewport não precisam executar lógica constante.
9. Cancelar listeners quando componente desmontar.
10. Não carregar WebGL no V1 da Home.

---

# 20. Acessibilidade

Motion não pode comprometer:

- leitura;
- foco;
- navegação por teclado;
- contraste;
- ordem do DOM;
- leitores de tela;
- controles de mídia.

Elementos animados continuam semanticamente presentes.

Botões e links devem permanecer acessíveis independentemente do estado da animação.

---

# 21. Critérios de qualidade

A Home está funcionando corretamente quando:

- a entrada impressiona sem bloquear;
- o usuário entende onde clicar;
- as seções não parecem repetidas;
- as animações ajudam a leitura;
- o scroll continua natural;
- mobile continua confortável;
- reduced motion continua completo;
- performance não degrada por causa do motion;
- o usuário sente progressão entre cenas;
- nenhuma animação parece existir apenas para demonstrar tecnologia.

---

# 22. Mapa técnico inicial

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
CSS / GSAP leve

Footer
CSS
```

---

# 23. Ordem de implementação

Não implementar todas as animações de uma vez.

Sequência recomendada:

```text
1. Estrutura HTML/React completa
2. Responsividade
3. Conteúdo real
4. Navegação
5. Motion básico
6. Hero
7. Explore o Universo
8. Case File
9. Personagens
10. Territórios
11. Missões
12. Reduced Motion
13. Mobile refinado
14. Performance
15. QA
```

---

# 24. Regra final

A LITORÉA não deve parecer um site com efeitos.

Ela deve parecer um universo que responde à presença do usuário.

A melhor animação será aquela em que o visitante percebe a experiência, mas não pensa:

> “Olha quantos efeitos colocaram aqui.”

O objetivo é:

> “Isso está vivo.”
