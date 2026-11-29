# RESEARCH-LEGAL.md — Intellectual Property, Copyright, Licensing & Legal Feasibility

**Data de consulta:** 28 de novembro de 2026, America/Sao_Paulo.  
**Jurisdição principal:** Brasil, com análise complementar dos Estados Unidos, União Europeia e instrumentos internacionais quando pertinente.  
**Natureza:** investigação informativa e estratégica. Não substitui parecer jurídico individualizado nem revisão por advogado antes do lançamento, monetização, UGC ou expansão internacional.

O briefing jurídico integral foi utilizado como escopo desta pesquisa. fileciteturn0file0 O `RESEARCH-CREATIVE.md` V2 também estava integralmente acessível e foi utilizado, inclusive as descrições originais dos doze conceitos V2. fileciteturn0file1 O `RESEARCH-GTA-VI.md` editorial anterior também estava acessível; ele foi usado somente como contexto editorial datado de 27/11/2026, sem que seus fatos sobre o jogo fossem automaticamente revalidados nesta investigação jurídica. fileciteturn0file5

Uma cópia Markdown integral foi gerada e validada localmente: **569 linhas, 20 capítulos e 12 conceitos V2 auditados**. [RESEARCH-LEGAL.md](sandbox:/mnt/data/RESEARCH-LEGAL.md)

## Fundamentos jurídicos e enquadramento do projeto

**Capítulo 1 — Resumo executivo**

O portal é juridicamente mais defensável se for concebido como **publicação editorial independente, autoral e baseada em informação**, e não como repositório de ativos da Rockstar/Take-Two. A distinção mais importante desta pesquisa é entre cinco categorias: **obrigação legal**, **regra contratual**, **autorização expressa**, **tolerância/política de enforcement** e **interpretação juridicamente incerta**. Misturar essas categorias seria um erro estrutural.

A política oficial da Rockstar para postagem de material protegido não constitui licença geral para este projeto. O documento diz que a Take-Two, em regra, não se opõe a usos ocasionais e não comerciais de material in-game por fãs individuais, mas também declara expressamente que a política **não se aplica à exploração da propriedade intelectual da Rockstar em “digital publishing”**, nem a publicidade, livros, revistas, filmes, televisão ou determinadas outras explorações. Para um portal editorial estruturado, essa ressalva é especialmente relevante. citeturn416197view0 URL direta: `https://support.rockstargames.com/articles/7bNaeoMFTV0iUDGhStTXvz/policy-on-posting-copyrighted-rockstar-games-material`

Isso não significa que um site editorial sobre GTA VI seja proibido. Significa que não se deve transformar a política de fãs em uma suposta autorização ampla. O projeto pode apoiar-se em conteúdo factual, crítica, comentário, informação jornalística, autoria textual própria, visualizações próprias, cartografia própria, dados estruturados, links, embeds autorizados pelas plataformas e material licenciado individualmente. No Brasil, a Lei 9.610/1998 distingue expressão protegida de ideias, sistemas, métodos e determinadas informações, ao mesmo tempo em que reserva ao titular diversas formas de exploração econômica da obra. citeturn416197view2

A estratégia recomendada divide os ativos em quatro camadas: **autoria própria**, **informação/fatos**, **incorporação por mecanismo oficial de terceiros** e **material protegido utilizado somente quando houver fundamento jurídico ou licença adequada**. Isso preserva a proposta cinematográfica e imersiva do projeto sem torná-la dependente de screenshots, vídeos, mapas, músicas, modelos ou artworks proprietários.

O risco cresce substancialmente com monetização. Uma página construída quase inteiramente em torno de mídia de terceiros, mesmo incorporada por meios autorizados pela plataforma, é juridicamente e contratualmente diferente de uma matéria editorial autoral que utiliza um embed como evidência ou complemento. Os próprios Termos do YouTube distinguem a possibilidade de usar o player incorporável de outras formas de reprodução e exploração do conteúdo. citeturn416197view6

Para UGC, a situação brasileira mudou materialmente. No Tema 987, o STF reconheceu a inconstitucionalidade parcial e progressiva do art. 19 do Marco Civil e fixou um regime mais complexo de responsabilidade por conteúdo de terceiros. A tese consolidada em 17 de junho de 2026 impede que um projeto novo adote uma política simplista de “não removemos nada sem ordem judicial”. O fluxo de moderação precisa considerar a natureza do conteúdo, notificações, categorias de ilícitos, dever de cuidado e as exceções específicas do regime. citeturn416197view4

**Conclusão executiva:** o caminho juridicamente mais robusto não é reduzir a imersão, mas **substituir dependência de propriedade intelectual alheia por direção criativa própria**. O portal pode ser visualmente sofisticado, espacial, cinematográfico e experimental usando cartografia própria, fotografia/arte própria, motion, tipografia, dados, áudio original/licenciado, 3D abstrato e interfaces editoriais próprias.

**Capítulo 2 — Contexto jurídico do projeto**

O portal combina cinco atividades que precisam ser tratadas separadamente:

| Camada | Natureza jurídica predominante | Exemplo |
|---|---|---|
| Editorial | direitos autorais, marcas, citação, imprensa | artigos, guias, histórias, crítica |
| Base de dados | copyright, possível proteção de base, contratos | veículos, missões, bugs, relações |
| Experiência visual | copyright, marcas, licenças de assets | mapa, motion, 3D, screenshots |
| Plataforma/comunidade | Marco Civil, LGPD, UGC | comentários, uploads, perfis |
| Comercial | CDC, publicidade, contratos, políticas privadas | anúncios, afiliados, assinaturas |

A localização administrativa no Brasil torna a legislação brasileira o ponto de partida, mas não o único. O uso de YouTube, Twitch, Reddit, OpenAI, Google, provedores de nuvem, CDNs e analytics cria vínculos contratuais com empresas estrangeiras. A oferta de serviços a pessoas na União Europeia ou o monitoramento de seu comportamento pode atrair regras europeias de proteção de dados; simples acessibilidade mundial, isoladamente, não deve ser confundida com aplicação automática de todo regime estrangeiro. citeturn416197view5

Internamente, cada decisão de conteúdo deveria carregar um campo `legal_basis_type` com um destes valores: `LAW`, `CONTRACT`, `EXPRESS_LICENSE`, `PLATFORM_PERMISSION`, `LEGAL_EXCEPTION`, `INTERPRETATION`, `UNCERTAIN`. Essa classificação evita afirmações imprecisas como “o YouTube permite, então temos copyright” ou “a Rockstar não removeu, então autorizou”.

**Capítulo 3 — Políticas da Rockstar Games e Take-Two**

A política oficial de postagem de material protegido é favorável a determinados usos de fãs, mas extremamente importante em seus limites. Ela cobre, em essência, uso **ocasional, não comercial e individual** de conteúdo in-game. A própria página exclui de seu escopo a exploração da propriedade intelectual para publicação digital. citeturn416197view0

