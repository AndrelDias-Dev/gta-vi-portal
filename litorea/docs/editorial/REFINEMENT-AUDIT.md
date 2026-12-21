# Auditoria do refinamento integral

Base: `feat/editorial-base-integration-v2` em `4515280`. A Home aprovada contém Hero, Agora em Leonida, Explore o universo, Dossiês, Personagens, Territórios, Missões e entrada do Acervo. O catálogo publica 96 registros da base, preserva uma descoberta em quarentena, valida fontes e oferece URLs individuais. As páginas de códigos já têm biblioteca própria.

## Pontos verificados

- A imagem da Hero é uma composição única de 1672 × 941; movimento seguro exige câmera, escala e opacidade da composição inteira. Não há camadas separadas de personagens.
- Os cinco cards de Explore o universo e cards do Acervo só tinham o título clicável. A luz do dossiê começava apagada.
- A maioria das fichas usa uma estrutura comum, com diferenciação limitada a personagens, regiões e bugs. A base oferece corpos e relações, mas não fornece passos, números de versão ou retratos para todas as categorias.
- A busca protege spoilers, porém não incluía nomes das relações nem estados de confirmação no índice. Os filtros do Acervo já cobrem grupo, tipo, estado, spoiler e ordenação.
- Há 11 imagens locais, 18 referências visuais e 5 referências de vídeo. Nenhuma referência externa tem autorização de incorporação verificada. O mapa é ilustrativo e não identifica a posição exata de cada ficha.
- O projeto usa Next e CSS nativo. Há pouca necessidade de JavaScript adicional para movimento; a navegação editorial deve continuar rápida e legível.

## Critérios de implementação

O conteúdo presente na base será apresentado no portal e as fontes ficarão no final das fichas. Campos ausentes serão identificados explicitamente. O Spoiler Shield deve ocultar também relações e metadados derivados. Imagens locais ficarão em seus contextos originais; referências externas continuarão links creditados. Movimento será curto, sem deslocar o layout, e desativado com `prefers-reduced-motion`.
