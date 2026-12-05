// =============================================================
// dados.js  —  Base de dados dos 76 Parques Nacionais do Brasil
// Projeto de Extensão e Cultura UFABC — Parques Nacionais Interculturais
//
// Este arquivo é a FONTE LOCAL dos dados (usada enquanto o Supabase
// não está conectado). O mesmo conteúdo está em `parques.json`, que é
// o arquivo usado para popular a tabela `parques` no Supabase.
//
// Campos:
//   id            -> identificador usado nas URLs (ex: parque.html?id=3)
//   slug          -> versão do nome para URLs amigáveis
//   nome          -> nome curto, usado nos cards e no mapa
//   nome_completo -> nome oficial, usado no título da página do parque
//   uf / regiao   -> usados nos filtros da barra lateral
//   lat / lng     -> posição do pino no mapa (Leaflet)
//   hectares      -> área formatada para exibição
//   responsavel   -> integrante da equipe responsável pelo conteúdo
// =============================================================

export const parques = [
    { id: 1, slug: "parque-nacional-do-albardao", nome: "P.N. do Albardão", nome_completo: "Parque Nacional do Albardão", uf: "RS", regiao: "Sul", lat: -33.2025, lng: -52.7061, hectares: "1.004.480 ha", responsavel: "Letícia Quaresma" },
    { id: 2, slug: "parque-nacional-cavernas-do-peruacu", nome: "P.N. Cavernas do Peruaçu", nome_completo: "Parque Nacional Cavernas do Peruaçu", uf: "MG", regiao: "Sudeste", lat: -15.1778, lng: -44.3739, hectares: "56.448 ha", responsavel: "Giovanna Aguiar" },
    { id: 3, slug: "parque-nacional-da-amazonia", nome: "P.N. da Amazônia", nome_completo: "Parque Nacional da Amazônia", uf: "AM", regiao: "Norte", lat: -4.2772, lng: -55.9942, hectares: "1.066.288 ha", responsavel: "Letícia Quaresma" },
    { id: 4, slug: "parque-nacional-da-chapada-das-mesas", nome: "P.N. da Chapada das Mesas", nome_completo: "Parque Nacional da Chapada das Mesas", uf: "MA", regiao: "Nordeste", lat: -7.3336, lng: -47.4614, hectares: "159.951 ha", responsavel: "Letícia Quaresma" },
    { id: 5, slug: "parque-nacional-da-chapada-diamantina", nome: "P.N. da Chapada Diamantina", nome_completo: "Parque Nacional da Chapada Diamantina", uf: "BA", regiao: "Nordeste", lat: -12.5625, lng: -41.3889, hectares: "152.141 ha", responsavel: "Kamily" },
    { id: 6, slug: "parque-nacional-da-chapada-dos-guimaraes", nome: "P.N. da Chapada dos Guimarães", nome_completo: "Parque Nacional da Chapada dos Guimarães", uf: "MT", regiao: "Centro-Oeste", lat: -15.4089, lng: -55.8322, hectares: "32.647 ha", responsavel: "Letícia Quaresma" },
    { id: 7, slug: "parque-nacional-da-chapada-dos-veadeiros", nome: "P.N. da Chapada dos Veadeiros", nome_completo: "Parque Nacional da Chapada dos Veadeiros", uf: "GO", regiao: "Centro-Oeste", lat: -14.1681, lng: -47.8167, hectares: "240.611 ha", responsavel: "Kamily" },
    { id: 8, slug: "parque-nacional-da-furna-feia", nome: "P.N. da Furna Feia", nome_completo: "Parque Nacional da Furna Feia", uf: "RN", regiao: "Nordeste", lat: -5.1956, lng: -37.3364, hectares: "8.494 ha", responsavel: "Letícia Quaresma" },
    { id: 9, slug: "parque-nacional-da-lagoa-do-peixe", nome: "P.N. da Lagoa do Peixe", nome_completo: "Parque Nacional da Lagoa do Peixe", uf: "RS", regiao: "Sul", lat: -31.3167, lng: -51.0167, hectares: "36.722 ha", responsavel: "Giovanna Aguiar" },
    { id: 10, slug: "parque-nacional-da-restinga-de-jurubatiba", nome: "P.N. da Restinga de Jurubatiba", nome_completo: "Parque Nacional da Restinga de Jurubatiba", uf: "RJ", regiao: "Sudeste", lat: -22.3036, lng: -41.6956, hectares: "14.919 ha", responsavel: "Letícia Quaresma" },
    { id: 11, slug: "parque-nacional-da-serra-da-bocaina", nome: "P.N. da Serra da Bocaina", nome_completo: "Parque Nacional da Serra da Bocaina", uf: "SP/RJ", regiao: "Sudeste", lat: -22.6461, lng: -44.5786, hectares: "106.564 ha", responsavel: "Letícia Quaresma" },
    { id: 12, slug: "parque-nacional-da-serra-da-bodoquena", nome: "P.N. da Serra da Bodoquena", nome_completo: "Parque Nacional da Serra da Bodoquena", uf: "MS", regiao: "Centro-Oeste", lat: -21.1231, lng: -56.5006, hectares: "77.021 ha", responsavel: "Letícia Quaresma" },
    { id: 13, slug: "parque-nacional-da-serra-da-canastra", nome: "P.N. da Serra da Canastra", nome_completo: "Parque Nacional da Serra da Canastra", uf: "MG", regiao: "Sudeste", lat: -20.2606, lng: -46.41, hectares: "197.810 ha", responsavel: "Kamily" },
    { id: 14, slug: "parque-nacional-da-serra-da-capivara", nome: "P.N. da Serra da Capivara", nome_completo: "Parque Nacional da Serra da Capivara", uf: "PI", regiao: "Nordeste", lat: -8.8364, lng: -42.5553, hectares: "129.139 ha", responsavel: "Kamily" },
    { id: 15, slug: "parque-nacional-serra-da-cutia", nome: "P.N. Serra da Cutia", nome_completo: "Parque Nacional Serra da Cutia", uf: "RO", regiao: "Norte", lat: -10.7697, lng: -65.3211, hectares: "283.612 ha", responsavel: "Letícia Quaresma" },
    { id: 16, slug: "parque-nacional-da-serra-das-confusoes", nome: "P.N. da Serra das Confusões", nome_completo: "Parque Nacional da Serra das Confusões", uf: "PI", regiao: "Nordeste", lat: -9.2817, lng: -43.3331, hectares: "916.155 ha", responsavel: "Letícia Quaresma" },
    { id: 17, slug: "parque-nacional-da-serra-das-lontras", nome: "P.N. da Serra das Lontras", nome_completo: "Parque Nacional da Serra das Lontras", uf: "BA", regiao: "Nordeste", lat: -14.7978, lng: -39.0372, hectares: "11.344 ha", responsavel: "Letícia Quaresma" },
    { id: 18, slug: "parque-nacional-da-serra-do-cipo", nome: "P.N. da Serra do Cipó", nome_completo: "Parque Nacional da Serra do Cipó", uf: "MG", regiao: "Sudeste", lat: -19.3, lng: -43.6, hectares: "31.623 ha", responsavel: "Kamily" },
    { id: 19, slug: "parque-nacional-da-serra-do-divisor", nome: "P.N. da Serra do Divisor", nome_completo: "Parque Nacional da Serra do Divisor", uf: "AC", regiao: "Norte", lat: -7.6214, lng: -72.67, hectares: "837.554 ha", responsavel: "Letícia Quaresma" },
    { id: 20, slug: "parque-nacional-da-serra-do-gandarela", nome: "P.N. da Serra do Gandarela", nome_completo: "Parque Nacional da Serra do Gandarela", uf: "MG", regiao: "Sudeste", lat: -20.0, lng: -43.6, hectares: "31.270 ha", responsavel: "Letícia Quaresma" },
    { id: 21, slug: "parque-nacional-da-serra-do-itajai", nome: "P.N. da Serra do Itajaí", nome_completo: "Parque Nacional da Serra do Itajaí", uf: "SC", regiao: "Sul", lat: -26.9167, lng: -49.0667, hectares: "57.374 ha", responsavel: "Clara Bomfim" },
    { id: 22, slug: "parque-nacional-da-serra-do-pardo", nome: "P.N. da Serra do Pardo", nome_completo: "Parque Nacional da Serra do Pardo", uf: "PA", regiao: "Norte", lat: -5.7667, lng: -52.8333, hectares: "445.392 ha", responsavel: "Anaya Felix" },
    { id: 23, slug: "parque-nacional-da-serra-do-teixeira", nome: "P.N. da Serra do Teixeira", nome_completo: "Parque Nacional da Serra do Teixeira", uf: "PB", regiao: "Nordeste", lat: -7.2492, lng: -37.2497, hectares: "61.095 ha", responsavel: "Anaya Felix" },
    { id: 24, slug: "parque-nacional-da-serra-dos-orgaos", nome: "P.N. da Serra dos Órgãos", nome_completo: "Parque Nacional da Serra dos Órgãos", uf: "RJ", regiao: "Sudeste", lat: -22.4481, lng: -42.9831, hectares: "20.024 ha", responsavel: "Kamily" },
    { id: 25, slug: "parque-nacional-da-serra-geral", nome: "P.N. da Serra Geral", nome_completo: "Parque Nacional da Serra Geral", uf: "SC/RS", regiao: "Sul", lat: -29.1339, lng: -49.9944, hectares: "17.274 ha", responsavel: "Laura Nakasato" },
    { id: 26, slug: "parque-nacional-da-tijuca", nome: "P.N. da Tijuca", nome_completo: "Parque Nacional da Tijuca", uf: "RJ", regiao: "Sudeste", lat: -22.9583, lng: -43.25, hectares: "3.958 ha", responsavel: "Giovanna Aguiar" },
    { id: 27, slug: "parque-nacional-das-araucarias", nome: "P.N. das Araucárias", nome_completo: "Parque Nacional das Araucárias", uf: "SC", regiao: "Sul", lat: -26.4833, lng: -51.9833, hectares: "12.809 ha", responsavel: "Clara Bomfim" },
    { id: 28, slug: "parque-nacional-das-emas", nome: "P.N. das Emas", nome_completo: "Parque Nacional das Emas", uf: "GO", regiao: "Centro-Oeste", lat: -18.1064, lng: -52.9278, hectares: "132.787 ha", responsavel: "Laura Nakasato" },
    { id: 29, slug: "parque-nacional-das-nascentes-do-rio-parnaiba", nome: "P.N. das Nascentes do Rio Parnaíba", nome_completo: "Parque Nacional das Nascentes do Rio Parnaíba", uf: "MA/PI/BA/TO", regiao: "Nordeste", lat: -10.4428, lng: -45.1614, hectares: "749.848 ha", responsavel: "Clara Bomfim" },
    { id: 30, slug: "parque-nacional-das-sempre-vivas", nome: "P.N. das Sempre-Vivas", nome_completo: "Parque Nacional das Sempre-Vivas", uf: "MG", regiao: "Sudeste", lat: -18.2447, lng: -43.6, hectares: "124.154 ha", responsavel: "Clara Bomfim" },
    { id: 31, slug: "parque-nacional-de-anavilhanas", nome: "P.N. de Anavilhanas", nome_completo: "Parque Nacional de Anavilhanas", uf: "AM", regiao: "Norte", lat: -2.3947, lng: -60.9206, hectares: "350.469 ha", responsavel: "Laura Nakasato" },
    { id: 32, slug: "parque-nacional-de-aparados-da-serra", nome: "P.N. de Aparados da Serra", nome_completo: "Parque Nacional de Aparados da Serra", uf: "SC/RS", regiao: "Sul", lat: -29.1917, lng: -50.0975, hectares: "13.141 ha", responsavel: "Laura Nakasato" },
    { id: 33, slug: "parque-nacional-de-boa-nova", nome: "P.N. de Boa Nova", nome_completo: "Parque Nacional de Boa Nova", uf: "BA", regiao: "Nordeste", lat: -14.3628, lng: -40.2078, hectares: "12.065 ha", responsavel: "Kamily" },
    { id: 34, slug: "parque-nacional-de-brasilia", nome: "P.N. de Brasília", nome_completo: "Parque Nacional de Brasília", uf: "DF", regiao: "Centro-Oeste", lat: -15.7311, lng: -47.9228, hectares: "42.355 ha", responsavel: "Kamily" },
    { id: 35, slug: "parque-nacional-de-ilha-grande", nome: "P.N. de Ilha Grande", nome_completo: "Parque Nacional de Ilha Grande", uf: "MS/PR", regiao: "Sul", lat: -23.6975, lng: -54.0097, hectares: "78.875 ha", responsavel: "Laura Nakasato" },
    { id: 36, slug: "parque-nacional-de-itatiaia", nome: "P.N. de Itatiaia", nome_completo: "Parque Nacional de Itatiaia", uf: "RJ/MG", regiao: "Sudeste", lat: -22.4514, lng: -44.5903, hectares: "28.084 ha", responsavel: "Kamily" },
    { id: 37, slug: "parque-nacional-de-jericoacoara", nome: "P.N. de Jericoacoara", nome_completo: "Parque Nacional de Jericoacoara", uf: "CE", regiao: "Nordeste", lat: -2.7911, lng: -40.5064, hectares: "8.863 ha", responsavel: "Kamily" },
    { id: 38, slug: "parque-nacional-de-pacaas-novos", nome: "P.N. de Pacaás Novos", nome_completo: "Parque Nacional de Pacaás Novos", uf: "RO", regiao: "Norte", lat: -10.5833, lng: -63.6167, hectares: "764.801 ha", responsavel: "Clara Bomfim" },
    { id: 39, slug: "parque-nacional-de-saint-hilaire-lange", nome: "P.N. de Saint-Hilaire-Lange", nome_completo: "Parque Nacional de Saint-Hilaire-Lange", uf: "PR", regiao: "Sul", lat: -25.8167, lng: -48.5333, hectares: "24.500 ha", responsavel: "Clara Bomfim" },
    { id: 40, slug: "parque-nacional-de-sao-joaquim", nome: "P.N. de São Joaquim", nome_completo: "Parque Nacional de São Joaquim", uf: "SC", regiao: "Sul", lat: -28.1344, lng: -49.4797, hectares: "49.800 ha", responsavel: "Laura Nakasato" },
    { id: 41, slug: "parque-nacional-de-sete-cidades", nome: "P.N. de Sete Cidades", nome_completo: "Parque Nacional de Sete Cidades", uf: "PI", regiao: "Nordeste", lat: -4.1667, lng: -41.625, hectares: "6.221 ha", responsavel: "Giovanna Aguiar" },
    { id: 42, slug: "parque-nacional-de-ubajara", nome: "P.N. de Ubajara", nome_completo: "Parque Nacional de Ubajara", uf: "CE", regiao: "Nordeste", lat: -3.7664, lng: -40.8981, hectares: "6.288 ha", responsavel: "Giovanna Aguiar" },
    { id: 43, slug: "parque-nacional-do-descobrimento", nome: "P.N. do Descobrimento", nome_completo: "Parque Nacional do Descobrimento", uf: "BA", regiao: "Nordeste", lat: -17.3333, lng: -39.2167, hectares: "22.693 ha", responsavel: "Clara Bomfim" },
    { id: 44, slug: "parque-nacional-do-acari", nome: "P.N. do Acari", nome_completo: "Parque Nacional do Acari", uf: "AM", regiao: "Norte", lat: -6.2, lng: -59.0, hectares: "896.408 ha", responsavel: "Clara Bomfim" },
    { id: 45, slug: "parque-nacional-do-alto-cariri", nome: "P.N. do Alto Cariri", nome_completo: "Parque Nacional do Alto Cariri", uf: "BA", regiao: "Nordeste", lat: -16.5833, lng: -40.0, hectares: "19.238 ha", responsavel: "Clara Bomfim" },
    { id: 46, slug: "parque-nacional-do-araguaia", nome: "P.N. do Araguaia", nome_completo: "Parque Nacional do Araguaia", uf: "TO", regiao: "Norte", lat: -10.5167, lng: -49.9333, hectares: "555.517 ha", responsavel: "Giovanna Aguiar" },
    { id: 47, slug: "parque-nacional-do-boqueirao-da-onca", nome: "P.N. do Boqueirão da Onça", nome_completo: "Parque Nacional do Boqueirão da Onça", uf: "BA", regiao: "Nordeste", lat: -9.4167, lng: -40.5, hectares: "347.557 ha", responsavel: "Clara Bomfim" },
    { id: 48, slug: "parque-nacional-do-cabo-orange", nome: "P.N. do Cabo Orange", nome_completo: "Parque Nacional do Cabo Orange", uf: "AP", regiao: "Norte", lat: 3.8333, lng: -51.8333, hectares: "619.000 ha", responsavel: "Clara Bomfim" },
    { id: 49, slug: "parque-nacional-do-caparao", nome: "P.N. do Caparaó", nome_completo: "Parque Nacional do Caparaó", uf: "MG/ES", regiao: "Sudeste", lat: -20.4, lng: -41.8333, hectares: "31.853 ha", responsavel: "Kamily" },
    { id: 50, slug: "parque-nacional-do-catimbau", nome: "P.N. do Catimbau", nome_completo: "Parque Nacional do Catimbau", uf: "PE", regiao: "Nordeste", lat: -8.6167, lng: -37.15, hectares: "62.294 ha", responsavel: "Clara Bomfim" },
    { id: 51, slug: "parque-nacional-do-iguacu", nome: "P.N. do Iguaçu", nome_completo: "Parque Nacional do Iguaçu", uf: "PR", regiao: "Sul", lat: -25.6122, lng: -54.4781, hectares: "185.262 ha", responsavel: "Kamily" },
    { id: 52, slug: "parque-nacional-do-jamanxim", nome: "P.N. do Jamanxim", nome_completo: "Parque Nacional do Jamanxim", uf: "PA", regiao: "Norte", lat: -4.2761, lng: -55.9819, hectares: "909.970 ha", responsavel: "Anaya Felix" },
    { id: 53, slug: "parque-nacional-do-jau", nome: "P.N. do Jaú", nome_completo: "Parque Nacional do Jaú", uf: "AM", regiao: "Norte", lat: -2.2536, lng: -62.6339, hectares: "2.272.000 ha", responsavel: "Laura Nakasato" },
    { id: 54, slug: "parque-nacional-do-juruena", nome: "P.N. do Juruena", nome_completo: "Parque Nacional do Juruena", uf: "MT/AM", regiao: "Centro-Oeste", lat: -9.8761, lng: -56.0861, hectares: "1.958.203 ha", responsavel: "Anaya Felix" },
    { id: 55, slug: "parque-nacional-e-historico-do-monte-pascoal", nome: "P.N. e Histórico do Monte Pascoal", nome_completo: "Parque Nacional e Histórico do Monte Pascoal", uf: "BA", regiao: "Nordeste", lat: -16.8642, lng: -39.2708, hectares: "22.240 ha", responsavel: "Laura Nakasato" },
    { id: 56, slug: "parque-nacional-do-monte-roraima", nome: "P.N. do Monte Roraima", nome_completo: "Parque Nacional do Monte Roraima", uf: "RR", regiao: "Norte", lat: 5.19, lng: -60.7603, hectares: "116.000 ha", responsavel: "Giovanna Aguiar" },
    { id: 57, slug: "parque-nacional-do-pantanal-matogrossense", nome: "P.N. do Pantanal Matogrossense", nome_completo: "Parque Nacional do Pantanal Matogrossense", uf: "MT", regiao: "Centro-Oeste", lat: -17.6903, lng: -57.4767, hectares: "135.606 ha", responsavel: "Laura Nakasato" },
    { id: 58, slug: "parque-nacional-do-pau-brasil", nome: "P.N. do Pau Brasil", nome_completo: "Parque Nacional do Pau Brasil", uf: "BA", regiao: "Nordeste", lat: -16.4975, lng: -39.2811, hectares: "19.027 ha", responsavel: "Laura Nakasato" },
    { id: 59, slug: "parque-nacional-do-pico-da-neblina", nome: "P.N. do Pico da Neblina", nome_completo: "Parque Nacional do Pico da Neblina", uf: "AM", regiao: "Norte", lat: 0.8072, lng: -66.0042, hectares: "2.252.616 ha", responsavel: "Laura Nakasato" },
    { id: 60, slug: "parque-nacional-do-rio-novo", nome: "P.N. do Rio Novo", nome_completo: "Parque Nacional do Rio Novo", uf: "AM", regiao: "Norte", lat: -4.3022, lng: -56.8783, hectares: "538.157 ha", responsavel: "Giovanna Aguiar" },
    { id: 61, slug: "parque-nacional-do-superagui", nome: "P.N. do Superagui", nome_completo: "Parque Nacional do Superagui", uf: "PR", regiao: "Sul", lat: -25.3314, lng: -48.1558, hectares: "33.860 ha", responsavel: "Laura Nakasato" },
    { id: 62, slug: "parque-nacional-do-virua", nome: "P.N. do Viruá", nome_completo: "Parque Nacional do Viruá", uf: "RR", regiao: "Norte", lat: 1.8167, lng: -61.1167, hectares: "214.950 ha", responsavel: "Anaya Felix" },
    { id: 63, slug: "parque-nacional-campos-amazonicos", nome: "P.N. Campos Amazônicos", nome_completo: "Parque Nacional Campos Amazônicos", uf: "RO/AM/MT", regiao: "Norte", lat: -8.4167, lng: -61.6667, hectares: "961.317 ha", responsavel: "Giovanna Aguiar" },
    { id: 64, slug: "parque-nacional-dos-campos-ferruginosos", nome: "P.N. dos Campos Ferruginosos", nome_completo: "Parque Nacional dos Campos Ferruginosos", uf: "PA", regiao: "Norte", lat: -6.0667, lng: -49.9, hectares: "79.029 ha", responsavel: "Anaya Felix" },
    { id: 65, slug: "parque-nacional-dos-campos-gerais", nome: "P.N. dos Campos Gerais", nome_completo: "Parque Nacional dos Campos Gerais", uf: "PR", regiao: "Sul", lat: -25.095, lng: -50.1619, hectares: "21.298 ha", responsavel: "Anaya Felix" },
    { id: 66, slug: "parque-nacional-dos-lencois-maranhenses", nome: "P.N. dos Lençóis Maranhenses", nome_completo: "Parque Nacional dos Lençóis Maranhenses", uf: "MA", regiao: "Nordeste", lat: -2.7486, lng: -42.8267, hectares: "156.584 ha", responsavel: "Kamily" },
    { id: 67, slug: "parque-nacional-grande-sertao-veredas", nome: "P.N. Grande Sertão Veredas", nome_completo: "Parque Nacional Grande Sertão Veredas", uf: "MG/BA", regiao: "Sudeste", lat: -15.1, lng: -45.8164, hectares: "230.853 ha", responsavel: "Giovanna Aguiar" },
    { id: 68, slug: "parque-nacional-guaricana", nome: "P.N. Guaricana", nome_completo: "Parque Nacional Guaricana", uf: "PR", regiao: "Sul", lat: -25.5333, lng: -49.2, hectares: "49.286 ha", responsavel: "Anaya Felix" },
    { id: 69, slug: "parque-nacional-mapinguari", nome: "P.N. Mapinguari", nome_completo: "Parque Nacional Mapinguari", uf: "RO/AM", regiao: "Norte", lat: -8.7011, lng: -64.3303, hectares: "1.776.914 ha", responsavel: "Giovanna Aguiar" },
    { id: 70, slug: "parque-nacional-marinho-das-ilhas-dos-currais", nome: "P.N. Marinho das Ilhas dos Currais", nome_completo: "Parque Nacional Marinho das Ilhas dos Currais", uf: "PR", regiao: "Sul", lat: -25.8167, lng: -48.5333, hectares: "1.359 ha", responsavel: "Anaya Felix" },
    { id: 71, slug: "parque-nacional-marinho-de-fernando-de-noronha", nome: "P.N. Marinho de Fernando de Noronha", nome_completo: "Parque Nacional Marinho de Fernando de Noronha", uf: "PE", regiao: "Nordeste", lat: -3.8517, lng: -32.4425, hectares: "10.927 ha", responsavel: "Giovanna Aguiar" },
    { id: 72, slug: "parque-nacional-marinho-dos-abrolhos", nome: "P.N. Marinho dos Abrolhos", nome_completo: "Parque Nacional Marinho dos Abrolhos", uf: "BA", regiao: "Nordeste", lat: -17.7833, lng: -38.8167, hectares: "87.943 ha", responsavel: "Laura Nakasato" },
    { id: 73, slug: "parque-nacional-montanhas-do-tumucumaque", nome: "P.N. Montanhas do Tumucumaque", nome_completo: "Parque Nacional Montanhas do Tumucumaque", uf: "AP/PA", regiao: "Norte", lat: 0.0333, lng: -51.05, hectares: "3.865.188 ha", responsavel: "Anaya Felix" },
    { id: 74, slug: "parque-nacional-nascentes-do-lago-jari", nome: "P.N. Nascentes do Lago Jari", nome_completo: "Parque Nacional Nascentes do Lago Jari", uf: "AM", regiao: "Norte", lat: -7.5, lng: -63.0167, hectares: "808.604 ha", responsavel: "Anaya Felix" },
    { id: 75, slug: "parque-nacional-serra-da-mocidade", nome: "P.N. Serra da Mocidade", nome_completo: "Parque Nacional Serra da Mocidade", uf: "RR", regiao: "Norte", lat: 1.1492, lng: -61.8875, hectares: "376.812 ha", responsavel: "Giovanna Aguiar" },
    { id: 76, slug: "parque-nacional-serra-de-itabaiana", nome: "P.N. Serra de Itabaiana", nome_completo: "Parque Nacional Serra de Itabaiana", uf: "SE", regiao: "Nordeste", lat: -10.4, lng: -37.4, hectares: "8.024 ha", responsavel: "Anaya Felix" }
];

// Atalhos úteis para as outras páginas (parque.html, forum.html)
export function buscarParquePorId(id) {
    return parques.find((p) => p.id === Number(id)) || null;
}

export function buscarParquePorSlug(slug) {
    return parques.find((p) => p.slug === slug) || null;
}

export default parques;