A política também deixa claro que a empresa pode agir caso a caso. Isso significa que “não se opõe geralmente” não equivale a uma licença irrevogável. A política não deve ser convertida em uma permissão abstrata para hospedar centenas de screenshots, ripar trailers, publicar cutscenes completas, reproduzir trilhas sonoras ou vender produtos baseados em personagens.

Os Termos da Rockstar concedem, em linhas gerais, uma licença pessoal, limitada, revogável e não comercial para uso de seus serviços e conteúdos, e restringem copiar, modificar, distribuir, comercializar e explorar o conteúdo fora das permissões concedidas ou da lei aplicável. A página legal oficial também contém restrições relacionadas ao uso de conteúdo/serviços para desenvolvimento ou treinamento de sistemas generativos sem autorização. citeturn416197view1 URL: `https://www.rockstargames.com/legal/?country=br&ssl=1`

Para GTA VI, a Rockstar possui orientação específica sobre música licenciada durante gameplay e streaming, recomendando desativar músicas licenciadas para reduzir reivindicações de copyright. Isso é evidência concreta de que “posso capturar gameplay” e “posso redistribuir tudo que o jogo toca” são questões jurídicas diferentes. URL: `https://support.rockstargames.com/articles/3imCdEnB8z1bwQ6MNVL8Tr/muting-licensed-music-in-grand-theft-auto-vi`

As diretrizes de mods também não devem ser extrapoladas para um portal. Uma tolerância ou política sobre modificação de software não cria autorização para extrair modelos, texturas ou personagens e reutilizá-los em um site. URL: `https://www.rockstargames.com/br/community-resources/mod-guidelines`

A síntese operacional é:

| Situação | Qualificação |
|---|---|
| Gameplay ocasional de fã, não comercial | política de tolerância/uso admitido sob condições |
| Site editorial independente | fora da cobertura automática da política de fãs |
| Uso comercial de IP Rockstar | requer análise/autorização específica |
| Download de screenshot oficial | não implica licença irrestrita |
| Embed oficial de vídeo | permitido nos termos da plataforma, não transfere copyright |
| Extração de asset de jogo | não presumir autorização |
| Música licenciada do jogo | direitos adicionais de terceiros |
| Logo/personagem como branding do portal | alto risco de confusão e exploração de marca/IP |

Contato oficial indicado para matérias de copyright/licenciamento: `Copyright@take2games.com`.

**Capítulo 4 — Legislação brasileira e internacional**

No Brasil, a Lei de Direitos Autorais 9.610/1998 estabelece direitos morais e patrimoniais e exige autorização prévia e expressa para várias formas de utilização, incluindo reprodução, adaptação, distribuição e outras modalidades de exploração. A mesma lei exclui da proteção autoral, como tais, ideias, métodos, sistemas, esquemas e certas informações. Isso cria espaço para uma base factual independente sobre missões, bugs, veículos, regiões e mecânicas, desde que a redação e organização sejam próprias. citeturn416197view2 URL: `https://www.planalto.gov.br/ccivil_03/leis/l9610.htm`

As limitações brasileiras aos direitos autorais não funcionam como o fair use norte-americano. Nos EUA, o §107 utiliza uma análise aberta baseada em quatro fatores e considera contextos como crítica, comentário, notícia, ensino e pesquisa, sem percentuais automáticos de segurança. O Copyright Office enfatiza que a análise é caso a caso e que nenhuma quantidade fixa garante fair use. citeturn148346search3turn148346search4 URL: `https://www.copyright.gov/fair-use/`

No Brasil, a análise deve partir das hipóteses legais da Lei 9.610/1998 — por exemplo, citação dentro das condições legais — e não da importação automática da doutrina americana. Assim, uma defesa potencial nos EUA não deve ser apresentada no CMS como “autorização universal para uso no Brasil”. citeturn416197view2

A Lei da Propriedade Industrial 9.279/1996 assegura proteção ao titular de marca registrada e contém limitações específicas. O art. 132, IV, prevê situação de citação de marca em publicação sem conotação comercial e sem prejuízo ao caráter distintivo; isso não constitui um passe livre para um portal comercializado, nem autoriza adotar a marca de terceiro como identidade própria. citeturn416197view3 URL: `https://www.planalto.gov.br/ccivil_03/leis/l9279.htm`

O Manual de Marcas do INPI, atualizado em 24 de novembro de 2026, é fonte primária útil para futura busca de disponibilidade e análise de colidência de marcas. citeturn781667search4 URL: `https://manualdemarcas.inpi.gov.br/`

O Marco Civil da Internet continua relevante para registros, privacidade e conteúdo de terceiros, mas o Tema 987 do STF alterou de forma importante o entendimento sobre o art. 19. A tese final reconheceu sua inconstitucionalidade parcial e progressiva e criou um sistema mais detalhado de responsabilização, com regras distintas conforme categoria do conteúdo e tipo de provedor. citeturn416197view4 URL: `https://portal.stf.jus.br/jurisprudenciaRepercussao/verAndamentoProcesso.asp?classeProcesso=RE&incidente=5160549&numeroTema=987`

Para infração autoral, a jurisprudência do STJ tem afirmado que a Lei de Direitos Autorais continua especialmente relevante diante da ausência de disciplina específica equivalente no regime geral do Marco Civil. Essa separação é importante para o futuro procedimento de takedown do portal. citeturn781667search5turn781667search6

A LGPD exige finalidade, adequação, necessidade, transparência, segurança, prevenção e responsabilização; o art. 7º contém diversas bases legais, não apenas consentimento. citeturn416197view5 URL: `https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm`

Transferências internacionais de dados são reguladas também pela Resolução CD/ANPD 19/2024; em 2026, a ANPD reconheceu a União Europeia como ambiente adequado para determinadas transferências. citeturn845780search4turn845780search6

O Código de Defesa do Consumidor passa a ser particularmente relevante com assinaturas, planos premium, publicidade e afiliados, inclusive pela exigência de publicidade identificável e proibição de práticas enganosas ou abusivas. citeturn845780search0

No plano internacional, a Convenção de Berna estrutura padrões mínimos de proteção entre Estados participantes. citeturn148346search6 O DMCA norte-americano contém safe harbors específicos para certos provedores que cumpram requisitos como política sobre infratores reincidentes e procedimentos de notice-and-takedown; não deve ser aplicado mecanicamente a um projeto brasileiro, mas pode ser relevante se houver presença ou infraestrutura substancial nos EUA. citeturn148346search5

Na União Europeia, GDPR, ePrivacy e, dependendo da natureza concreta do serviço, o Digital Services Act podem ser relevantes. O DSA não deve ser tratado como automaticamente aplicável a todo site meramente acessível na Europa; a qualificação depende do serviço e de seu direcionamento. citeturn790400search0turn790400search6turn790400search7

## Conteúdo, mídia, tecnologia e identidade

**Capítulo 5 — Imagens, screenshots e artworks**

A matriz abaixo distingue titularidade provável, finalidade, risco e alternativa.

