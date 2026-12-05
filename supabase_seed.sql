-- =====================================================================
-- supabase_seed.sql
-- Dados iniciais — Parques Nacionais Interculturais (UFABC)
--
-- COMO USAR:
--   Rode o `supabase_schema.sql` PRIMEIRO. Depois cole este arquivo
--   no SQL Editor do Supabase e clique em Run.
--
-- Conteudo:
--   * 76 parques nacionais (dados reais do projeto)
--   * 24 postagens de exemplo (MOCK do Ning — dados ficticios)
--   * 17 comentarios de exemplo (MOCK)
--
-- ATENCAO: autores, textos e comentarios das postagens sao FICTICIOS,
-- criados apenas para testar a interface. Nenhum texto real da
-- comunidade Ning foi copiado. Na migracao de verdade, apague as
-- linhas com origem = 'ning_mock' e insira o conteudo real.
--
-- Pode rodar mais de uma vez: usa ON CONFLICT DO UPDATE / DO NOTHING.
-- =====================================================================


-- ---------------------------------------------------------------------
-- 1. PARQUES
-- ---------------------------------------------------------------------
insert into public.parques
    (id, slug, nome, nome_completo, uf, regiao, lat, lng, hectares, hectares_num, responsavel)
values
    (1, 'parque-nacional-do-albardao', 'P.N. do Albardão', 'Parque Nacional do Albardão', 'RS', 'Sul', -33.2025, -52.7061, '1.004.480 ha', 1004480, 'Letícia Quaresma'),
    (2, 'parque-nacional-cavernas-do-peruacu', 'P.N. Cavernas do Peruaçu', 'Parque Nacional Cavernas do Peruaçu', 'MG', 'Sudeste', -15.1778, -44.3739, '56.448 ha', 56448, 'Giovanna Aguiar'),
    (3, 'parque-nacional-da-amazonia', 'P.N. da Amazônia', 'Parque Nacional da Amazônia', 'AM', 'Norte', -4.2772, -55.9942, '1.066.288 ha', 1066288, 'Letícia Quaresma'),
    (4, 'parque-nacional-da-chapada-das-mesas', 'P.N. da Chapada das Mesas', 'Parque Nacional da Chapada das Mesas', 'MA', 'Nordeste', -7.3336, -47.4614, '159.951 ha', 159951, 'Letícia Quaresma'),
    (5, 'parque-nacional-da-chapada-diamantina', 'P.N. da Chapada Diamantina', 'Parque Nacional da Chapada Diamantina', 'BA', 'Nordeste', -12.5625, -41.3889, '152.141 ha', 152141, 'Kamily'),
    (6, 'parque-nacional-da-chapada-dos-guimaraes', 'P.N. da Chapada dos Guimarães', 'Parque Nacional da Chapada dos Guimarães', 'MT', 'Centro-Oeste', -15.4089, -55.8322, '32.647 ha', 32647, 'Letícia Quaresma'),
    (7, 'parque-nacional-da-chapada-dos-veadeiros', 'P.N. da Chapada dos Veadeiros', 'Parque Nacional da Chapada dos Veadeiros', 'GO', 'Centro-Oeste', -14.1681, -47.8167, '240.611 ha', 240611, 'Kamily'),
    (8, 'parque-nacional-da-furna-feia', 'P.N. da Furna Feia', 'Parque Nacional da Furna Feia', 'RN', 'Nordeste', -5.1956, -37.3364, '8.494 ha', 8494, 'Letícia Quaresma'),
    (9, 'parque-nacional-da-lagoa-do-peixe', 'P.N. da Lagoa do Peixe', 'Parque Nacional da Lagoa do Peixe', 'RS', 'Sul', -31.3167, -51.0167, '36.722 ha', 36722, 'Giovanna Aguiar'),
    (10, 'parque-nacional-da-restinga-de-jurubatiba', 'P.N. da Restinga de Jurubatiba', 'Parque Nacional da Restinga de Jurubatiba', 'RJ', 'Sudeste', -22.3036, -41.6956, '14.919 ha', 14919, 'Letícia Quaresma'),
    (11, 'parque-nacional-da-serra-da-bocaina', 'P.N. da Serra da Bocaina', 'Parque Nacional da Serra da Bocaina', 'SP/RJ', 'Sudeste', -22.6461, -44.5786, '106.564 ha', 106564, 'Letícia Quaresma'),
    (12, 'parque-nacional-da-serra-da-bodoquena', 'P.N. da Serra da Bodoquena', 'Parque Nacional da Serra da Bodoquena', 'MS', 'Centro-Oeste', -21.1231, -56.5006, '77.021 ha', 77021, 'Letícia Quaresma'),
    (13, 'parque-nacional-da-serra-da-canastra', 'P.N. da Serra da Canastra', 'Parque Nacional da Serra da Canastra', 'MG', 'Sudeste', -20.2606, -46.41, '197.810 ha', 197810, 'Kamily'),
    (14, 'parque-nacional-da-serra-da-capivara', 'P.N. da Serra da Capivara', 'Parque Nacional da Serra da Capivara', 'PI', 'Nordeste', -8.8364, -42.5553, '129.139 ha', 129139, 'Kamily'),
    (15, 'parque-nacional-serra-da-cutia', 'P.N. Serra da Cutia', 'Parque Nacional Serra da Cutia', 'RO', 'Norte', -10.7697, -65.3211, '283.612 ha', 283612, 'Letícia Quaresma'),
    (16, 'parque-nacional-da-serra-das-confusoes', 'P.N. da Serra das Confusões', 'Parque Nacional da Serra das Confusões', 'PI', 'Nordeste', -9.2817, -43.3331, '916.155 ha', 916155, 'Letícia Quaresma'),
    (17, 'parque-nacional-da-serra-das-lontras', 'P.N. da Serra das Lontras', 'Parque Nacional da Serra das Lontras', 'BA', 'Nordeste', -14.7978, -39.0372, '11.344 ha', 11344, 'Letícia Quaresma'),
    (18, 'parque-nacional-da-serra-do-cipo', 'P.N. da Serra do Cipó', 'Parque Nacional da Serra do Cipó', 'MG', 'Sudeste', -19.3, -43.6, '31.623 ha', 31623, 'Kamily'),
    (19, 'parque-nacional-da-serra-do-divisor', 'P.N. da Serra do Divisor', 'Parque Nacional da Serra do Divisor', 'AC', 'Norte', -7.6214, -72.67, '837.554 ha', 837554, 'Letícia Quaresma'),
    (20, 'parque-nacional-da-serra-do-gandarela', 'P.N. da Serra do Gandarela', 'Parque Nacional da Serra do Gandarela', 'MG', 'Sudeste', -20.0, -43.6, '31.270 ha', 31270, 'Letícia Quaresma'),
    (21, 'parque-nacional-da-serra-do-itajai', 'P.N. da Serra do Itajaí', 'Parque Nacional da Serra do Itajaí', 'SC', 'Sul', -26.9167, -49.0667, '57.374 ha', 57374, 'Clara Bomfim'),
    (22, 'parque-nacional-da-serra-do-pardo', 'P.N. da Serra do Pardo', 'Parque Nacional da Serra do Pardo', 'PA', 'Norte', -5.7667, -52.8333, '445.392 ha', 445392, 'Anaya Felix'),
    (23, 'parque-nacional-da-serra-do-teixeira', 'P.N. da Serra do Teixeira', 'Parque Nacional da Serra do Teixeira', 'PB', 'Nordeste', -7.2492, -37.2497, '61.095 ha', 61095, 'Anaya Felix'),
    (24, 'parque-nacional-da-serra-dos-orgaos', 'P.N. da Serra dos Órgãos', 'Parque Nacional da Serra dos Órgãos', 'RJ', 'Sudeste', -22.4481, -42.9831, '20.024 ha', 20024, 'Kamily'),
    (25, 'parque-nacional-da-serra-geral', 'P.N. da Serra Geral', 'Parque Nacional da Serra Geral', 'SC/RS', 'Sul', -29.1339, -49.9944, '17.274 ha', 17274, 'Laura Nakasato'),
    (26, 'parque-nacional-da-tijuca', 'P.N. da Tijuca', 'Parque Nacional da Tijuca', 'RJ', 'Sudeste', -22.9583, -43.25, '3.958 ha', 3958, 'Giovanna Aguiar'),
    (27, 'parque-nacional-das-araucarias', 'P.N. das Araucárias', 'Parque Nacional das Araucárias', 'SC', 'Sul', -26.4833, -51.9833, '12.809 ha', 12809, 'Clara Bomfim'),
    (28, 'parque-nacional-das-emas', 'P.N. das Emas', 'Parque Nacional das Emas', 'GO', 'Centro-Oeste', -18.1064, -52.9278, '132.787 ha', 132787, 'Laura Nakasato'),
    (29, 'parque-nacional-das-nascentes-do-rio-parnaiba', 'P.N. das Nascentes do Rio Parnaíba', 'Parque Nacional das Nascentes do Rio Parnaíba', 'MA/PI/BA/TO', 'Nordeste', -10.4428, -45.1614, '749.848 ha', 749848, 'Clara Bomfim'),
    (30, 'parque-nacional-das-sempre-vivas', 'P.N. das Sempre-Vivas', 'Parque Nacional das Sempre-Vivas', 'MG', 'Sudeste', -18.2447, -43.6, '124.154 ha', 124154, 'Clara Bomfim'),
    (31, 'parque-nacional-de-anavilhanas', 'P.N. de Anavilhanas', 'Parque Nacional de Anavilhanas', 'AM', 'Norte', -2.3947, -60.9206, '350.469 ha', 350469, 'Laura Nakasato'),
    (32, 'parque-nacional-de-aparados-da-serra', 'P.N. de Aparados da Serra', 'Parque Nacional de Aparados da Serra', 'SC/RS', 'Sul', -29.1917, -50.0975, '13.141 ha', 13141, 'Laura Nakasato'),
    (33, 'parque-nacional-de-boa-nova', 'P.N. de Boa Nova', 'Parque Nacional de Boa Nova', 'BA', 'Nordeste', -14.3628, -40.2078, '12.065 ha', 12065, 'Kamily'),
    (34, 'parque-nacional-de-brasilia', 'P.N. de Brasília', 'Parque Nacional de Brasília', 'DF', 'Centro-Oeste', -15.7311, -47.9228, '42.355 ha', 42355, 'Kamily'),
    (35, 'parque-nacional-de-ilha-grande', 'P.N. de Ilha Grande', 'Parque Nacional de Ilha Grande', 'MS/PR', 'Sul', -23.6975, -54.0097, '78.875 ha', 78875, 'Laura Nakasato'),
    (36, 'parque-nacional-de-itatiaia', 'P.N. de Itatiaia', 'Parque Nacional de Itatiaia', 'RJ/MG', 'Sudeste', -22.4514, -44.5903, '28.084 ha', 28084, 'Kamily'),
    (37, 'parque-nacional-de-jericoacoara', 'P.N. de Jericoacoara', 'Parque Nacional de Jericoacoara', 'CE', 'Nordeste', -2.7911, -40.5064, '8.863 ha', 8863, 'Kamily'),
    (38, 'parque-nacional-de-pacaas-novos', 'P.N. de Pacaás Novos', 'Parque Nacional de Pacaás Novos', 'RO', 'Norte', -10.5833, -63.6167, '764.801 ha', 764801, 'Clara Bomfim'),
    (39, 'parque-nacional-de-saint-hilaire-lange', 'P.N. de Saint-Hilaire-Lange', 'Parque Nacional de Saint-Hilaire-Lange', 'PR', 'Sul', -25.8167, -48.5333, '24.500 ha', 24500, 'Clara Bomfim'),
    (40, 'parque-nacional-de-sao-joaquim', 'P.N. de São Joaquim', 'Parque Nacional de São Joaquim', 'SC', 'Sul', -28.1344, -49.4797, '49.800 ha', 49800, 'Laura Nakasato'),
    (41, 'parque-nacional-de-sete-cidades', 'P.N. de Sete Cidades', 'Parque Nacional de Sete Cidades', 'PI', 'Nordeste', -4.1667, -41.625, '6.221 ha', 6221, 'Giovanna Aguiar'),
    (42, 'parque-nacional-de-ubajara', 'P.N. de Ubajara', 'Parque Nacional de Ubajara', 'CE', 'Nordeste', -3.7664, -40.8981, '6.288 ha', 6288, 'Giovanna Aguiar'),
    (43, 'parque-nacional-do-descobrimento', 'P.N. do Descobrimento', 'Parque Nacional do Descobrimento', 'BA', 'Nordeste', -17.3333, -39.2167, '22.693 ha', 22693, 'Clara Bomfim'),
    (44, 'parque-nacional-do-acari', 'P.N. do Acari', 'Parque Nacional do Acari', 'AM', 'Norte', -6.2, -59.0, '896.408 ha', 896408, 'Clara Bomfim'),
    (45, 'parque-nacional-do-alto-cariri', 'P.N. do Alto Cariri', 'Parque Nacional do Alto Cariri', 'BA', 'Nordeste', -16.5833, -40.0, '19.238 ha', 19238, 'Clara Bomfim'),
    (46, 'parque-nacional-do-araguaia', 'P.N. do Araguaia', 'Parque Nacional do Araguaia', 'TO', 'Norte', -10.5167, -49.9333, '555.517 ha', 555517, 'Giovanna Aguiar'),
    (47, 'parque-nacional-do-boqueirao-da-onca', 'P.N. do Boqueirão da Onça', 'Parque Nacional do Boqueirão da Onça', 'BA', 'Nordeste', -9.4167, -40.5, '347.557 ha', 347557, 'Clara Bomfim'),
    (48, 'parque-nacional-do-cabo-orange', 'P.N. do Cabo Orange', 'Parque Nacional do Cabo Orange', 'AP', 'Norte', 3.8333, -51.8333, '619.000 ha', 619000, 'Clara Bomfim'),
    (49, 'parque-nacional-do-caparao', 'P.N. do Caparaó', 'Parque Nacional do Caparaó', 'MG/ES', 'Sudeste', -20.4, -41.8333, '31.853 ha', 31853, 'Kamily'),
    (50, 'parque-nacional-do-catimbau', 'P.N. do Catimbau', 'Parque Nacional do Catimbau', 'PE', 'Nordeste', -8.6167, -37.15, '62.294 ha', 62294, 'Clara Bomfim'),
    (51, 'parque-nacional-do-iguacu', 'P.N. do Iguaçu', 'Parque Nacional do Iguaçu', 'PR', 'Sul', -25.6122, -54.4781, '185.262 ha', 185262, 'Kamily'),
    (52, 'parque-nacional-do-jamanxim', 'P.N. do Jamanxim', 'Parque Nacional do Jamanxim', 'PA', 'Norte', -4.2761, -55.9819, '909.970 ha', 909970, 'Anaya Felix'),
    (53, 'parque-nacional-do-jau', 'P.N. do Jaú', 'Parque Nacional do Jaú', 'AM', 'Norte', -2.2536, -62.6339, '2.272.000 ha', 2272000, 'Laura Nakasato'),
    (54, 'parque-nacional-do-juruena', 'P.N. do Juruena', 'Parque Nacional do Juruena', 'MT/AM', 'Centro-Oeste', -9.8761, -56.0861, '1.958.203 ha', 1958203, 'Anaya Felix'),
    (55, 'parque-nacional-e-historico-do-monte-pascoal', 'P.N. e Histórico do Monte Pascoal', 'Parque Nacional e Histórico do Monte Pascoal', 'BA', 'Nordeste', -16.8642, -39.2708, '22.240 ha', 22240, 'Laura Nakasato'),
    (56, 'parque-nacional-do-monte-roraima', 'P.N. do Monte Roraima', 'Parque Nacional do Monte Roraima', 'RR', 'Norte', 5.19, -60.7603, '116.000 ha', 116000, 'Giovanna Aguiar'),
    (57, 'parque-nacional-do-pantanal-matogrossense', 'P.N. do Pantanal Matogrossense', 'Parque Nacional do Pantanal Matogrossense', 'MT', 'Centro-Oeste', -17.6903, -57.4767, '135.606 ha', 135606, 'Laura Nakasato'),
    (58, 'parque-nacional-do-pau-brasil', 'P.N. do Pau Brasil', 'Parque Nacional do Pau Brasil', 'BA', 'Nordeste', -16.4975, -39.2811, '19.027 ha', 19027, 'Laura Nakasato'),
    (59, 'parque-nacional-do-pico-da-neblina', 'P.N. do Pico da Neblina', 'Parque Nacional do Pico da Neblina', 'AM', 'Norte', 0.8072, -66.0042, '2.252.616 ha', 2252616, 'Laura Nakasato'),
    (60, 'parque-nacional-do-rio-novo', 'P.N. do Rio Novo', 'Parque Nacional do Rio Novo', 'AM', 'Norte', -4.3022, -56.8783, '538.157 ha', 538157, 'Giovanna Aguiar'),
    (61, 'parque-nacional-do-superagui', 'P.N. do Superagui', 'Parque Nacional do Superagui', 'PR', 'Sul', -25.3314, -48.1558, '33.860 ha', 33860, 'Laura Nakasato'),
    (62, 'parque-nacional-do-virua', 'P.N. do Viruá', 'Parque Nacional do Viruá', 'RR', 'Norte', 1.8167, -61.1167, '214.950 ha', 214950, 'Anaya Felix'),
    (63, 'parque-nacional-campos-amazonicos', 'P.N. Campos Amazônicos', 'Parque Nacional Campos Amazônicos', 'RO/AM/MT', 'Norte', -8.4167, -61.6667, '961.317 ha', 961317, 'Giovanna Aguiar'),
    (64, 'parque-nacional-dos-campos-ferruginosos', 'P.N. dos Campos Ferruginosos', 'Parque Nacional dos Campos Ferruginosos', 'PA', 'Norte', -6.0667, -49.9, '79.029 ha', 79029, 'Anaya Felix'),
    (65, 'parque-nacional-dos-campos-gerais', 'P.N. dos Campos Gerais', 'Parque Nacional dos Campos Gerais', 'PR', 'Sul', -25.095, -50.1619, '21.298 ha', 21298, 'Anaya Felix'),
    (66, 'parque-nacional-dos-lencois-maranhenses', 'P.N. dos Lençóis Maranhenses', 'Parque Nacional dos Lençóis Maranhenses', 'MA', 'Nordeste', -2.7486, -42.8267, '156.584 ha', 156584, 'Kamily'),
    (67, 'parque-nacional-grande-sertao-veredas', 'P.N. Grande Sertão Veredas', 'Parque Nacional Grande Sertão Veredas', 'MG/BA', 'Sudeste', -15.1, -45.8164, '230.853 ha', 230853, 'Giovanna Aguiar'),
    (68, 'parque-nacional-guaricana', 'P.N. Guaricana', 'Parque Nacional Guaricana', 'PR', 'Sul', -25.5333, -49.2, '49.286 ha', 49286, 'Anaya Felix'),
    (69, 'parque-nacional-mapinguari', 'P.N. Mapinguari', 'Parque Nacional Mapinguari', 'RO/AM', 'Norte', -8.7011, -64.3303, '1.776.914 ha', 1776914, 'Giovanna Aguiar'),
    (70, 'parque-nacional-marinho-das-ilhas-dos-currais', 'P.N. Marinho das Ilhas dos Currais', 'Parque Nacional Marinho das Ilhas dos Currais', 'PR', 'Sul', -25.8167, -48.5333, '1.359 ha', 1359, 'Anaya Felix'),
    (71, 'parque-nacional-marinho-de-fernando-de-noronha', 'P.N. Marinho de Fernando de Noronha', 'Parque Nacional Marinho de Fernando de Noronha', 'PE', 'Nordeste', -3.8517, -32.4425, '10.927 ha', 10927, 'Giovanna Aguiar'),
    (72, 'parque-nacional-marinho-dos-abrolhos', 'P.N. Marinho dos Abrolhos', 'Parque Nacional Marinho dos Abrolhos', 'BA', 'Nordeste', -17.7833, -38.8167, '87.943 ha', 87943, 'Laura Nakasato'),
    (73, 'parque-nacional-montanhas-do-tumucumaque', 'P.N. Montanhas do Tumucumaque', 'Parque Nacional Montanhas do Tumucumaque', 'AP/PA', 'Norte', 0.0333, -51.05, '3.865.188 ha', 3865188, 'Anaya Felix'),
    (74, 'parque-nacional-nascentes-do-lago-jari', 'P.N. Nascentes do Lago Jari', 'Parque Nacional Nascentes do Lago Jari', 'AM', 'Norte', -7.5, -63.0167, '808.604 ha', 808604, 'Anaya Felix'),
    (75, 'parque-nacional-serra-da-mocidade', 'P.N. Serra da Mocidade', 'Parque Nacional Serra da Mocidade', 'RR', 'Norte', 1.1492, -61.8875, '376.812 ha', 376812, 'Giovanna Aguiar'),
    (76, 'parque-nacional-serra-de-itabaiana', 'P.N. Serra de Itabaiana', 'Parque Nacional Serra de Itabaiana', 'SE', 'Nordeste', -10.4, -37.4, '8.024 ha', 8024, 'Anaya Felix')
