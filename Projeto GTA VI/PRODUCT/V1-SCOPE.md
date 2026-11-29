# V1-SCOPE — GTA VI Projeto

## Status
Versão inicial do escopo da V1 — Experience MVP.

## 1. Objetivo da V1

A primeira versão do portal deve provar três pilares:

1. **Imersão:** criar uma experiência viva e cinematográfica sem prejudicar a navegação.
2. **Conteúdo conectado:** apresentar informações do universo de GTA VI de forma relacionada e explorável.
3. **Exploração:** fazer com que, depois de encontrar o que procurava, o usuário tenha vontade de descobrir outro conteúdo.

A V1 não precisa mostrar tudo sobre GTA VI. Ela precisa provar por que o portal será uma forma diferente de explorar GTA VI.

---

## 2. Direção da experiência

A experiência deve ser:

- limpa;
- tropical;
- cinematográfica;
- suave;
- organizada;
- responsiva;
- imersiva sem ser espalhafatosa.

A imersão deve vir principalmente do universo representado: cidade, praia, palmeiras, personagens, veículos, luz, atmosfera e profundidade visual.

A interface não deve competir com esse universo.

### Princípio

> **A interface deve ser silenciosa; o universo deve ser expressivo.**

Outro princípio da composição:

> **Uma coisa importante por vez.**

---

## 3. Direção visual

A direção visual será inspirada na atmosfera tropical de Vice City:

- praia;
- palmeiras;
- cidade;
- pôr do sol;
- iluminação tropical;
- rosa e coral;
- violeta e roxo;
- azul;
- tons quentes;
- bases neutras para preservar limpeza e legibilidade.

Essas cores não devem dominar todos os componentes da interface. A fotografia, os cenários e alguns elementos de destaque podem carregar grande parte da atmosfera cromática.

A identidade final deverá ser própria e autoral, sem reproduzir a identidade oficial da Rockstar.

---

## 4. Hero da Home

A primeira tela terá **Jason e Lucia apoiados em um carro, com Vice City como ambiente principal**.

A composição deverá ser limpa e cinematográfica.

Ao entrar no portal, haverá um movimento curto e suave, aproximadamente entre 2 e 4 segundos.

Podem existir movimentos ambientais discretos, como:

- cabelo ou roupa;
- palmeiras;
- iluminação;
- elementos distantes da cidade;
- pequena profundidade de câmera.

Depois desse momento inicial, a composição deverá praticamente repousar.

### Regra de motion

> **Movimento de chegada, não movimento permanente.**

A Hero não deve funcionar como um vídeo chamativo em loop infinito.

Em dispositivos ou configurações em que animação não seja adequada, deverá existir um estado estático equivalente.

---

## 5. Estrutura conceitual da Home

A Home seguirá aproximadamente esta progressão:

### 5.1 Entrada em Vice City
Hero cinematográfica com Jason e Lucia.

### 5.2 Agora em Leonida
Versão simplificada do conceito City Signal.

Uma informação ou descoberta principal por vez, podendo representar:

- nova descoberta;
- Easter egg;
- mistério;
- atualização importante;
- novo registro editorial.

Não deverá se transformar em um feed carregado de notícias.

### 5.3 Explore o universo
Entrada para os principais conteúdos da V1, com composições editoriais e visuais em vez de uma grade genérica de cards.

### 5.4 Descoberta em destaque
Primeira aplicação simplificada do conceito Case File.

Uma descoberta poderá apresentar inicialmente:

- imagem;
- título;
- localização;
- descrição curta;
- status;
- ação para investigar.

A página completa poderá apresentar informações adicionais.

### 5.5 Continue explorando
Caminhos claros para continuar navegando pelo universo do portal.

---

## 6. Navegação principal

O header deverá ser enxuto.

Estrutura inicial aproximada:

**Logo · Universo · Descobertas · Atualizações · Buscar · Menu**

### Universo
Inicialmente concentra:

- Personagens;
- Lugares.

### Descobertas
Inicialmente concentra:

- Easter eggs;
- mistérios;
- outras descobertas documentadas.

### Atualizações
Conteúdo relevante sobre mudanças e novidades documentadas no portal.

### Busca
Permite que o usuário ignore a experiência exploratória quando já souber exatamente o que deseja encontrar.

O header poderá começar transparente sobre a Hero e ganhar maior definição conforme o scroll.

---

## 7. Conteúdo inicial da V1

A V1 será concentrada em:

- Home;
- Personagens;
- Lugares;
- Easter Eggs / Descobertas;
- Atualizações selecionadas;
- Busca.

Não existe obrigação de preencher todo o universo do jogo no lançamento.

A prioridade será criar uma amostra editorial suficientemente boa para validar a arquitetura e a experiência.

---

## 8. Conteúdo conectado

As páginas não devem funcionar como artigos isolados.

Personagens, lugares e descobertas deverão possuir relações entre si sempre que fizer sentido.

Exemplo conceitual:

**Personagem → Lugar → Descoberta → Outro personagem → Outra descoberta**

O objetivo é transformar consulta em exploração.

---

## 9. Dois modos de uso

A V1 deverá atender dois comportamentos.

### Consulta
O usuário sabe o que procura e precisa encontrar rapidamente.

### Exploração
O usuário deseja navegar pelo universo e descobrir conteúdos que não estava procurando inicialmente.

A experiência imersiva nunca deve impedir o modo de consulta.

---

## 10. Spoilers

A V1 deverá considerar um controle básico de spoilers.

Conteúdos sensíveis não devem aparecer inadvertidamente em:

- títulos;
- imagens;
- resultados de busca;
- recomendações;
- conteúdos relacionados.

O sistema poderá evoluir posteriormente para o Spoiler Horizon completo.

---

## 11. Procedência e evidências

Descobertas, Easter eggs e informações que necessitem comprovação deverão ser estruturadas pensando em:

- fonte;
- evidência;
- versão do jogo;
- data de verificação;
- status;
- mídia relacionada quando permitida.

A V1 pode utilizar uma implementação simplificada, desde que a estrutura permita evolução futura.

---

## 12. Requisitos fundamentais

Mesmo sendo uma primeira versão, o portal deverá considerar desde o início:

- responsividade;
- mobile first quando apropriado;
- acessibilidade;
- navegação por teclado;
- contraste adequado;
- `prefers-reduced-motion`;
- performance;
- carregamento progressivo de mídia;
- SEO;
- URLs estáveis;
- arquitetura de conteúdo escalável.

A imersão não poderá comprometer a utilização do portal.

---

## 13. Fora do escopo da V1

Ficam planejados para versões posteriores:

- mapa interativo avançado;
- Leonida Constellation completo;
- WebGL/3D pesado;
- WebGPU;
- áudio espacial;
- contas de usuário;
- assinatura Premium;
- pagamentos;
- tracker de progresso;
- favoritos sincronizados;
- listas personalizadas;
- alertas personalizados;
- comunidade/UGC;
- Discovery Relay completo;
- Patch Time Machine completo;
- ferramentas avançadas de investigação;
- banco completo de todos os veículos;
- banco completo de todas as armas;
- banco completo de todas as missões;
- representação completa de todo o conteúdo do jogo.

Esses recursos não estão descartados. Apenas não são necessários para validar a primeira experiência.

---

## 14. Monetização

A V1 não terá como prioridade monetização.

O objetivo inicial é construir uma experiência que gere valor suficiente para justificar recursos Premium posteriormente.

A futura estratégia poderá seguir um modelo freemium, cobrando principalmente por recursos e experiências criados pelo próprio produto, como:

- ferramentas personalizadas;
- trackers;
- sincronização;
- filtros avançados;
- personalização;
- alertas;
- recursos avançados de exploração;
- experiências especiais;
- funcionalidades de comunidade.

Preço, paywall e modelo definitivo de assinatura não fazem parte desta V1.

---

## 15. Critério de sucesso

A pergunta principal da V1 será:

> **O usuário encontrou o que procurava e, depois disso, sentiu vontade de explorar outra coisa?**

A experiência deverá seguir a sequência mental desejada:

**“Que site bonito.”**  
↓  
**“Isso está vivo.”**  
↓  
**“Dá para explorar isso?”**  
↓  
**“Tem muita coisa aqui.”**  
↓  
**“Achei o que estava procurando.”**  
↓  
**“Tem coisas que eu nem sabia que existiam.”**  
↓  
**“Vou voltar aqui.”**

---

## 16. Princípio final da V1

> **Poucas experiências, muito bem executadas, em vez de muitas funcionalidades pela metade.**

A V1 deve preservar a ambição do projeto sem tentar construir o produto final imediatamente.

### Fórmula do produto

**CONTEÚDO + IMERSÃO + EXPLORAÇÃO**

Conteúdo sem experiência vira apenas banco de dados.

Experiência sem conteúdo vira demonstração técnica.

A exploração conecta os dois.