| Categoria | Titularidade provável | Uso editorial | Uso decorativo/comercial | Hospedagem própria | Alterações | Risco/alternativa |
|---|---|---|---|---|---|---|
| Screenshot oficial | Rockstar/Take-Two e possivelmente terceiros | potencialmente defensável em contexto estrito, caso a caso | mais sensível | só com base clara | edição não elimina copyright | preferir link, embed ou captura própria quando adequado |
| Screenshot próprio | capturador + direitos subjacentes do jogo | mais favorável para guia/crítica | comercial exige cautela | possível sob análise | filtros/crop não “liberam” o ativo | limitar e documentar |
| Screenshot de terceiro | capturador + IP do jogo | depende de licença/contexto | alto risco sem permissão | não por padrão | idem | obter autorização ou usar embed |
| Artwork oficial | Rockstar/Take-Two | uso pontual pode exigir análise | alto risco se virar decoração/branding | evitar sem licença | obra derivada possível | arte própria |
| Fan art | artista + possíveis direitos subjacentes | licença do artista necessária | ainda pode envolver IP Rockstar | apenas com autorização | adaptação exige atenção | encomenda de obra original independente |
| Thumbnail YouTube | criador/plataforma/titulares | uso regido por API/termos | não tratar como asset livre | evitar cópia independente | não remover branding | API/embed |
| Imagem IA | depende dos inputs, termos e autoria humana | possível | possível | sim, se direitos suficientes | revisar similaridade | pipeline de provenance |

A disponibilização de um arquivo para download não transfere, por si só, os direitos patrimoniais sobre a obra. A própria Lei 9.610/1998 diferencia aquisição de exemplar e titularidade dos direitos patrimoniais. citeturn416197view2

Aplicar color grading, recorte, blur, grain, máscara, composição ou animação sobre uma imagem não apaga os direitos existentes. Em determinados contextos, a modificação pode inclusive caracterizar adaptação ou obra derivada, outra modalidade juridicamente relevante. citeturn416197view2

Crédito também não equivale a licença. “© Rockstar Games” pode ser uma atribuição correta, mas não cria uma permissão que não existia.

A estratégia visual recomendada é utilizar screenshots próprios somente quando a função editorial for clara e, para elementos permanentes de interface ou direção de arte, investir em material independente: fotografia urbana/tropical, ilustração, cartografia abstrata, texturas próprias, 3D original e composição editorial.

**Capítulo 6 — Vídeos, trailers, gameplays e criadores**

O YouTube permite o uso de seu player incorporável dentro das condições dos Termos. Isso é juridicamente diferente de baixar o vídeo, extrair frames, reeditar, recortar e hospedar cópias. citeturn416197view6 URL: `https://www.youtube.com/t/terms`

Iniciar um embed em determinado timestamp continua sendo uso do player. A implementação pode apontar o visitante diretamente ao trecho relevante sem que o portal replique o arquivo audiovisual. Para o projeto, essa é a técnica preferencial para evidenciar bug, easter egg ou detalhe de gameplay.

Baixar e hospedar um trecho produz outra situação: há reprodução de obra protegida e, se houver edição, potencial adaptação. Isso requer análise jurídica independente e não é coberto automaticamente pelo fato de o vídeo estar público.

A YouTube Data API possui políticas específicas para dados, privacidade, branding, armazenamento, atualização e apresentação. Um cliente da API precisa manter política de privacidade adequada e respeitar restrições sobre dados obtidos. citeturn416197view7 URL: `https://developers.google.com/youtube/terms/developer-policies/`

O Twitch exige uso de seu mecanismo oficial de embed, HTTPS e parâmetros como `parent`; a documentação também impõe requisitos sobre o player e sua apresentação. citeturn231496search4turn231496search5 URLs: `https://www.twitch.tv/p/en/terms-of-service/` e `https://dev.twitch.tv/docs/embed`

O Reddit rege integrações por seus Developer Terms e documentos complementares. A política atual distingue usos permitidos, comerciais e de dados, e contém restrições específicas de reutilização e IA. citeturn231496search6 URL: `https://redditinc.com/policies/developer-terms`

O catálogo audiovisual deveria registrar:

| Campo | Função jurídica/editorial |
|---|---|
| `title` | identificação |
| `creator` | autoria |
| `platform` | regime contratual |
| `original_url` | provenance |
| `platform_id` | embed sem rehost |
| `published_at` | temporalidade |
| `timecode_start/end` | referência editorial |
| `editorial_note` | valor autoral |
| `embed_status` | disponibilidade atual |
| `rights_status` | autorização/licença/incerteza |
| `licensed_music` | risco adicional |
| `spoiler_level` | política editorial |
| `last_checked` | revalidação |
| `removal_procedure` | governança |

O modelo mais seguro é **metadados mínimos + URL/ID + comentário editorial próprio + player oficial**, sem arquivo audiovisual local de terceiros.

Gameplays próprios são mais controláveis, mas continuam mostrando material protegido do jogo. Para GTA VI, a existência de orientação oficial sobre desativação de música licenciada reforça a recomendação de capturar com trilha licenciada desligada quando o conteúdo for publicado ou monetizado.

**Capítulo 7 — Personagens, histórias e conteúdo editorial**

A Lei 9.610/1998 não protege ideias e fatos como tais, mas protege a expressão concreta. Essa distinção permite afirmar que “personagem X participa da missão Y”, “veículo Z aparece na região A” ou “o patch B alterou determinada mecânica”, desde que o texto seja redigido independentemente. citeturn416197view2

O portal deve evitar:

- copiar textos de wikis ou guias;
- reescrever linha a linha uma descrição oficial;
- publicar diálogos completos;
- transcrever cutscenes;
- replicar estruturas editoriais inteiras de bancos concorrentes;
- reproduzir screenshots em massa como substituto do próprio jogo.

Resumos e críticas devem ser escritos a partir de verificação própria e múltiplas fontes. A arquitetura de proveniência do relatório editorial — `OFICIAL`, `VERIFICADA`, `RELATO`, `RUMOR/TEORIA`, `INDISPONÍVEL` — é juridicamente útil porque registra a origem da informação e reduz a tentação de tratar conteúdo de terceiros como matéria-prima copiável. fileciteturn0file5

Para bases de dados, o ideal é construir uma ontologia própria. Uma sequência de dados factuais pode não possuir proteção individual, mas a seleção, organização e expressão de uma base de terceiros podem ser protegidas; na União Europeia, certas bases também podem receber proteção sui generis. Portanto, scraping em escala para reproduzir substancialmente uma base concorrente é uma estratégia de risco.

**Capítulo 8 — Mapas, ambientes 3D e experiências imersivas**

Mapas oficiais, modelos 3D, texturas e assets extraídos dos arquivos do jogo devem ser tratados como ativos protegidos. “Eu reconstruí manualmente” não elimina necessariamente o problema se o resultado reproduzir fielmente elementos criativos e distintivos protegidos.

A solução mais sustentável para o projeto é **cartografia autoral baseada em fatos e dados independentes**: coordenadas verificadas, geometria própria, escala própria, símbolos próprios, composição própria e registro de provenance por POI. Essa abordagem preserva a ideia do universo espacial sem reproduzir o desenho oficial.

