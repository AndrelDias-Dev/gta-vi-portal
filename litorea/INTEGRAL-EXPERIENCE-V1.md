# LITORÉA · Primeira experiência integral

## Revisão

A Home conserva as oito cenas aprovadas. A Hero e as cenas de personagens e missões mantêm a arte imersiva. Os hubs e os dossiês usam uma abertura curta, fundo escuro e luz ambiente breve. Os tokens de tipografia, respiro, contraste e movimento vivem em `src/app/globals.css`. A marca editorial de dois traços acompanha os títulos das seções.

| Fluxo | Como testar |
| --- | --- |
| Consulta | Abra `/buscar`, pesquise “Lúcia” e filtre por Personagens. A busca reconhece termos com e sem acento. |
| Exploração | Visite Jason, siga para Leonida Keys e abra o mapa. Os marcadores e a lista levam às mesmas fichas. O mapa tem quatro pontos ilustrativos e a lista inclui os seis territórios. |
| Procedência | Abra Atualizações, leia as notas de lançamento e siga para Bugs e correções. Cada registro separa fonte, plataforma, versão e estado de confirmação. |
| Spoilers | Abra Histórias → A premissa de GTA VI. Revele o contexto, confira o texto e selecione Ocultar. A versão pública, a busca e os links relacionados mantêm o resumo seguro. |
| Farol | Abra a investigação com a luminária apagada. O controle da luz é opcional e a preferência por movimento reduzido desliga a transição. |
| Mídia | Siga da Hero ao trailer de lançamento. A reprodução acontece na fonte original. |

## Onde manter o conteúdo

- `src/data/portal.ts` contém áreas, fontes, registros, relações e busca. A rota editorial monta páginas internas com esses dados e gera 404 para endereços desconhecidos.
- `src/app/descobertas/bugs/cases.ts` preserva o catálogo de bugs e a estrutura original para mídia. A amostra usa nota oficial documentada na pesquisa.
- Os registros iniciais remetem a [RESEARCH-GTA-VI.md](../Projeto%20GTA%20VI/RESEARCH/RESEARCH-GTA-VI.md), com corte de 27 de novembro de 2026. A V1 usa a pesquisa versionada para as referências. Revalide os links e seu conteúdo antes de publicar novos lotes.
- As imagens locais já pertenciam à implementação. Para qualquer mídia adicional, registre autoria, URL de origem, permissão de uso e restrições. As artes da Home e a ilustração do farol precisam de inventário de direitos antes da publicação ampla. Fontes externas são ligadas sem redistribuir seus arquivos.

## Limites e próximo ciclo

Os índices de missões, veículos por modelo, cheats, glitches e colecionáveis aguardam material editorial revisado. O Spoiler Horizon desta versão opera por decisão explícita em cada registro, com um exemplo de nível 1. Preferência global e taxonomia completa continuam no próximo ciclo. O mapa usa cartografia ilustrativa com links HTML. A composição de Home usa CSS e mídia otimizada. A V1 está pronta para revisão manual de direção de arte, auditoria de contraste com leitor de tela e medição de Core Web Vitals em hospedagem.

Para rodar a versão de produção localmente, execute `npm run build && npm run start` em `litorea/`. Na Vercel, o Root Directory do projeto é `litorea`, com preset Next.js. Use a implantação de Preview da branch para a revisão.
