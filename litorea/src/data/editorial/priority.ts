/** Selection based on relevance, sourced detail, relationships and media rights. */
export const priorityIds = [
  "jason-duval", "lucia-caminos", "brian-heder", "boobie-ike",
  "vice-city", "leonida-keys", "grassrivers",
  "island-dreams", "tourist-trap", "search-the-dive-sites",
  "salvamento-e-progresso", "perfil-criminal-e-nivel-de-procurado",
  "falha-de-salvamento-automatico", "travamentos-do-jogo",
  "conclusao-de-100", "edicoes-e-plataformas",
  "misterio-do-malibu-club", "hotel-marbelle",
  "codigo-de-dinheiro", "bravado-banshee", "minigolfe",
  "flamingos-de-cocaina", "gta-vi-chega-ao-ps5-e-xbox-series-x-s",
  "equipamento-e-armarios",
] as const;
export const prioritySet = new Set<string>(priorityIds);