MapLibre GL JS é software aberto com licença BSD-3-Clause, mas o licenciamento do engine não cobre automaticamente tiles, datasets ou provedores externos. citeturn416197view9 URL: `https://github.com/maplibre/maplibre-gl-js/blob/main/LICENSE.txt`

OpenStreetMap disponibiliza dados sob ODbL com requisitos de atribuição; os servidores públicos de tiles possuem política de uso operacional própria e não constituem uma CDN gratuita irrestrita para produção. citeturn498939search33turn498939search7 URLs: `https://www.openstreetmap.org/copyright/en` e `https://operations.osmfoundation.org/policies/tiles/`

Para 3D, a prioridade deve ser:

1. geometria original;
2. assets comprados com licença adequada;
3. abstrações de dados;
4. ambientes inspirados em clima urbano/tropical, e não réplicas reconhecíveis;
5. veículos e personagens originais, não clones visuais.

Isso permite que Leonida Constellation e Memory Trails sejam sofisticados sem depender da reprodução do mapa ou dos modelos do jogo.

**Capítulo 9 — Inteligência artificial e produção autoral**

Os Termos da OpenAI vigentes na data da consulta exigem que o uso dos serviços não infrinja direitos de terceiros. Entre usuário e OpenAI, e na medida permitida pela legislação, os termos atribuem ao usuário direitos sobre output, mas também alertam para questões como não exclusividade e responsabilidade pelos inputs. citeturn416197view8 URL: `https://openai.com/policies/terms-of-use/`

Isso significa que “foi feito por IA” não é uma defesa contra infração. Se o input incluir artwork da Rockstar sem base jurídica, ou o output reproduzir substancialmente personagem, logo, veículo ou composição protegida, o risco permanece.

O Google Flow também opera sob termos próprios e políticas de IA; a documentação oficial informa o uso de SynthID em outputs e remete aos Termos do Google para direitos e uso. citeturn883618search5turn883618search6turn883618search7 URLs: `https://support.google.com/flow/answer/16353333`, `https://policies.google.com/terms`, `https://policies.google.com/terms/generative-ai/use-policy`

O pipeline recomendado de produção visual deve registrar:

`asset_id → ferramenta → modelo/versão → prompt → referências → licença das referências → operador → data → intervenções humanas → revisão de similaridade → marcas detectadas → aprovação`.

Para assets centrais de branding ou monetização, a participação humana substantiva é estrategicamente preferível: direção de arte, composição, edição, fotografia, 3D, tipografia e acabamento deixam uma trilha criativa mais clara do que uma geração automática pouco documentada.

A Rockstar também impõe restrições contratuais relevantes ao uso de seus serviços/conteúdo como material para sistemas generativos; portanto, não se deve montar um pipeline que ingere sistematicamente assets da Rockstar para geração ou treinamento e presumir que isso é autorizado. citeturn416197view1

**Capítulo 10 — Identidade visual, marcas e domínio**

Referir-se a “GTA VI” para dizer sobre qual jogo uma matéria trata é diferente de batizar o portal “GTA VI Official Universe” ou reproduzir o trade dress da Rockstar.

O projeto deve buscar nome, domínio, logotipo e símbolos próprios. A pesquisa de disponibilidade futura deve incluir INPI, domínio `.com.br`, domínios internacionais, redes sociais, pesquisa de nomes semelhantes e, se houver expansão, bases marcárias de jurisdições relevantes. O Manual de Marcas do INPI é a referência principal brasileira para esse trabalho. citeturn781667search4

A Lei 9.279/1996 assegura ao titular exclusividade de marca registrada e protege contra situações de conflito; a limitação para citação em publicação sem conotação comercial não deve ser generalizada para branding comercial. citeturn416197view3

O portal deve evitar especialmente:

| Elemento | Risco |
|---|---|
| Logo visualmente semelhante ao GTA/Rockstar | alto |
| Nome principal contendo “Rockstar” | muito alto |
| “GTA VI” como componente dominante da marca | alto |
| estética que simule site oficial | alto |
| uso editorial de “GTA VI” em título de matéria | geralmente muito mais defensável |
| disclaimer de independência | útil, mas não cria licença |

Exemplo PT-BR: “Este é um projeto editorial independente e não é afiliado, patrocinado, autorizado ou endossado pela Rockstar Games, Take-Two Interactive ou suas afiliadas. Grand Theft Auto, GTA e marcas relacionadas pertencem aos respectivos titulares.”

Exemplo EN: “This is an independent editorial project and is not affiliated with, sponsored by, authorized by, or endorsed by Rockstar Games, Take-Two Interactive, or their affiliates. Grand Theft Auto, GTA, and related marks belong to their respective owners.”

O disclaimer ajuda a reduzir confusão, mas não corrige um nome, logotipo ou uso de mídia que seja juridicamente problemático.

## Monetização, automação, comunidade e privacidade

**Capítulo 11 — Monetização**

Monetização não torna automaticamente o portal ilegal, mas altera significativamente a análise de certas permissões e políticas. A própria política da Rockstar descrita anteriormente é explicitamente voltada a uso não comercial de fãs e não cobre publicação digital de modo geral. citeturn416197view0

| Modelo | Viabilidade | Risco principal | Condição recomendada |
|---|---|---|---|
| AdSense | viável | página baseada em conteúdo infrator ou pouco autoral | conteúdo editorial próprio dominante |
| publicidade direta | viável | associação aparente com Rockstar | identificação clara do anunciante |
| patrocínio | viável | confusão de endorsement | disclosure explícito |
| afiliados | viável | publicidade não identificada | transparência e separação editorial |
| doações | possível | não presumir status “não comercial” | não vincular contrapartida a IP de terceiros |
| assinatura | possível | cobrar por acesso a mídia protegida | cobrar por ferramentas/editorial próprio |
| premium | possível | exploração indireta de IP | valor autoral próprio |
| merchandising | risco elevado | marcas/personagens/artes | usar exclusivamente marca própria |
| produtos digitais | variável | cópia de material protegido | dados/ferramentas próprias |

As políticas do Google AdSense proíbem práticas enganosas e impõem regras para conteúdo e posicionamento publicitário; conteúdo infrator de copyright também é incompatível com o ecossistema de anúncios do Google. citeturn416197view10 URL: `https://support.google.com/adsense/answer/48182`

A lógica correta é monetizar **o trabalho editorial, a organização, as ferramentas, a pesquisa, a experiência e a comunidade**, e não vender acesso a material da Rockstar.

**Capítulo 12 — Automação editorial e APIs**

A ordem recomendada para ingestão é: **API oficial → RSS oficial → webhook → monitoramento manual → scraping juridicamente e contratualmente revisado**.

`robots.txt` é um sinal técnico para crawlers, não uma licença autoral. Nem a ausência de bloqueio técnico equivale a autorização para copiar e republicar.

YouTube Data API exige respeito a políticas de privacidade, branding, apresentação e armazenamento/atualização de dados. citeturn416197view7

Reddit Developer Terms regulam o uso da API e dados, inclusive usos comerciais e IA. citeturn231496search6

O pipeline editorial recomendado é:

`ingestão → normalização → deduplicação → classificação factual → análise de direitos → análise de spoiler → revisão humana → publicação → revalidação`.