on conflict (id) do update set
    slug          = excluded.slug,
    nome          = excluded.nome,
    nome_completo = excluded.nome_completo,
    uf            = excluded.uf,
    regiao        = excluded.regiao,
    lat           = excluded.lat,
    lng           = excluded.lng,
    hectares      = excluded.hectares,
    hectares_num  = excluded.hectares_num,
    responsavel   = excluded.responsavel;


-- ---------------------------------------------------------------------
-- 2. POSTAGENS (mock do Ning)
--    autor_id fica NULL porque esses autores ainda nao tem conta
--    no site; o nome fica em autor_nome.
-- ---------------------------------------------------------------------
insert into public.posts
    (id, parque_id, autor_id, autor_nome, autor_avatar, tipo, titulo, resumo,
     conteudo, tags, imagem_url, publicado_em, curtidas, origem, url_ning)
values
    (1, 69, null, 'Rafael Toledo Nunes', 'https://placehold.co/80x80/065f46/ffffff?text=RN', 'blog', 'O gigante silencioso: o Parque Nacional Mapinguari', 'Com quase 1,8 milhão de hectares entre Rondônia e Amazonas, o Mapinguari é um dos maiores parques do país e um dos menos visitados.', 'O Parque Nacional Mapinguari ocupa uma faixa de transição entre a floresta amazônica densa e os campos naturais do sul do Amazonas. Essa posição explica a variedade de ambientes encontrados em uma única unidade de conservação.

A criação do parque, em 2008, veio acompanhada de discussões sobre limites e sobreposição com áreas de ocupação antiga. Parte desse debate segue aberto e aparece nos planos de manejo mais recentes.

Para quem estuda políticas de conservação, o Mapinguari é um bom caso para entender a diferença entre proteger no papel e proteger na prática: a extensão enorme contrasta com a estrutura reduzida de fiscalização.', array['amazônia', 'conservação', 'rondônia']::text[], 'https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-mapinguari', '2026-11-28T19:40:00-03:00', 14, 'ning_mock', null),
    (2, 66, null, 'Juliana Prado Serra', 'https://placehold.co/80x80/065f46/ffffff?text=JS', 'blog', 'Lençóis Maranhenses: um deserto que depende da chuva', 'As lagoas que aparecem entre as dunas não são um detalhe de paisagem: elas estruturam a vida e o calendário de quem mora na região.', 'Os Lençóis Maranhenses costumam ser descritos como um deserto, mas a comparação engana. A região recebe chuvas abundantes em boa parte do ano, e é justamente essa água acumulada entre as dunas que forma as lagoas.

O ciclo das lagoas organiza a visitação, a pesca e o deslocamento entre povoados. Secar ou encher muda o que é possível fazer ali, e isso raramente aparece nos roteiros turísticos.

Pensar o parque a partir desse ciclo ajuda a entender por que o turismo precisa ser planejado em escala local, com participação de quem vive nas comunidades de dentro e do entorno.', array['maranhão', 'dunas', 'turismo']::text[], 'https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-dos-lencois-maranhenses', '2026-11-25T12:10:00-03:00', 21, 'ning_mock', null),
    (3, 54, null, 'Helena Duarte Campos', 'https://placehold.co/80x80/065f46/ffffff?text=HC', 'blog', 'Juruena: quase dois milhões de hectares de conversas inacabadas', 'O segundo maior parque nacional do Brasil carrega disputas sobre hidrelétricas, limites e presença de comunidades tradicionais.', 'Criado em 2006, o Parque Nacional do Juruena se estende por Mato Grosso e Amazonas e protege um trecho decisivo da bacia do rio Juruena.

A história do parque não se separa dos projetos de aproveitamento hidrelétrico previstos para a região. Cada proposta reabre a discussão sobre o que significa integridade territorial em uma área desse tamanho.

Também há moradores e usuários históricos dos rios que compõem o parque. Entender o Juruena exige ouvir essas presenças antes de tratar a área como vazio demográfico.', array['mato grosso', 'rios', 'comunidades tradicionais']::text[], 'https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-do-juruena', '2026-11-22T22:47:00-03:00', 9, 'ning_mock', null),
    (4, 11, null, 'Beatriz Okamoto', 'https://placehold.co/80x80/065f46/ffffff?text=BO', 'blog', 'Serra da Bocaina: biodiversidade entre dois estados', 'Entre São Paulo e Rio de Janeiro, o parque protege desde floresta de restinga até campos de altitude, em um dos trechos mais preservados da Mata Atlântica.', 'O Parque Nacional da Serra da Bocaina abrange uma variação de altitude incomum, do nível do mar até cerca de 2.000 metros. Esse gradiente sustenta comunidades vegetais bem distintas em poucos quilômetros.

A fauna registrada inclui espécies ameaçadas que dependem de áreas contínuas de floresta, o que torna a conexão com outras unidades de conservação da serra do Mar um ponto central do manejo.

A proximidade com grandes centros urbanos é ao mesmo tempo oportunidade e pressão: facilita a visitação e a pesquisa, mas aumenta a ocupação irregular nas bordas.', array['mata atlântica', 'biodiversidade', 'são paulo', 'rio de janeiro']::text[], 'https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-da-serra-da-bocaina', '2026-11-20T16:29:00-03:00', 17, 'ning_mock', null),
    (5, 63, null, 'Gustavo Ferraz Lima', 'https://placehold.co/80x80/065f46/ffffff?text=GL', 'artigo', 'Campos Amazônicos: quando o cerrado aparece no meio da floresta', 'Os campos naturais dentro da Amazônia são uma herança climática antiga e ajudam a explicar a distribuição atual de espécies na região.', 'O Parque Nacional dos Campos Amazônicos protege manchas de vegetação aberta cercadas por floresta densa. Essas áreas são interpretadas como remanescentes de períodos mais secos do passado geológico.

Para a biogeografia, os campos funcionam como ilhas: abrigam espécies típicas de ambientes abertos isoladas há milhares de anos, em um contexto hoje dominado pela floresta.

Esse mosaico impõe desafios de manejo, porque fogo e regeneração se comportam de forma diferente em cada ambiente dentro da mesma unidade.', array['cerrado', 'amazônia', 'biogeografia']::text[], 'https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-campos-amazonicos', '2026-11-18T10:05:00-03:00', 12, 'ning_mock', null),
    (6, 60, null, 'Rafael Toledo Nunes', 'https://placehold.co/80x80/065f46/ffffff?text=RN', 'blog', 'Rio Novo: o parque que quase ninguém mapeia', 'Criado em 2006 no oeste do Pará, o parque tem pouca infraestrutura e aparece raramente em levantamentos de visitação.', 'O Parque Nacional do Rio Novo integra o chamado mosaico da BR-163, um conjunto de unidades criadas para conter o desmatamento associado à abertura e pavimentação da rodovia.

A ausência de estrutura de visitação faz com que o parque seja conhecido sobretudo por imagens de satélite e por relatórios técnicos, e não por relatos de campo.

Isso cria um problema concreto de divulgação: o que não é visto tende a não ser defendido quando os limites da unidade entram em discussão.', array['pará', 'br-163', 'desmatamento']::text[], 'https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-do-rio-novo', '2026-11-14T19:54:00-03:00', 8, 'ning_mock', null),
    (7, 25, null, 'Thiago Rocha Albuquerque', 'https://placehold.co/80x80/065f46/ffffff?text=TA', 'blog', 'Serra Geral: o cânion visto de baixo', 'O Cânion Fortaleza concentra a visitação, mas o parque guarda trechos de mata de araucária pouco percorridos.', 'O Parque Nacional da Serra Geral faz par com Aparados da Serra e divide com ele a formação dos grandes cânions entre Santa Catarina e Rio Grande do Sul.

A maior parte dos visitantes chega pela portaria do Cânion Fortaleza, no alto da serra. A vista dali é o retrato mais conhecido da unidade.

Menos visitados, os trechos baixos preservam remanescentes de floresta com araucária e trechos de mata atlântica de encosta, importantes para a conectividade da região.', array['santa catarina', 'rio grande do sul', 'cânions', 'araucária']::text[], 'https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-da-serra-geral', '2026-11-09T10:53:00-03:00', 19, 'ning_mock', null),
    (8, 42, null, 'Mariana Lopes Figueiredo', 'https://placehold.co/80x80/065f46/ffffff?text=MF', 'blog', 'Ubajara: cavernas, mirantes e um parque pequeno em área, grande em uso', 'Com pouco mais de 6 mil hectares, o parque recebe visitação constante e funciona como referência de educação ambiental no Ceará.', 'O Parque Nacional de Ubajara protege um trecho de serra úmida cercado pela caatinga, situação conhecida como brejo de altitude.

A caverna que dá nome ao parque é o principal atrativo e organiza boa parte da visitação, feita com acompanhamento e horários controlados.

O tamanho reduzido exige atenção redobrada ao entorno: pequenas mudanças de uso do solo nas bordas afetam diretamente a área protegida.', array['ceará', 'caatinga', 'espeleologia', 'visitação']::text[], 'https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-de-ubajara', '2026-11-05T15:20:00-03:00', 11, 'ning_mock', null),
    (9, 5, null, 'Caio Monteiro Vilela', 'https://placehold.co/80x80/065f46/ffffff?text=CV', 'foto', 'Registros de campo: Chapada Diamantina em outubro', 'Sequência de fotos feitas durante saída de campo entre o Vale do Capão e o Morro do Pai Inácio.', 'Conjunto de registros feitos ao longo de três dias de caminhada, com foco nas formações de arenito e na vegetação de campo rupestre.

As legendas de cada imagem trazem o ponto aproximado de captura, para que o material possa ser reaproveitado no mapa do site.', array['bahia', 'fotografia', 'campo rupestre']::text[], 'https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-da-chapada-diamantina', '2026-10-30T18:02:00-03:00', 26, 'ning_mock', null),
    (10, 7, null, 'Juliana Prado Serra', 'https://placehold.co/80x80/065f46/ffffff?text=JS', 'blog', 'Chapada dos Veadeiros e o cerrado que ninguém chama de floresta', 'O cerrado tem mais biomassa abaixo do solo do que acima, e o parque é um bom lugar para enxergar isso.', 'A paisagem aberta da Chapada dos Veadeiros esconde um sistema de raízes profundas, adaptado a solos pobres e ao fogo recorrente.

Essa estrutura explica a rapidez com que a vegetação rebrota após queimadas naturais e por que a supressão total do fogo pode ser prejudicial.

Falar do cerrado como vegetação pobre é um equívoco antigo que ainda aparece em materiais escolares, e o parque oferece evidências visuais do contrário.', array['goiás', 'cerrado', 'fogo']::text[], 'https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-da-chapada-dos-veadeiros', '2026-10-26T09:15:00-03:00', 23, 'ning_mock', null),
    (11, 51, null, 'Caio Monteiro Vilela', 'https://placehold.co/80x80/065f46/ffffff?text=CV', 'foto', 'Cataratas do Iguaçu fora do horário de pico', 'Imagens feitas na primeira hora de visitação, com o parque quase vazio.', 'Registros das passarelas e do Salto Floriano logo na abertura do parque, quando o fluxo de visitantes ainda é baixo.

O material serve como exemplo de como o horário altera completamente a experiência de visitação em parques de uso intenso.', array['paraná', 'cataratas', 'visitação', 'fotografia']::text[], 'https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-do-iguacu', '2026-10-21T08:40:00-03:00', 31, 'ning_mock', null),
    (12, 71, null, 'Beatriz Okamoto', 'https://placehold.co/80x80/065f46/ffffff?text=BO', 'blog', 'Fernando de Noronha: um parque marinho com fila de espera', 'A taxa de visitação e o limite diário de pessoas fazem do arquipélago um dos casos mais citados de gestão de carga turística no Brasil.', 'O Parque Nacional Marinho de Fernando de Noronha protege a porção majoritária do arquipélago, incluindo praias e áreas submersas de alta diversidade.

O controle de acesso combina taxa ambiental, limite de permanência e restrição a determinadas praias, modelo frequentemente citado em discussões sobre turismo em áreas protegidas.

A dependência econômica do turismo também é um risco: oscilações no fluxo de visitantes afetam diretamente a população local.', array['pernambuco', 'marinho', 'turismo', 'gestão']::text[], 'https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-marinho-de-fernando-de-n', '2026-10-17T14:25:00-03:00', 18, 'ning_mock', null),
    (13, 26, null, 'Mariana Lopes Figueiredo', 'https://placehold.co/80x80/065f46/ffffff?text=MF', 'blog', 'Tijuca: a floresta que foi plantada', 'O maior parque urbano em área de floresta do país é resultado de um reflorestamento iniciado no século XIX.', 'A floresta da Tijuca que vemos hoje substituiu áreas ocupadas por lavouras de café, replantadas a partir da década de 1860 por preocupação com o abastecimento de água do Rio de Janeiro.

Isso faz do parque um caso raro de recuperação em larga escala e, ao mesmo tempo, uma floresta com composição parcialmente escolhida por quem a plantou.

Para a educação ambiental, é um exemplo direto de que recuperação é possível, mas demorada e nunca idêntica ao original.', array['rio de janeiro', 'mata atlântica', 'restauração', 'história']::text[], 'https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-da-tijuca', '2026-10-12T11:30:00-03:00', 29, 'ning_mock', null),
    (14, 36, null, 'Thiago Rocha Albuquerque', 'https://placehold.co/80x80/065f46/ffffff?text=TA', 'forum', 'Dúvida: qual a melhor época para subir ao Pico das Agulhas Negras?', 'Abrindo tópico para juntar relatos de quem já fez a subida na parte alta de Itatiaia.', 'Estou organizando uma saída de campo para a parte alta do Parque Nacional de Itatiaia e queria reunir informações sobre condições de trilha ao longo do ano.

Quem já foi em meses diferentes consegue comentar sobre temperatura, chuva e necessidade de agendamento? A ideia é montar um resumo para o site.', array['itatiaia', 'trilhas', 'planejamento']::text[], 'https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-de-itatiaia', '2026-10-08T20:15:00-03:00', 5, 'ning_mock', null),
    (15, 14, null, 'Helena Duarte Campos', 'https://placehold.co/80x80/065f46/ffffff?text=HC', 'artigo', 'Serra da Capivara: arqueologia e a discussão sobre a ocupação das Américas', 'Os sítios do parque estão no centro de um debate científico sobre quando os primeiros grupos humanos chegaram ao continente.', 'O Parque Nacional da Serra da Capivara concentra centenas de sítios arqueológicos com pinturas rupestres e vestígios de ocupação humana.

As datações obtidas em alguns abrigos são anteriores ao que modelos tradicionais previam para a chegada de humanos às Américas, o que gerou décadas de discussão metodológica.

Independentemente de como o debate se encerre, o conjunto de pinturas do parque é um dos mais expressivos do continente e demanda conservação contínua.', array['piauí', 'arqueologia', 'patrimônio']::text[], 'https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-da-serra-da-capivara', '2026-10-03T16:48:00-03:00', 24, 'ning_mock', null),
    (16, 28, null, 'Gustavo Ferraz Lima', 'https://placehold.co/80x80/065f46/ffffff?text=GL', 'blog', 'Emas: o parque que virou laboratório do cerrado', 'Pesquisas de longa duração feitas na unidade ajudaram a mudar a forma de manejar fogo em áreas de cerrado.', 'O Parque Nacional das Emas é um dos trechos mais bem conservados de cerrado em área contínua, cercado por lavouras de grãos.

O isolamento em meio à produção agrícola transformou o parque em objeto de estudo sobre efeitos de borda, uso de agroquímicos no entorno e movimentação de fauna.

O manejo integrado do fogo, hoje aplicado em várias unidades, teve nas Emas um de seus campos de teste mais importantes.', array['goiás', 'cerrado', 'manejo do fogo', 'pesquisa']::text[], 'https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-das-emas', '2026-09-29T13:05:00-03:00', 15, 'ning_mock', null),
    (17, 57, null, 'Rafael Toledo Nunes', 'https://placehold.co/80x80/065f46/ffffff?text=RN', 'blog', 'Pantanal Mato-Grossense: o parque e o pulso das águas', 'A cheia e a seca definem o acesso, a fauna visível e a própria possibilidade de fiscalização na unidade.', 'O Parque Nacional do Pantanal Mato-Grossense fica no encontro dos rios Paraguai e Cuiabá e só é acessível por via fluvial ou aérea.

O regime de inundação organiza tudo: nos meses de cheia, boa parte da área fica submersa; na seca, concentram-se aves e mamíferos nas lagoas remanescentes.

Os incêndios de grande escala dos últimos anos mostraram o quanto o calendário das águas se tornou menos previsível, com efeito direto sobre a gestão.', array['mato grosso', 'pantanal', 'fogo', 'hidrologia']::text[], 'https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-do-pantanal-matogrossens', '2026-09-24T17:33:00-03:00', 20, 'ning_mock', null),
    (18, 73, null, 'Gustavo Ferraz Lima', 'https://placehold.co/80x80/065f46/ffffff?text=GL', 'artigo', 'Tumucumaque: o maior parque nacional de floresta tropical do mundo', 'São quase 3,9 milhões de hectares no Amapá e Pará, com acesso praticamente restrito a pesquisa e fiscalização.', 'Criado em 2002, o Parque Nacional Montanhas do Tumucumaque é a maior unidade dessa categoria no Brasil e uma das maiores áreas de floresta tropical protegida do planeta.

A área quase não tem estradas e faz fronteira com unidades de conservação da Guiana Francesa e do Suriname, formando um corredor transfronteiriço.

A escala cria um paradoxo: o parque é enorme e, ao mesmo tempo, pouco conhecido, o que limita o apoio público a sua manutenção.', array['amapá', 'pará', 'amazônia', 'corredor ecológico']::text[], 'https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-montanhas-do-tumucumaque', '2026-09-19T09:50:00-03:00', 13, 'ning_mock', null),
    (19, 32, null, 'Caio Monteiro Vilela', 'https://placehold.co/80x80/065f46/ffffff?text=CV', 'foto', 'Itaimbezinho em dia de neblina', 'Fotos do mirante e da trilha do Vértice em Aparados da Serra, com visibilidade baixa.', 'Registros feitos em manhã de neblina densa, condição comum na borda dos cânions e que costuma frustrar quem viaja sem alternativa de data.

As imagens servem para ilustrar, no site, a importância de orientar o visitante sobre condições climáticas antes da viagem.', array['rio grande do sul', 'cânions', 'fotografia']::text[], 'https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-de-aparados-da-serra', '2026-09-15T07:55:00-03:00', 16, 'ning_mock', null),
    (20, 31, null, 'Beatriz Okamoto', 'https://placehold.co/80x80/065f46/ffffff?text=BO', 'blog', 'Anavilhanas: um arquipélago dentro do rio', 'O segundo maior arquipélago fluvial do mundo muda de forma a cada ciclo de cheia do rio Negro.', 'O Parque Nacional de Anavilhanas protege centenas de ilhas no rio Negro, no trecho próximo a Novo Airão.

Durante a cheia, boa parte das ilhas fica submersa, e a floresta alagada passa a abrigar peixes que se alimentam de frutos e sementes.

Essa interação entre floresta e peixes é um dos exemplos mais citados de dependência mútua em ecossistemas amazônicos.', array['amazonas', 'rio negro', 'igapó']::text[], 'https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-de-anavilhanas', '2026-09-10T15:12:00-03:00', 22, 'ning_mock', null),
    (21, 34, null, 'Thiago Rocha Albuquerque', 'https://placehold.co/80x80/065f46/ffffff?text=TA', 'forum', 'Proposta: comparar a visitação do P.N. de Brasília com outros parques urbanos', 'Tópico para organizar dados de visitação e pensar um recorte comum de análise.', 'O Parque Nacional de Brasília, conhecido como Água Mineral, recebe visitação alta e tem uso cotidiano por moradores da cidade.

Queria propor uma comparação com Tijuca e com outros parques próximos de centros urbanos, usando dados públicos de visitação. Alguém se interessa em dividir a coleta?', array['distrito federal', 'visitação', 'parques urbanos']::text[], 'https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-de-brasilia', '2026-09-05T10:40:00-03:00', 7, 'ning_mock', null),
    (22, 72, null, 'Mariana Lopes Figueiredo', 'https://placehold.co/80x80/065f46/ffffff?text=MF', 'blog', 'Abrolhos: recifes de coral em formato de chapeirão', 'As formações do banco dos Abrolhos não se parecem com os recifes do Caribe e abrigam espécies que só existem no Atlântico Sul.', 'O Parque Nacional Marinho dos Abrolhos protege um conjunto de ilhas e recifes no sul da Bahia, com estruturas em forma de cogumelo chamadas chapeirões.

A área é também rota de reprodução da baleia jubarte, que frequenta a região entre julho e novembro.

A proximidade com áreas de interesse para exploração de petróleo mantém o parque recorrentemente em pauta nas discussões de licenciamento.', array['bahia', 'marinho', 'corais', 'baleias']::text[], 'https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-marinho-dos-abrolhos', '2026-08-31T14:08:00-03:00', 25, 'ning_mock', null),
    (23, 50, null, 'Helena Duarte Campos', 'https://placehold.co/80x80/065f46/ffffff?text=HC', 'blog', 'Catimbau: um parque criado sem resolver quem mora dentro', 'A unidade foi instituída em 2002 em área com ocupação antiga, e a regularização segue incompleta.', 'O Parque Nacional do Catimbau, em Pernambuco, protege formações de arenito, sítios arqueológicos e um trecho expressivo de caatinga.

A criação do parque incluiu áreas com moradores de longa data, situação que gerou um processo longo de discussão sobre permanência, indenização e uso do território.

O caso é citado com frequência quando se discute a diferença entre categorias de unidade de conservação que admitem ou não a presença humana.', array['pernambuco', 'caatinga', 'conflito territorial']::text[], 'https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-do-catimbau', '2026-08-26T11:22:00-03:00', 10, 'ning_mock', null),
    (24, 46, null, 'Juliana Prado Serra', 'https://placehold.co/80x80/065f46/ffffff?text=JS', 'forum', 'Material de educação ambiental sobre o Araguaia: o que já existe?', 'Procurando materiais prontos sobre a ilha do Bananal para adaptar a oficinas escolares.', 'Estou reunindo material de educação ambiental sobre o Parque Nacional do Araguaia e a ilha do Bananal para usar em oficinas com turmas de ensino fundamental.

Se alguém tiver cartilhas, vídeos curtos ou roteiros de atividade, podemos montar uma pasta compartilhada e indexar no site.', array['tocantins', 'educação ambiental', 'ilha do bananal']::text[], 'https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-do-araguaia', '2026-08-20T16:05:00-03:00', 6, 'ning_mock', null)
on conflict (id) do nothing;


-- ---------------------------------------------------------------------
-- 3. COMENTARIOS (mock)
-- ---------------------------------------------------------------------
insert into public.comentarios
    (id, post_id, autor_id, autor_nome, autor_avatar, texto, criado_em)
values
    (1, 1, null, 'Helena Duarte Campos', 'https://placehold.co/80x80/065f46/ffffff?text=HC', 'A parte sobre fiscalização dialoga direto com o que discutimos na última reunião. Vale virar um tópico no fórum.', '2026-11-29T00:53:00-03:00'),
    (2, 1, null, 'Juliana Prado Serra', 'https://placehold.co/80x80/065f46/ffffff?text=JS', 'Muito bom. Seria legal ter um mapa dos limites atuais junto do texto.', '2026-11-29T06:06:00-03:00'),
    (3, 2, null, 'Mariana Lopes Figueiredo', 'https://placehold.co/80x80/065f46/ffffff?text=MF', 'Ótimo recorte. O calendário das lagoas é a melhor forma de explicar isso para quem nunca foi.', '2026-11-25T17:23:00-03:00'),
    (4, 4, null, 'Beatriz Okamoto', 'https://placehold.co/80x80/065f46/ffffff?text=BO', 'Complemento: o gradiente altitudinal também explica a diferença de temperatura entre as trilhas do alto e da base.', '2026-11-20T21:42:00-03:00'),
    (5, 7, null, 'Caio Monteiro Vilela', 'https://placehold.co/80x80/065f46/ffffff?text=CV', 'Fiz a trilha do lado de baixo em setembro. A diferença de vegetação em relação ao alto é impressionante.', '2026-11-09T16:06:00-03:00'),
    (6, 9, null, 'Mariana Lopes Figueiredo', 'https://placehold.co/80x80/065f46/ffffff?text=MF', 'As fotos do campo rupestre ficaram ótimas para usar nos cards.', '2026-10-30T23:15:00-03:00'),
    (7, 9, null, 'Gustavo Ferraz Lima', 'https://placehold.co/80x80/065f46/ffffff?text=GL', 'Se você tiver as coordenadas de cada ponto, consigo plotar no mapa.', '2026-10-31T04:28:00-03:00'),
    (8, 12, null, 'Thiago Rocha Albuquerque', 'https://placehold.co/80x80/065f46/ffffff?text=TA', 'Vale comparar o modelo de taxa de Noronha com o de Abrolhos num post seguinte.', '2026-10-17T19:38:00-03:00'),
    (9, 13, null, 'Juliana Prado Serra', 'https://placehold.co/80x80/065f46/ffffff?text=JS', 'Esse é o melhor exemplo para usar quando alguém diz que não vale a pena restaurar.', '2026-10-12T16:43:00-03:00'),
    (10, 14, null, 'Caio Monteiro Vilela', 'https://placehold.co/80x80/065f46/ffffff?text=CV', 'Fui em julho: frio forte de manhã e tempo seco, melhor condição de visibilidade.', '2026-10-09T01:28:00-03:00'),
    (11, 14, null, 'Rafael Toledo Nunes', 'https://placehold.co/80x80/065f46/ffffff?text=RN', 'Confirme o agendamento com antecedência, o número de vagas diárias para a parte alta é limitado.', '2026-10-09T06:41:00-03:00'),
    (12, 14, null, 'Beatriz Okamoto', 'https://placehold.co/80x80/065f46/ffffff?text=BO', 'Evitaria janeiro e fevereiro pela chuva e pela neblina constante.', '2026-10-09T11:54:00-03:00'),
    (13, 17, null, 'Helena Duarte Campos', 'https://placehold.co/80x80/065f46/ffffff?text=HC', 'O ponto sobre previsibilidade é o que mais preocupa nos relatórios recentes.', '2026-09-24T22:46:00-03:00'),
    (14, 21, null, 'Mariana Lopes Figueiredo', 'https://placehold.co/80x80/065f46/ffffff?text=MF', 'Topo. Posso cuidar da parte da Tijuca.', '2026-09-05T15:53:00-03:00'),
    (15, 21, null, 'Gustavo Ferraz Lima', 'https://placehold.co/80x80/065f46/ffffff?text=GL', 'Consigo montar os gráficos depois que a planilha estiver pronta.', '2026-09-05T21:06:00-03:00'),
    (16, 23, null, 'Rafael Toledo Nunes', 'https://placehold.co/80x80/065f46/ffffff?text=RN', 'Esse é o ponto que mais aparece nas leituras da disciplina. Bom tratamento do tema.', '2026-08-26T16:35:00-03:00'),
    (17, 24, null, 'Helena Duarte Campos', 'https://placehold.co/80x80/065f46/ffffff?text=HC', 'Tenho alguns materiais do ICMBio, posso compartilhar.', '2026-08-20T21:18:00-03:00')
on conflict (id) do nothing;


-- ---------------------------------------------------------------------
-- 4. AJUSTAR OS CONTADORES DE ID
--    Como inserimos ids na mao, avisamos o Postgres onde continuar,
--    senao o primeiro post criado pelo site daria erro de id repetido.
-- ---------------------------------------------------------------------
select setval(pg_get_serial_sequence('public.posts', 'id'),
              coalesce((select max(id) from public.posts), 1));
select setval(pg_get_serial_sequence('public.comentarios', 'id'),
              coalesce((select max(id) from public.comentarios), 1));


-- ---------------------------------------------------------------------
-- 5. CONFERENCIA RAPIDA
-- ---------------------------------------------------------------------
select 'parques'     as tabela, count(*) from public.parques
union all
select 'posts'       as tabela, count(*) from public.posts
union all
select 'comentarios' as tabela, count(*) from public.comentarios;

-- Para limpar so os dados ficticios depois da migracao real:
--   delete from public.posts where origem = 'ning_mock';
--   (os comentarios saem junto, por causa do ON DELETE CASCADE)