A IA pode ajudar a extrair candidatos a fatos, tags, relações e resumos internos, mas **não deve publicar automaticamente material externo**. Um humano precisa conferir fonte, direitos, versão, precisão e contexto.

Para cada fonte, o CMS deveria registrar:

`source_method`, `terms_url`, `terms_version`, `commercial_use`, `storage_allowed`, `cache_duration`, `attribution_required`, `api_quota`, `robots_status`, `human_review_required`, `last_legal_review`.

**Capítulo 13 — Conteúdo da comunidade e moderação**

Discovery Relay V2 torna UGC uma parte potencialmente central do projeto, e por isso direitos e moderação precisam existir desde a modelagem, não depois do lançamento. fileciteturn0file1

O usuário deve declarar, no envio, que possui os direitos necessários ou autorização para compartilhar o conteúdo. Os Termos do portal devem conceder ao projeto uma licença suficiente para armazenar, processar, moderar, exibir e fazer adaptações técnicas necessárias, sem exigir cessão ampla e desnecessária de titularidade.

A tese atual do STF no Tema 987 exige atenção a um regime mais complexo de responsabilidade de plataformas e não autoriza uma abordagem universal de “somente com ordem judicial”. citeturn416197view4 Para copyright, a jurisprudência do STJ reforça a relevância específica da Lei de Direitos Autorais. citeturn781667search5turn781667search6

Fluxo recomendado:

`denúncia → protocolo → classificação de urgência → ocultação cautelar quando necessária → notificação ao usuário → análise → decisão → registro → recurso/revisão → prevenção de reincidência quando apropriada`.

O portal deve manter categorias de denúncia específicas para: copyright, marca, privacidade/doxxing, assédio, conteúdo ilegal, fraude, spoiler mal rotulado, mídia sem autorização e informação falsa apresentada como verificada.

A moderação precisa separar erro editorial de abuso. Uma descoberta incorreta pode ser rebaixada de `VERIFICADA` para `RELATO`; uma violação de copyright requer fluxo de direitos; assédio ou conteúdo ilegal exige outro procedimento.

**Capítulo 14 — Privacidade e proteção de dados**

A LGPD impõe necessidade e minimização. O melhor dado é frequentemente o dado que não precisa ser coletado. Preferência de spoiler, progresso local e itens vistos podem, em muitos casos, permanecer no dispositivo sem conta. A LGPD expressamente exige limitação do tratamento ao mínimo necessário e transparência sobre o uso. citeturn416197view5

Arquitetura inicial recomendada:

| Recurso | Estratégia de privacidade |
|---|---|
| Spoiler Shield | local storage por padrão |
| progresso | local-first; sync opcional |
| favoritos | local-first |
| analytics | mínimo, preferencialmente privacy-preserving |
| conta | só quando houver benefício real |
| e-mail | finalidade explícita |
| embeds | carregar com estratégia consciente de terceiros |
| publicidade | consentimento quando juridicamente necessário |
| UGC | mínimo de dados de perfil |
| IA externa | não enviar dados pessoais sem análise contratual/base legal |

A ANPD publicou guia específico sobre cookies e proteção de dados, que deve orientar a futura implementação de banner e preferências. citeturn781667search8 URL: `https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia_orientativo_cookies_e_protecao_de_dados_pessoais`

Transferências internacionais precisam ser mapeadas por fornecedor e mecanismo jurídico; a Resolução 19/2024 da ANPD disciplina esses mecanismos. citeturn845780search4

Incidentes de segurança sujeitos a comunicação devem seguir o regulamento da ANPD; a orientação vigente informa prazo de três dias úteis nas hipóteses aplicáveis. citeturn845780search7

O ECA Digital, em vigor desde março de 2026, adiciona exigências relevantes para serviços digitais acessíveis a crianças e adolescentes e reforça cuidados com perfilamento e publicidade dirigida a menores. citeturn781667search9

Na UE, cookies não estritamente necessários e tecnologias equivalentes também entram no regime ePrivacy, além do GDPR quando aplicável. citeturn790400search4turn790400search6

## Auditoria jurídica dos conceitos e matriz de conteúdo

**Capítulo 15 — Auditoria dos doze conceitos criativos**

As descrições abaixo preservam a finalidade e o funcionamento dos conceitos V2 do arquivo criativo original, em vez de substituí-los por novas hipóteses. fileciteturn0file1

**Leonida Constellation V2.** A proposta é uma lente única que alterna geografia, rede de relações e tempo sem perder a entidade selecionada; busca resolver a fragmentação entre mapa, artigos e timeline e permitir que lugar, personagem, missão e evento sejam projeções do mesmo grafo.  
**Materiais necessários:** dados estruturados, mapa ou fundo cartográfico, relações, labels, ícones e eventualmente mídia. **Direitos envolvidos:** licenças cartográficas, marcas nominativas, copyright de eventuais mapas e bases de terceiros. **Risco:** copiar mapa oficial, importar estrutura de concorrente ou reproduzir assets. **Dependências:** MapLibre, tiles e fornecedor de dados. **Autorização:** o engine aberto não elimina necessidade de licenciar dados e tiles. **Monetização:** compatível se estrutura e cartografia forem autorais/licenciadas. **Alternativa autoral:** cartografia abstrata e topologia própria. **Mitigação:** provenance por nó, registro da licença de cada layer, proibição de assets extraídos. **Viabilidade:** **alta sob condições**. **Revisão profissional:** fontes cartográficas, escala de uso de marcas e direitos de bases.

**Evidence Lens V2.** Torna a proveniência interativa: claims recebem marcadores discretos e o usuário abre fonte, data, versão e confiança. **Materiais:** texto, links, metadados, talvez pequenos previews. **Direitos:** conteúdo citado, thumbnails e marcas de fontes. **Risco:** o modo de evidência virar reprodução excessiva. **Dependências:** sites e APIs externos. **Autorização:** links e fatos são menos problemáticos; previews e mídia exigem avaliação. **Monetização:** geralmente compatível com caráter editorial. **Alternativa:** painel textual sem thumbnails. **Mitigação:** snippets mínimos e texto próprio. **Viabilidade:** **muito alta**. **Revisão:** política de citações, thumbnails e cache.

**Patch Time Machine V2.** Seletor temporal que reconfigura bugs, mecânicas e notas conforme a versão do jogo. **Materiais:** dados de patches, observações e diffs. **Direitos:** patch notes e guias podem ter expressão protegida. **Risco:** reproduzir changelogs integralmente. **Dependências:** Rockstar Support e fontes técnicas. **Autorização:** fatos podem ser resumidos; reprodução textual extensa não deve ser presumida. **Monetização:** alta compatibilidade. **Alternativa:** diffs editoriais próprios. **Mitigação:** estruturar fato, data, versão e link em vez de copiar texto. **Viabilidade:** **muito alta**. **Revisão:** política de citação extensa.

**Spoiler Horizon V2.** Limite global de conhecimento aplicado a conteúdo, busca, relações, thumbnails, snippets e metadados. **Materiais:** classificação editorial e preferências. **Direitos:** poucos problemas de IP; privacidade se a preferência for persistida em conta. **Risco:** vazamento por cache, OG ou SEO. **Dependências:** infraestrutura própria. **Autorização:** não necessária para a técnica. **Monetização:** neutra. **Alternativa:** armazenamento local. **Mitigação:** filtro server-side e separação de caches. **Viabilidade:** **muito alta**. **Revisão:** LGPD se houver perfil persistente.

**City Signal V2.** Home que representa sinais editoriais reais de Leonida — patches, descobertas, mídia, regiões com novos registros e mudanças verificadas — em vez de feed cronológico. **Materiais:** dados, timestamps, fontes e possivelmente previews. **Direitos:** APIs, thumbnails e marcas. **Risco:** parecer feed oficial ou “tempo real” quando não é. **Dependências:** fontes externas. **Autorização:** conforme API e ativo. **Monetização:** viável se conteúdo próprio for dominante. **Alternativa:** sinais puramente textuais. **Mitigação:** data de atualização, proveniência e rótulos. **Viabilidade:** **alta**. **Revisão:** termos de APIs e publicidade.

**Case File V2.** Formato para mistérios, easter eggs e descobertas estruturado por evidência e contra-evidência. **Materiais:** texto, screenshots, vídeos e links. **Direitos:** mídia de terceiros e, se envolver pessoas reais, direitos de personalidade/reputação. **Risco:** rumores ganharem aparência de fato ou mídia ser rehosted. **Dependências:** YouTube, Reddit e comunidade. **Autorização:** embeds oficiais são preferíveis; rehost depende de licença. **Monetização:** viável com conteúdo editorial predominante. **Alternativa:** evidência textual + embeds. **Mitigação:** confidence status, fonte, direito de resposta e takedown. **Viabilidade:** **alta sob condições**. **Revisão:** casos envolvendo alegações sobre pessoas reais.

**Route of Consequence V2.** Diagrama de pré-requisitos e consequências de missões controlado por spoiler. **Materiais:** nomes, relações e descrições. **Direitos:** fatos narrativos versus expressão protegida. **Risco:** recriar o roteiro inteiro ou transcrever diálogos. **Dependências:** observação própria e fontes. **Autorização:** fatos podem ser descritos independentemente; copiar expressão não. **Monetização:** viável. **Alternativa:** nós abstratos e texto próprio. **Mitigação:** resumo, não transcrição. **Viabilidade:** **alta**. **Revisão:** quando houver citações ou reprodução narrativa extensa.

**Archive Weather V2.** Atmosfera visual derivada de metadados do arquivo, com variações de luz, grain e densidade. **Materiais:** CSS, texturas, tipografia. **Direitos:** licenças de fontes, texturas e áudio, se houver. **Risco:** baixo quando ativos são próprios. **Dependências:** mínimas. **Autorização:** somente licenças dos assets. **Monetização:** alta compatibilidade. **Alternativa:** texturas próprias. **Mitigação:** asset registry. **Viabilidade:** **muito alta**. **Revisão:** não crítica.

**Discovery Relay V2.** Pipeline de descoberta comunitária: relato → triagem → reprodução → corroboração → confirmação/rejeição → histórico. **Materiais:** UGC, evidências, perfis e logs. **Direitos:** copyright, dados pessoais, licenças de usuário e responsabilidade por conteúdo. **Risco:** elevado operacionalmente. **Dependências:** moderação e Termos de Uso. **Autorização:** licença do usuário não resolve direitos de terceiros contidos no upload. **Monetização:** aumenta exposição e necessidade de governança. **Alternativa:** submissão fechada inicialmente. **Mitigação:** revisão humana, notice-and-action, logs, limites de upload e política de reincidência. **Viabilidade:** **média-alta com governança**. **Revisão profissional:** Termos, Marco Civil, copyright e LGPD.

**Leonida Memory Trails V2.** Trilhas editoriais conectando lugares, personagens, missões, mídia e fatos em um percurso. **Materiais:** mapa, dados, narrativa e mídia. **Direitos:** cartografia e ativos audiovisuais. **Risco:** depender do mapa oficial. **Dependências:** MapLibre/tiles e mídia. **Autorização:** por camada. **Monetização:** compatível com base autoral. **Alternativa:** mapa estilizado próprio e coleções editoriais. **Mitigação:** provenance e licenças. **Viabilidade:** **alta sob condições**. **Revisão:** cartografia e uso de mídia.

**Signal Scrubber V2.** Controle de densidade de informação, do resumo ao arquivo completo. **Materiais:** textos, logs, screenshots e histórico. **Direitos:** risco aumenta no nível “arquivo completo” se isso significar reprodução de terceiros. **Dependências:** fontes. **Autorização:** caso a caso. **Monetização:** viável com conteúdo próprio. **Alternativa:** síntese progressiva. **Mitigação:** armazenar fatos e metadados, não cópias extensas. **Viabilidade:** **alta**. **Revisão:** política de arquivamento.

**Context Portal V2.** Transição que preserva contexto ao navegar entre entidades relacionadas, usando shared elements e restauração de posição. **Materiais:** interface e ativos já presentes nas páginas. **Direitos:** a técnica em si não muda direitos dos ativos exibidos. **Risco:** baixo juridicamente. **Dependências:** View Transitions e browser. **Autorização:** somente para os conteúdos, não para o padrão de interação. **Monetização:** neutra. **Alternativa:** breadcrumb persistente. **Mitigação:** rights gate antes de renderizar mídia. **Viabilidade:** **muito alta**. **Revisão:** nenhuma especial além da revisão dos ativos.

**Capítulo 16 — Matriz jurídica de utilização de conteúdo**

| Conteúdo | Titularidade provável | Base identificada | Permissão/restrição | Comercial | Nível | Alternativa recomendada |
|---|---|---|---|---|---|---|
| Screenshot oficial | Rockstar/Take-Two/terceiros | copyright + política específica | política de fãs não cobre automaticamente digital publishing | sensível | **juridicamente incerto / médio-alto** | screenshot próprio ou mídia licenciada |
| Screenshot próprio | capturador + IP Rockstar | criação própria sobre obra protegida | uso editorial mais defensável; música/arte continuam protegidas | requer cautela | **viável sob condições** | captura editorial mínima |
| Screenshot de terceiro | capturador + IP subjacente | licença necessária | crédito não basta | sensível | **exige licença** | embed/link |
| Trailer incorporado | titulares + plataforma | Termos do player | não baixar/rehost por inferência do embed | possível | **baixo-médio** | player oficial |
| Trailer baixado | titulares | reprodução local | sem permissão expressa, não presumir | alto | **alto risco** | embed |
| Vídeo YouTube incorporado | criador/titulares | Termos YouTube | usar player conforme termos | possível | **viável sob condições** | embed + análise editorial |
| Trecho hospedado | titulares | exceção/licença caso a caso | nova reprodução | sensível | **alto risco** | timestamp no embed |
| Gameplay próprio | operador + IP do jogo | política Rockstar + lei | evitar música licenciada e material proibido | sensível | **viável sob condições** | narração própria |
| Gameplay de terceiro | criador + IP do jogo | licença/player | rehost não presumido | sensível | **alto sem licença** | embed |
| Artwork oficial | Rockstar/Take-Two | copyright | não usar como decoração por padrão | alto | **alto** | arte própria |
| Fan art | artista + IP subjacente | autorização artista + análise de obra derivada | dupla camada de direitos | sensível | **médio-alto** | encomenda independente |
| Logos | titular da marca | LPI | risco de confusão e branding | alto | **alto** | wordmark próprio |
| Marcas nominativas | titular | referência editorial | uso factual, sem aparência oficial | possível | **viável sob condições** | texto simples |
| Personagens | titular da expressão | fatos/nome vs expressão | descrição autoral | possível | **baixo-médio** | texto original |
| Mapas oficiais | titular | copyright | não presumir reutilização | alto | **alto** | cartografia própria |
| Mapas comunitários | autor + possíveis direitos subjacentes | licença/contrato | não copiar base | sensível | **médio-alto** | dados próprios |
| Modelos 3D oficiais | titular | copyright | extração/reuso não presumidos | alto | **não recomendado** | modelagem original |
| Modelos 3D próprios inspirados | criador + possível obra derivada | depende da similaridade | evitar reconstrução fiel | possível | **incerto** | abstração original |
| Texturas | autor/licenciante | licença do asset | respeitar escopo comercial | possível | **variável** | próprias/licenciadas |
| Música do jogo | compositores/editoras/gravadoras | múltiplos direitos | alto risco de claims | alto | **muito alto** | trilha própria/licenciada |
| Efeitos sonoros do jogo | titulares | copyright | não extrair | alto | **alto** | biblioteca licenciada |
| Diálogos | titulares | copyright | citação limitada caso a caso | sensível | **alto se extensivo** | resumo autoral |
| Textos oficiais/wikis | autores/titulares | copyright | não copiar | sensível | **alto se copiado** | síntese própria |
| Dados/fatos | sem copyright sobre fato isolado | informação | verificar origem/contratos | possível | **baixo em princípio** | estruturar independentemente |
| Imagem IA | depende de input/termos | contrato + direitos terceiros | não presumir segurança | possível | **médio** | provenance + revisão |
| Vídeo IA | idem | idem | idem | possível | **médio** | provenance + revisão |
| UGC | usuário + terceiros | licença do usuário + lei | moderação/takedown | possível | **médio-alto** | submissão governada |

A matriz é uma ferramenta de triagem, não um parecer de legalidade. “Baixo risco” não significa “garantido”. Quantidade, finalidade, proporção, transformação, substituição econômica, identidade visual, jurisdição e contrato podem alterar a classificação.

## Governança, documentação, prioridades e referências

**Capítulo 17 — Sistema de governança jurídica e editorial**

O CMS deve ter um **Asset & Rights Registry** separado do registro editorial. O conteúdo só deve ser publicável quando direitos e provenance tiverem estado compatível.

Campos mínimos:

```text
asset_id
asset_type
title
creator
rights_holder
original_url
source_type
obtained_at
license_name
license_version
license_url
permission_evidence
jurisdiction
allowed_use
commercial_use
derivative_use
attribution_required
restrictions
expiry
legal_status
risk_level
legal_reviewer
reviewed_at
removal_contact
takedown_status
local_storage_allowed
ai_reference_allowed
notes
```

Estados sugeridos: `CLEAR`, `CONDITIONAL`, `REVIEW_REQUIRED`, `BLOCKED`.

Regra de publicação: nenhum item `REVIEW_REQUIRED` ou `BLOCKED` pode ser publicado por automação. Um item `CONDITIONAL` deve carregar as condições como regra executável — por exemplo, “somente embed”, “não usar em anúncio”, “crédito obrigatório”, “não armazenar localmente”.

A futura skill **Legal Compliance & Content Governance** deverá compreender, no mínimo: classificação de ativos; diferença entre lei, contrato e licença; copyright; marcas; direito de imagem; plataformas; UGC; LGPD; APIs; publicidade; AI provenance; takedown; e fallback autoral. Ela não deve emitir conclusão categórica de “uso autorizado” sem evidência documental.

**Capítulo 18 — Documentação jurídica futura**

| Documento | Prioridade | Finalidade | Revisão profissional |
|---|---|---|---|
| Política de Privacidade | P0 | transparência LGPD | sim |
| Termos de Uso | P0 | relação contratual e UGC | sim |
| Política de Cookies | P0 | cookies/analytics/ads | sim |
| Aviso de Independência | P0 | reduzir associação indevida | recomendada |
| Política de Copyright | P0 | denúncias e direitos | sim |
| Procedimento de retirada | P0 | resposta a claims | sim |
| Política de Moderação | P0 com UGC | governança | sim |
| Política Editorial | P1 | fontes, rumores, correções | interna + revisão |
| Política de Publicidade | P1 | transparência comercial | recomendada |
| Registro de Licenças | P1 | auditoria de ativos | interno |
| Autorizações de mídia | P1 | prova de licenças | sim em modelos |
| Política de IA | P1 | provenance e direitos | recomendada |
| Política de API/Data Governance | P2 | automação e retenção | recomendada |
| Playbook de incidentes | P1 | LGPD/segurança | sim |

Nenhum desses documentos deve ser tratado como modelo jurídico definitivo sem adequação ao produto real.

**Capítulo 19 — Riscos, prioridades e recomendações estratégicas**

Os riscos mais importantes, em ordem prática, são: depender da política de fãs como se fosse licença para publicação digital; usar artworks e screenshots oficiais como linguagem visual permanente; transformar embeds em substitutos de conteúdo autoral; hospedar trechos de vídeos de terceiros; deixar música licenciada em gameplay; copiar mapas ou bases comunitárias; usar assets Rockstar como dataset de IA; lançar UGC sem moderação e takedown; persistir dados pessoais desnecessariamente; e adotar “GTA VI” ou estética Rockstar como marca do portal. Essas prioridades derivam da combinação entre políticas oficiais da Rockstar, legislação brasileira, termos das plataformas e a arquitetura criativa proposta. citeturn416197view0turn416197view2turn416197view3turn416197view4turn416197view6

A recomendação por fase é:

- **P0 — antes de prototipagem pública:** identidade própria; Asset Registry; regra de screenshots; política de embeds; política de música; cartografia autoral; privacy by design; canal de denúncia; disclaimer; revisão de termos da Rockstar.
- **P1 — antes de monetizar ou aceitar UGC:** advogado para Termos/Privacidade/UGC; fluxo de takedown; revisão de AdSense/afiliados; busca marcária; contratos de mídia; política de IA.
- **P2 — antes de escalar internacionalmente:** GDPR/DSA quando aplicáveis; fornecedores internacionais; contratos de processamento; merchandising; assinaturas; automação de comunidades.

O princípio criativo deve permanecer **IMERSÃO**, mas a imersão deve nascer de elementos que o projeto controla. Leonida Constellation pode ser poderoso com cartografia própria; Archive Weather pode usar texturas próprias; Context Portal não depende de IP visual; Evidence Lens melhora confiança; Spoiler Horizon é essencialmente uma política de dados; Patch Time Machine pode funcionar com facts e síntese editorial. Em outras palavras, a arquitetura V2 já possui vários diferenciais que não exigem copiar a Rockstar. fileciteturn0file1

**Capítulo 20 — Referências jurídicas e técnicas completas**

**Rockstar / Take-Two — jurisdição/contrato internacional, consultado em 28/11/2026**

Rockstar Games — Legal: `https://www.rockstargames.com/legal/?country=br&ssl=1` citeturn416197view1  
Rockstar Support — Policy on posting copyrighted material: `https://support.rockstargames.com/articles/7bNaeoMFTV0iUDGhStTXvz/policy-on-posting-copyrighted-rockstar-games-material` citeturn416197view0  
Rockstar — Mod Guidelines: `https://www.rockstargames.com/br/community-resources/mod-guidelines`  
Rockstar Support — GTA VI licensed music: `https://support.rockstargames.com/articles/3imCdEnB8z1bwQ6MNVL8Tr/muting-licensed-music-in-grand-theft-auto-vi`  
Rockstar — Contact/licensing: `https://www.rockstargames.com/contact`

**Brasil — legislação e jurisprudência, consultado em 28/11/2026**

Lei 9.610/1998 — Direitos Autorais: `https://www.planalto.gov.br/ccivil_03/leis/l9610.htm` citeturn416197view2  
Lei 9.279/1996 — Propriedade Industrial: `https://www.planalto.gov.br/ccivil_03/leis/l9279.htm` citeturn416197view3  
Lei 12.965/2014 — Marco Civil: `https://planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l12965.htm`  
Lei 13.709/2018 — LGPD: `https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm` citeturn416197view5  
Lei 8.078/1990 — CDC: `https://planalto.gov.br/ccivil_03/leis/l8078compilado.htm` citeturn845780search0  
INPI — Manual de Marcas: `https://manualdemarcas.inpi.gov.br/` citeturn781667search4  
STF — Tema 987: `https://portal.stf.jus.br/jurisprudenciaRepercussao/verAndamentoProcesso.asp?classeProcesso=RE&incidente=5160549&numeroTema=987` citeturn416197view4  
STJ — Jurisprudência em Teses/Direitos Autorais: `https://www.stj.jus.br/sites/portalp/Paginas/Comunicacao/Noticias/2025/16092025-Jurisprudencia-em-Teses-traz-novos-entendimentos-sobre-aplicacao-da-Lei-de-Direitos-Autorais-.aspx` citeturn781667search5  
ANPD — Cookies: `https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia_orientativo_cookies_e_protecao_de_dados_pessoais` citeturn781667search8  
ANPD — Transferência internacional: `https://www.gov.br/anpd/pt-br/assuntos/assuntos-internacionais/transferencia-internacional-de-dados` citeturn845780search4  
ANPD — Incidentes: `https://www.gov.br/anpd/pt-br/canais_atendimento/agente-de-tratamento/comunicado-de-incidente-de-seguranca-cis` citeturn845780search7

**Estados Unidos e instrumentos internacionais**

U.S. Copyright Office — Fair Use: `https://www.copyright.gov/fair-use/` citeturn148346search3  
U.S. Copyright Office — DMCA §512: `https://www.copyright.gov/512/` citeturn148346search5  
WIPO — Berne Convention: `https://www.wipo.int/en/web/treaties/ip/berne/index` citeturn148346search6

**União Europeia**

GDPR: `https://eur-lex.europa.eu/eli/reg/2016/679/` citeturn790400search0  
Digital Services Act: `https://eur-lex.europa.eu/eli/reg/2022/2065` citeturn790400search7  
ePrivacy, art. 5(3): `https://eur-lex.europa.eu/eli/dir/2002/58/art_5/par_3/oj/eng` citeturn790400search6

**Vídeo, APIs e plataformas**

YouTube Terms: `https://www.youtube.com/t/terms` citeturn416197view6  
YouTube API Developer Policies: `https://developers.google.com/youtube/terms/developer-policies/` citeturn416197view7  
YouTube IFrame Player API: `https://developers.google.com/youtube/iframe_api_reference`  
Twitch Terms: `https://www.twitch.tv/p/en/terms-of-service/` citeturn231496search4  
Twitch Embed: `https://dev.twitch.tv/docs/embed` citeturn231496search5  
Reddit Developer Terms: `https://redditinc.com/policies/developer-terms` citeturn231496search6

**Publicidade**

Google AdSense Program Policies: `https://support.google.com/adsense/answer/48182` citeturn416197view10  
Google Publisher Restrictions: `https://support.google.com/adsense/answer/10502938` citeturn845780search2

**Inteligência artificial**

OpenAI Terms of Use: `https://openai.com/policies/terms-of-use/` citeturn416197view8  
OpenAI Service Terms: `https://openai.com/policies/service-terms/` citeturn883618search2  
Google Flow: `https://support.google.com/flow/answer/16353333` citeturn883618search6  
Google Terms: `https://policies.google.com/terms` citeturn883618search5  
Google Generative AI Policy: `https://policies.google.com/terms/generative-ai/use-policy` citeturn883618search7

**Cartografia**

MapLibre GL JS License: `https://github.com/maplibre/maplibre-gl-js/blob/main/LICENSE.txt` citeturn416197view9  
OpenStreetMap copyright/licence: `https://www.openstreetmap.org/copyright/en` citeturn498939search33  
OSM Tile Usage Policy: `https://operations.osmfoundation.org/policies/tiles/` citeturn498939search7

**Auditoria final de integridade documental.** O relatório entregue contém os **20 capítulos obrigatórios**; a auditoria jurídica cobre os **12 conceitos V2 originais** e aplica os **11 critérios** requeridos a cada um; a matriz jurídica contempla screenshots, trailers, vídeos, gameplay, artworks, fan art, logos, marcas, personagens, mapas, 3D, texturas, música, efeitos sonoros, diálogos, textos, dados, IA e UGC; há análise de Rockstar/Take-Two, legislação brasileira, jurisprudência, fair use, embeds/APIs, IA, monetização, UGC, LGPD, governança CMS e futura skill de Legal Compliance & Content Governance. O arquivo Markdown foi efetivamente criado e verificado no ambiente com **569 linhas, 20 capítulos e 12 auditorias de conceitos**: [RESEARCH-LEGAL.md](sandbox:/mnt/data/RESEARCH-LEGAL.md).

As lacunas conhecidas são deliberadas: não foi realizada pesquisa de disponibilidade de uma marca específica porque ainda não existe nome definitivo; não foram analisados contratos privados de fornecedores ainda não selecionados; nenhuma autorização individual foi solicitada à Rockstar, Take-Two, criadores ou plataformas; e esta pesquisa não substitui opinião jurídica profissional sobre um uso concreto. As políticas, leis e termos devem ser novamente verificados imediatamente antes do lançamento e antes de mudanças relevantes em monetização, UGC, APIs, IA ou expansão internacional.