// =============================================================
// dados-posts.js  —  Mock dos posts antigos do Ning
// Projeto de Extensao e Cultura UFABC — Parques Nacionais Interculturais
//
// ATENCAO: dados FICTICIOS, criados so para testar a interface.
// Nenhum conteudo real da comunidade Ning foi copiado.
//
// Por que este arquivo existe, se ja temos o posts_ning.json?
// Porque abrindo o index.html direto no navegador (file://) o
// fetch('posts_ning.json') e bloqueado pelo navegador. Como modulo
// JS, o import funciona sem servidor local.
//
// O posts_ning.json e a fonte de verdade (e o que vai para o
// Supabase). Este arquivo e a mesma coisa, so em formato de modulo.
// =============================================================

export const usuarios = [
  {
    "id": 1,
    "nome": "Mariana Lopes Figueiredo",
    "email": "mariana.figueiredo@exemplo.test",
    "curso": "Bacharelado em Ciência e Tecnologia",
    "bio": "Interessada em unidades de conservação e turismo de base comunitária.",
    "avatar_url": "https://placehold.co/80x80/065f46/ffffff?text=MF",
    "funcao": "aluno",
    "criado_em": "2026-08-06T09:00:00-03:00"
  },
  {
    "id": 2,
    "nome": "Rafael Toledo Nunes",
    "email": "rafael.nunes@exemplo.test",
    "curso": "Engenharia Ambiental e Urbana",
    "bio": "Escrevo sobre gestão de UCs e conflitos territoriais.",
    "avatar_url": "https://placehold.co/80x80/065f46/ffffff?text=RN",
    "funcao": "aluno",
    "criado_em": "2026-08-07T09:00:00-03:00"
  },
  {
    "id": 3,
    "nome": "Beatriz Okamoto",
    "email": "beatriz.okamoto@exemplo.test",
    "curso": "Licenciatura em Ciências Biológicas",
    "bio": "Estudo fauna ameaçada e corredores ecológicos.",
    "avatar_url": "https://placehold.co/80x80/065f46/ffffff?text=BO",
    "funcao": "aluno",
    "criado_em": "2026-08-08T09:00:00-03:00"
  },
  {
    "id": 4,
    "nome": "Gustavo Ferraz Lima",
    "email": "gustavo.lima@exemplo.test",
    "curso": "Bacharelado em Planejamento Territorial",
    "bio": "Mapas, dados abertos e geoprocessamento.",
    "avatar_url": "https://placehold.co/80x80/065f46/ffffff?text=GL",
    "funcao": "aluno",
    "criado_em": "2026-08-09T09:00:00-03:00"
  },
  {
    "id": 5,
    "nome": "Helena Duarte Campos",
    "email": "helena.campos@exemplo.test",
    "curso": "Bacharelado em Ciências Humanas",
    "bio": "Povos e comunidades tradicionais em áreas protegidas.",
    "avatar_url": "https://placehold.co/80x80/065f46/ffffff?text=HC",
    "funcao": "aluno",
    "criado_em": "2026-08-10T09:00:00-03:00"
  },
  {
    "id": 6,
    "nome": "Thiago Rocha Albuquerque",
    "email": "thiago.albuquerque@exemplo.test",
    "curso": "Engenharia de Gestão",
    "bio": "Visitação, infraestrutura e financiamento de parques.",
    "avatar_url": "https://placehold.co/80x80/065f46/ffffff?text=TA",
    "funcao": "aluno",
    "criado_em": "2026-08-11T09:00:00-03:00"
  },
  {
    "id": 7,
    "nome": "Juliana Prado Serra",
    "email": "juliana.serra@exemplo.test",
    "curso": "Bacharelado em Ciência e Tecnologia",
    "bio": "Educação ambiental e divulgação científica.",
    "avatar_url": "https://placehold.co/80x80/065f46/ffffff?text=JS",
    "funcao": "aluno",
    "criado_em": "2026-08-12T09:00:00-03:00"
  },
  {
    "id": 8,
    "nome": "Caio Monteiro Vilela",
    "email": "caio.vilela@exemplo.test",
    "curso": "Licenciatura em Química",
    "bio": "Registro fotográfico de campo e trilhas.",
    "avatar_url": "https://placehold.co/80x80/065f46/ffffff?text=CV",
    "funcao": "aluno",
    "criado_em": "2026-08-13T09:00:00-03:00"
  }
];

export const posts = [
  {
    "id": 1,
    "parque_id": 69,
    "parque_slug": "parque-nacional-mapinguari",
    "parque_nome": "P.N. Mapinguari",
    "tipo": "blog",
    "titulo": "O gigante silencioso: o Parque Nacional Mapinguari",
    "resumo": "Com quase 1,8 milhão de hectares entre Rondônia e Amazonas, o Mapinguari é um dos maiores parques do país e um dos menos visitados.",
    "conteudo": "O Parque Nacional Mapinguari ocupa uma faixa de transição entre a floresta amazônica densa e os campos naturais do sul do Amazonas. Essa posição explica a variedade de ambientes encontrados em uma única unidade de conservação.\n\nA criação do parque, em 2008, veio acompanhada de discussões sobre limites e sobreposição com áreas de ocupação antiga. Parte desse debate segue aberto e aparece nos planos de manejo mais recentes.\n\nPara quem estuda políticas de conservação, o Mapinguari é um bom caso para entender a diferença entre proteger no papel e proteger na prática: a extensão enorme contrasta com a estrutura reduzida de fiscalização.",
    "autor_id": 2,
    "autor_nome": "Rafael Toledo Nunes",
    "autor_avatar": "https://placehold.co/80x80/065f46/ffffff?text=RN",
    "tags": [
      "amazônia",
      "conservação",
      "rondônia"
    ],
    "imagem_url": "https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-mapinguari",
    "publicado_em": "2026-11-28T19:40:00-03:00",
    "curtidas": 14,
    "comentarios": [
      {
        "id": 1,
        "post_id": 1,
        "autor_id": 5,
        "autor_nome": "Helena Duarte Campos",
        "autor_avatar": "https://placehold.co/80x80/065f46/ffffff?text=HC",
        "texto": "A parte sobre fiscalização dialoga direto com o que discutimos na última reunião. Vale virar um tópico no fórum.",
        "criado_em": "2026-11-29T00:53:00-03:00"
      },
      {
        "id": 2,
        "post_id": 1,
        "autor_id": 7,
        "autor_nome": "Juliana Prado Serra",
        "autor_avatar": "https://placehold.co/80x80/065f46/ffffff?text=JS",
        "texto": "Muito bom. Seria legal ter um mapa dos limites atuais junto do texto.",
        "criado_em": "2026-11-29T06:06:00-03:00"
      }
    ],
    "origem": "ning_mock",
    "url_ning": null
  },
  {
    "id": 2,
    "parque_id": 66,
    "parque_slug": "parque-nacional-dos-lencois-maranhenses",
    "parque_nome": "P.N. dos Lençóis Maranhenses",
    "tipo": "blog",
    "titulo": "Lençóis Maranhenses: um deserto que depende da chuva",
    "resumo": "As lagoas que aparecem entre as dunas não são um detalhe de paisagem: elas estruturam a vida e o calendário de quem mora na região.",
    "conteudo": "Os Lençóis Maranhenses costumam ser descritos como um deserto, mas a comparação engana. A região recebe chuvas abundantes em boa parte do ano, e é justamente essa água acumulada entre as dunas que forma as lagoas.\n\nO ciclo das lagoas organiza a visitação, a pesca e o deslocamento entre povoados. Secar ou encher muda o que é possível fazer ali, e isso raramente aparece nos roteiros turísticos.\n\nPensar o parque a partir desse ciclo ajuda a entender por que o turismo precisa ser planejado em escala local, com participação de quem vive nas comunidades de dentro e do entorno.",
    "autor_id": 7,
    "autor_nome": "Juliana Prado Serra",
    "autor_avatar": "https://placehold.co/80x80/065f46/ffffff?text=JS",
    "tags": [
      "maranhão",
      "dunas",
      "turismo"
    ],
    "imagem_url": "https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-dos-lencois-maranhenses",
    "publicado_em": "2026-11-25T12:10:00-03:00",
    "curtidas": 21,
    "comentarios": [
      {
        "id": 3,
        "post_id": 2,
        "autor_id": 1,
        "autor_nome": "Mariana Lopes Figueiredo",
        "autor_avatar": "https://placehold.co/80x80/065f46/ffffff?text=MF",
        "texto": "Ótimo recorte. O calendário das lagoas é a melhor forma de explicar isso para quem nunca foi.",
        "criado_em": "2026-11-25T17:23:00-03:00"
      }
    ],
    "origem": "ning_mock",
    "url_ning": null
  },
  {
    "id": 3,
    "parque_id": 54,
    "parque_slug": "parque-nacional-do-juruena",
    "parque_nome": "P.N. do Juruena",
    "tipo": "blog",
    "titulo": "Juruena: quase dois milhões de hectares de conversas inacabadas",
    "resumo": "O segundo maior parque nacional do Brasil carrega disputas sobre hidrelétricas, limites e presença de comunidades tradicionais.",
    "conteudo": "Criado em 2006, o Parque Nacional do Juruena se estende por Mato Grosso e Amazonas e protege um trecho decisivo da bacia do rio Juruena.\n\nA história do parque não se separa dos projetos de aproveitamento hidrelétrico previstos para a região. Cada proposta reabre a discussão sobre o que significa integridade territorial em uma área desse tamanho.\n\nTambém há moradores e usuários históricos dos rios que compõem o parque. Entender o Juruena exige ouvir essas presenças antes de tratar a área como vazio demográfico.",
    "autor_id": 5,
    "autor_nome": "Helena Duarte Campos",
    "autor_avatar": "https://placehold.co/80x80/065f46/ffffff?text=HC",
    "tags": [
      "mato grosso",
      "rios",
      "comunidades tradicionais"
    ],
    "imagem_url": "https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-do-juruena",
    "publicado_em": "2026-11-22T22:47:00-03:00",
    "curtidas": 9,
    "comentarios": [],
    "origem": "ning_mock",
    "url_ning": null
  },
  {
    "id": 4,
    "parque_id": 11,
    "parque_slug": "parque-nacional-da-serra-da-bocaina",
    "parque_nome": "P.N. da Serra da Bocaina",
    "tipo": "blog",
    "titulo": "Serra da Bocaina: biodiversidade entre dois estados",
    "resumo": "Entre São Paulo e Rio de Janeiro, o parque protege desde floresta de restinga até campos de altitude, em um dos trechos mais preservados da Mata Atlântica.",
    "conteudo": "O Parque Nacional da Serra da Bocaina abrange uma variação de altitude incomum, do nível do mar até cerca de 2.000 metros. Esse gradiente sustenta comunidades vegetais bem distintas em poucos quilômetros.\n\nA fauna registrada inclui espécies ameaçadas que dependem de áreas contínuas de floresta, o que torna a conexão com outras unidades de conservação da serra do Mar um ponto central do manejo.\n\nA proximidade com grandes centros urbanos é ao mesmo tempo oportunidade e pressão: facilita a visitação e a pesquisa, mas aumenta a ocupação irregular nas bordas.",
    "autor_id": 3,
    "autor_nome": "Beatriz Okamoto",
    "autor_avatar": "https://placehold.co/80x80/065f46/ffffff?text=BO",
    "tags": [
      "mata atlântica",
      "biodiversidade",
      "são paulo",
      "rio de janeiro"
    ],
    "imagem_url": "https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-da-serra-da-bocaina",
    "publicado_em": "2026-11-20T16:29:00-03:00",
    "curtidas": 17,
    "comentarios": [
      {
        "id": 4,
        "post_id": 4,
        "autor_id": 3,
        "autor_nome": "Beatriz Okamoto",
        "autor_avatar": "https://placehold.co/80x80/065f46/ffffff?text=BO",
        "texto": "Complemento: o gradiente altitudinal também explica a diferença de temperatura entre as trilhas do alto e da base.",
        "criado_em": "2026-11-20T21:42:00-03:00"
      }
    ],
    "origem": "ning_mock",
    "url_ning": null
  },
  {
    "id": 5,
    "parque_id": 63,
    "parque_slug": "parque-nacional-campos-amazonicos",
    "parque_nome": "P.N. Campos Amazônicos",
    "tipo": "artigo",
    "titulo": "Campos Amazônicos: quando o cerrado aparece no meio da floresta",
    "resumo": "Os campos naturais dentro da Amazônia são uma herança climática antiga e ajudam a explicar a distribuição atual de espécies na região.",
    "conteudo": "O Parque Nacional dos Campos Amazônicos protege manchas de vegetação aberta cercadas por floresta densa. Essas áreas são interpretadas como remanescentes de períodos mais secos do passado geológico.\n\nPara a biogeografia, os campos funcionam como ilhas: abrigam espécies típicas de ambientes abertos isoladas há milhares de anos, em um contexto hoje dominado pela floresta.\n\nEsse mosaico impõe desafios de manejo, porque fogo e regeneração se comportam de forma diferente em cada ambiente dentro da mesma unidade.",
    "autor_id": 4,
    "autor_nome": "Gustavo Ferraz Lima",
    "autor_avatar": "https://placehold.co/80x80/065f46/ffffff?text=GL",
    "tags": [
      "cerrado",
      "amazônia",
      "biogeografia"
    ],
    "imagem_url": "https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-campos-amazonicos",
    "publicado_em": "2026-11-18T10:05:00-03:00",
    "curtidas": 12,
    "comentarios": [],
    "origem": "ning_mock",
    "url_ning": null
  },
  {
    "id": 6,
    "parque_id": 60,
    "parque_slug": "parque-nacional-do-rio-novo",
    "parque_nome": "P.N. do Rio Novo",
    "tipo": "blog",
    "titulo": "Rio Novo: o parque que quase ninguém mapeia",
    "resumo": "Criado em 2006 no oeste do Pará, o parque tem pouca infraestrutura e aparece raramente em levantamentos de visitação.",
    "conteudo": "O Parque Nacional do Rio Novo integra o chamado mosaico da BR-163, um conjunto de unidades criadas para conter o desmatamento associado à abertura e pavimentação da rodovia.\n\nA ausência de estrutura de visitação faz com que o parque seja conhecido sobretudo por imagens de satélite e por relatórios técnicos, e não por relatos de campo.\n\nIsso cria um problema concreto de divulgação: o que não é visto tende a não ser defendido quando os limites da unidade entram em discussão.",
    "autor_id": 2,
    "autor_nome": "Rafael Toledo Nunes",
    "autor_avatar": "https://placehold.co/80x80/065f46/ffffff?text=RN",
    "tags": [
      "pará",
      "br-163",
      "desmatamento"
    ],
    "imagem_url": "https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-do-rio-novo",
    "publicado_em": "2026-11-14T19:54:00-03:00",
    "curtidas": 8,
    "comentarios": [],
    "origem": "ning_mock",
    "url_ning": null
  },
  {
    "id": 7,
    "parque_id": 25,
    "parque_slug": "parque-nacional-da-serra-geral",
    "parque_nome": "P.N. da Serra Geral",
    "tipo": "blog",
    "titulo": "Serra Geral: o cânion visto de baixo",
    "resumo": "O Cânion Fortaleza concentra a visitação, mas o parque guarda trechos de mata de araucária pouco percorridos.",
    "conteudo": "O Parque Nacional da Serra Geral faz par com Aparados da Serra e divide com ele a formação dos grandes cânions entre Santa Catarina e Rio Grande do Sul.\n\nA maior parte dos visitantes chega pela portaria do Cânion Fortaleza, no alto da serra. A vista dali é o retrato mais conhecido da unidade.\n\nMenos visitados, os trechos baixos preservam remanescentes de floresta com araucária e trechos de mata atlântica de encosta, importantes para a conectividade da região.",
    "autor_id": 6,
    "autor_nome": "Thiago Rocha Albuquerque",
    "autor_avatar": "https://placehold.co/80x80/065f46/ffffff?text=TA",
    "tags": [
      "santa catarina",
      "rio grande do sul",
      "cânions",
      "araucária"
    ],
    "imagem_url": "https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-da-serra-geral",
    "publicado_em": "2026-11-09T10:53:00-03:00",
    "curtidas": 19,
    "comentarios": [
      {
        "id": 5,
        "post_id": 7,
        "autor_id": 8,
        "autor_nome": "Caio Monteiro Vilela",
        "autor_avatar": "https://placehold.co/80x80/065f46/ffffff?text=CV",
        "texto": "Fiz a trilha do lado de baixo em setembro. A diferença de vegetação em relação ao alto é impressionante.",
        "criado_em": "2026-11-09T16:06:00-03:00"
      }
    ],
    "origem": "ning_mock",
    "url_ning": null
  },
  {
    "id": 8,
    "parque_id": 42,
    "parque_slug": "parque-nacional-de-ubajara",
    "parque_nome": "P.N. de Ubajara",
    "tipo": "blog",
    "titulo": "Ubajara: cavernas, mirantes e um parque pequeno em área, grande em uso",
    "resumo": "Com pouco mais de 6 mil hectares, o parque recebe visitação constante e funciona como referência de educação ambiental no Ceará.",
    "conteudo": "O Parque Nacional de Ubajara protege um trecho de serra úmida cercado pela caatinga, situação conhecida como brejo de altitude.\n\nA caverna que dá nome ao parque é o principal atrativo e organiza boa parte da visitação, feita com acompanhamento e horários controlados.\n\nO tamanho reduzido exige atenção redobrada ao entorno: pequenas mudanças de uso do solo nas bordas afetam diretamente a área protegida.",
    "autor_id": 1,
    "autor_nome": "Mariana Lopes Figueiredo",
    "autor_avatar": "https://placehold.co/80x80/065f46/ffffff?text=MF",
    "tags": [
      "ceará",
      "caatinga",
      "espeleologia",
      "visitação"
    ],
    "imagem_url": "https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-de-ubajara",
    "publicado_em": "2026-11-05T15:20:00-03:00",
    "curtidas": 11,
    "comentarios": [],
    "origem": "ning_mock",
    "url_ning": null
  },
  {
    "id": 9,
    "parque_id": 5,
    "parque_slug": "parque-nacional-da-chapada-diamantina",
    "parque_nome": "P.N. da Chapada Diamantina",
    "tipo": "foto",
    "titulo": "Registros de campo: Chapada Diamantina em outubro",
    "resumo": "Sequência de fotos feitas durante saída de campo entre o Vale do Capão e o Morro do Pai Inácio.",
    "conteudo": "Conjunto de registros feitos ao longo de três dias de caminhada, com foco nas formações de arenito e na vegetação de campo rupestre.\n\nAs legendas de cada imagem trazem o ponto aproximado de captura, para que o material possa ser reaproveitado no mapa do site.",
    "autor_id": 8,
    "autor_nome": "Caio Monteiro Vilela",
    "autor_avatar": "https://placehold.co/80x80/065f46/ffffff?text=CV",
    "tags": [
      "bahia",
      "fotografia",
      "campo rupestre"
    ],
    "imagem_url": "https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-da-chapada-diamantina",
    "publicado_em": "2026-10-30T18:02:00-03:00",
    "curtidas": 26,
    "comentarios": [
      {
        "id": 6,
        "post_id": 9,
        "autor_id": 1,
        "autor_nome": "Mariana Lopes Figueiredo",
        "autor_avatar": "https://placehold.co/80x80/065f46/ffffff?text=MF",
        "texto": "As fotos do campo rupestre ficaram ótimas para usar nos cards.",
        "criado_em": "2026-10-30T23:15:00-03:00"
      },
      {
        "id": 7,
        "post_id": 9,
        "autor_id": 4,
        "autor_nome": "Gustavo Ferraz Lima",
        "autor_avatar": "https://placehold.co/80x80/065f46/ffffff?text=GL",
        "texto": "Se você tiver as coordenadas de cada ponto, consigo plotar no mapa.",
        "criado_em": "2026-10-31T04:28:00-03:00"
      }
    ],
    "origem": "ning_mock",
    "url_ning": null
  },
  {
    "id": 10,
    "parque_id": 7,
    "parque_slug": "parque-nacional-da-chapada-dos-veadeiros",
    "parque_nome": "P.N. da Chapada dos Veadeiros",
    "tipo": "blog",
    "titulo": "Chapada dos Veadeiros e o cerrado que ninguém chama de floresta",
    "resumo": "O cerrado tem mais biomassa abaixo do solo do que acima, e o parque é um bom lugar para enxergar isso.",
    "conteudo": "A paisagem aberta da Chapada dos Veadeiros esconde um sistema de raízes profundas, adaptado a solos pobres e ao fogo recorrente.\n\nEssa estrutura explica a rapidez com que a vegetação rebrota após queimadas naturais e por que a supressão total do fogo pode ser prejudicial.\n\nFalar do cerrado como vegetação pobre é um equívoco antigo que ainda aparece em materiais escolares, e o parque oferece evidências visuais do contrário.",
    "autor_id": 7,
    "autor_nome": "Juliana Prado Serra",
    "autor_avatar": "https://placehold.co/80x80/065f46/ffffff?text=JS",
    "tags": [
      "goiás",
      "cerrado",
      "fogo"
    ],
    "imagem_url": "https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-da-chapada-dos-veadeiros",
    "publicado_em": "2026-10-26T09:15:00-03:00",
    "curtidas": 23,
    "comentarios": [],
    "origem": "ning_mock",
    "url_ning": null
  },
  {
    "id": 11,
    "parque_id": 51,
    "parque_slug": "parque-nacional-do-iguacu",
    "parque_nome": "P.N. do Iguaçu",
    "tipo": "foto",
    "titulo": "Cataratas do Iguaçu fora do horário de pico",
    "resumo": "Imagens feitas na primeira hora de visitação, com o parque quase vazio.",
    "conteudo": "Registros das passarelas e do Salto Floriano logo na abertura do parque, quando o fluxo de visitantes ainda é baixo.\n\nO material serve como exemplo de como o horário altera completamente a experiência de visitação em parques de uso intenso.",
    "autor_id": 8,
    "autor_nome": "Caio Monteiro Vilela",
    "autor_avatar": "https://placehold.co/80x80/065f46/ffffff?text=CV",
    "tags": [
      "paraná",
      "cataratas",
      "visitação",
      "fotografia"
    ],
    "imagem_url": "https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-do-iguacu",
    "publicado_em": "2026-10-21T08:40:00-03:00",
    "curtidas": 31,
    "comentarios": [],
    "origem": "ning_mock",
    "url_ning": null
  },
  {
    "id": 12,
    "parque_id": 71,
    "parque_slug": "parque-nacional-marinho-de-fernando-de-noronha",
    "parque_nome": "P.N. Marinho de Fernando de Noronha",
    "tipo": "blog",
    "titulo": "Fernando de Noronha: um parque marinho com fila de espera",
    "resumo": "A taxa de visitação e o limite diário de pessoas fazem do arquipélago um dos casos mais citados de gestão de carga turística no Brasil.",
    "conteudo": "O Parque Nacional Marinho de Fernando de Noronha protege a porção majoritária do arquipélago, incluindo praias e áreas submersas de alta diversidade.\n\nO controle de acesso combina taxa ambiental, limite de permanência e restrição a determinadas praias, modelo frequentemente citado em discussões sobre turismo em áreas protegidas.\n\nA dependência econômica do turismo também é um risco: oscilações no fluxo de visitantes afetam diretamente a população local.",
    "autor_id": 3,
    "autor_nome": "Beatriz Okamoto",
    "autor_avatar": "https://placehold.co/80x80/065f46/ffffff?text=BO",
    "tags": [
      "pernambuco",
      "marinho",
      "turismo",
      "gestão"
    ],
    "imagem_url": "https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-marinho-de-fernando-de-n",
    "publicado_em": "2026-10-17T14:25:00-03:00",
    "curtidas": 18,
    "comentarios": [
      {
        "id": 8,
        "post_id": 12,
        "autor_id": 6,
        "autor_nome": "Thiago Rocha Albuquerque",
        "autor_avatar": "https://placehold.co/80x80/065f46/ffffff?text=TA",
        "texto": "Vale comparar o modelo de taxa de Noronha com o de Abrolhos num post seguinte.",
        "criado_em": "2026-10-17T19:38:00-03:00"
      }
    ],
    "origem": "ning_mock",
    "url_ning": null
  },
  {
    "id": 13,
    "parque_id": 26,
    "parque_slug": "parque-nacional-da-tijuca",
    "parque_nome": "P.N. da Tijuca",
    "tipo": "blog",
    "titulo": "Tijuca: a floresta que foi plantada",
    "resumo": "O maior parque urbano em área de floresta do país é resultado de um reflorestamento iniciado no século XIX.",
    "conteudo": "A floresta da Tijuca que vemos hoje substituiu áreas ocupadas por lavouras de café, replantadas a partir da década de 1860 por preocupação com o abastecimento de água do Rio de Janeiro.\n\nIsso faz do parque um caso raro de recuperação em larga escala e, ao mesmo tempo, uma floresta com composição parcialmente escolhida por quem a plantou.\n\nPara a educação ambiental, é um exemplo direto de que recuperação é possível, mas demorada e nunca idêntica ao original.",
    "autor_id": 1,
    "autor_nome": "Mariana Lopes Figueiredo",
    "autor_avatar": "https://placehold.co/80x80/065f46/ffffff?text=MF",
    "tags": [
      "rio de janeiro",
      "mata atlântica",
      "restauração",
      "história"
    ],
    "imagem_url": "https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-da-tijuca",
    "publicado_em": "2026-10-12T11:30:00-03:00",
    "curtidas": 29,
    "comentarios": [
      {
        "id": 9,
        "post_id": 13,
        "autor_id": 7,
        "autor_nome": "Juliana Prado Serra",
        "autor_avatar": "https://placehold.co/80x80/065f46/ffffff?text=JS",
        "texto": "Esse é o melhor exemplo para usar quando alguém diz que não vale a pena restaurar.",
        "criado_em": "2026-10-12T16:43:00-03:00"
      }
    ],
    "origem": "ning_mock",
    "url_ning": null
  },
  {
    "id": 14,
    "parque_id": 36,
    "parque_slug": "parque-nacional-de-itatiaia",
    "parque_nome": "P.N. de Itatiaia",
    "tipo": "forum",
    "titulo": "Dúvida: qual a melhor época para subir ao Pico das Agulhas Negras?",
    "resumo": "Abrindo tópico para juntar relatos de quem já fez a subida na parte alta de Itatiaia.",
    "conteudo": "Estou organizando uma saída de campo para a parte alta do Parque Nacional de Itatiaia e queria reunir informações sobre condições de trilha ao longo do ano.\n\nQuem já foi em meses diferentes consegue comentar sobre temperatura, chuva e necessidade de agendamento? A ideia é montar um resumo para o site.",
    "autor_id": 6,
    "autor_nome": "Thiago Rocha Albuquerque",
    "autor_avatar": "https://placehold.co/80x80/065f46/ffffff?text=TA",
    "tags": [
      "itatiaia",
      "trilhas",
      "planejamento"
    ],
    "imagem_url": "https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-de-itatiaia",
    "publicado_em": "2026-10-08T20:15:00-03:00",
    "curtidas": 5,
    "comentarios": [
      {
        "id": 10,
        "post_id": 14,
        "autor_id": 8,
        "autor_nome": "Caio Monteiro Vilela",
        "autor_avatar": "https://placehold.co/80x80/065f46/ffffff?text=CV",
        "texto": "Fui em julho: frio forte de manhã e tempo seco, melhor condição de visibilidade.",
        "criado_em": "2026-10-09T01:28:00-03:00"
      },
      {
        "id": 11,
        "post_id": 14,
        "autor_id": 2,
        "autor_nome": "Rafael Toledo Nunes",
        "autor_avatar": "https://placehold.co/80x80/065f46/ffffff?text=RN",
        "texto": "Confirme o agendamento com antecedência, o número de vagas diárias para a parte alta é limitado.",
        "criado_em": "2026-10-09T06:41:00-03:00"
      },
      {
        "id": 12,
        "post_id": 14,
        "autor_id": 3,
        "autor_nome": "Beatriz Okamoto",
        "autor_avatar": "https://placehold.co/80x80/065f46/ffffff?text=BO",
        "texto": "Evitaria janeiro e fevereiro pela chuva e pela neblina constante.",
        "criado_em": "2026-10-09T11:54:00-03:00"
      }
    ],
    "origem": "ning_mock",
    "url_ning": null
  },
  {
    "id": 15,
    "parque_id": 14,
    "parque_slug": "parque-nacional-da-serra-da-capivara",
    "parque_nome": "P.N. da Serra da Capivara",
    "tipo": "artigo",
    "titulo": "Serra da Capivara: arqueologia e a discussão sobre a ocupação das Américas",
    "resumo": "Os sítios do parque estão no centro de um debate científico sobre quando os primeiros grupos humanos chegaram ao continente.",
    "conteudo": "O Parque Nacional da Serra da Capivara concentra centenas de sítios arqueológicos com pinturas rupestres e vestígios de ocupação humana.\n\nAs datações obtidas em alguns abrigos são anteriores ao que modelos tradicionais previam para a chegada de humanos às Américas, o que gerou décadas de discussão metodológica.\n\nIndependentemente de como o debate se encerre, o conjunto de pinturas do parque é um dos mais expressivos do continente e demanda conservação contínua.",
    "autor_id": 5,
    "autor_nome": "Helena Duarte Campos",
    "autor_avatar": "https://placehold.co/80x80/065f46/ffffff?text=HC",
    "tags": [
      "piauí",
      "arqueologia",
      "patrimônio"
    ],
    "imagem_url": "https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-da-serra-da-capivara",
    "publicado_em": "2026-10-03T16:48:00-03:00",
    "curtidas": 24,
    "comentarios": [],
    "origem": "ning_mock",
    "url_ning": null
  },
  {
    "id": 16,
    "parque_id": 28,
    "parque_slug": "parque-nacional-das-emas",
    "parque_nome": "P.N. das Emas",
    "tipo": "blog",
    "titulo": "Emas: o parque que virou laboratório do cerrado",
    "resumo": "Pesquisas de longa duração feitas na unidade ajudaram a mudar a forma de manejar fogo em áreas de cerrado.",
    "conteudo": "O Parque Nacional das Emas é um dos trechos mais bem conservados de cerrado em área contínua, cercado por lavouras de grãos.\n\nO isolamento em meio à produção agrícola transformou o parque em objeto de estudo sobre efeitos de borda, uso de agroquímicos no entorno e movimentação de fauna.\n\nO manejo integrado do fogo, hoje aplicado em várias unidades, teve nas Emas um de seus campos de teste mais importantes.",
    "autor_id": 4,
    "autor_nome": "Gustavo Ferraz Lima",
    "autor_avatar": "https://placehold.co/80x80/065f46/ffffff?text=GL",
    "tags": [
      "goiás",
      "cerrado",
      "manejo do fogo",
      "pesquisa"
    ],
    "imagem_url": "https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-das-emas",
    "publicado_em": "2026-09-29T13:05:00-03:00",
    "curtidas": 15,
    "comentarios": [],
    "origem": "ning_mock",
    "url_ning": null
  },
  {
    "id": 17,
    "parque_id": 57,
    "parque_slug": "parque-nacional-do-pantanal-matogrossense",
    "parque_nome": "P.N. do Pantanal Matogrossense",
    "tipo": "blog",
    "titulo": "Pantanal Mato-Grossense: o parque e o pulso das águas",
    "resumo": "A cheia e a seca definem o acesso, a fauna visível e a própria possibilidade de fiscalização na unidade.",
    "conteudo": "O Parque Nacional do Pantanal Mato-Grossense fica no encontro dos rios Paraguai e Cuiabá e só é acessível por via fluvial ou aérea.\n\nO regime de inundação organiza tudo: nos meses de cheia, boa parte da área fica submersa; na seca, concentram-se aves e mamíferos nas lagoas remanescentes.\n\nOs incêndios de grande escala dos últimos anos mostraram o quanto o calendário das águas se tornou menos previsível, com efeito direto sobre a gestão.",
    "autor_id": 2,
    "autor_nome": "Rafael Toledo Nunes",
    "autor_avatar": "https://placehold.co/80x80/065f46/ffffff?text=RN",
    "tags": [
      "mato grosso",
      "pantanal",
      "fogo",
      "hidrologia"
    ],
    "imagem_url": "https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-do-pantanal-matogrossens",
    "publicado_em": "2026-09-24T17:33:00-03:00",
    "curtidas": 20,
    "comentarios": [
      {
        "id": 13,
        "post_id": 17,
        "autor_id": 5,
        "autor_nome": "Helena Duarte Campos",
        "autor_avatar": "https://placehold.co/80x80/065f46/ffffff?text=HC",
        "texto": "O ponto sobre previsibilidade é o que mais preocupa nos relatórios recentes.",
        "criado_em": "2026-09-24T22:46:00-03:00"
      }
    ],
    "origem": "ning_mock",
    "url_ning": null
  },
  {
    "id": 18,
    "parque_id": 73,
    "parque_slug": "parque-nacional-montanhas-do-tumucumaque",
    "parque_nome": "P.N. Montanhas do Tumucumaque",
    "tipo": "artigo",
    "titulo": "Tumucumaque: o maior parque nacional de floresta tropical do mundo",
    "resumo": "São quase 3,9 milhões de hectares no Amapá e Pará, com acesso praticamente restrito a pesquisa e fiscalização.",
    "conteudo": "Criado em 2002, o Parque Nacional Montanhas do Tumucumaque é a maior unidade dessa categoria no Brasil e uma das maiores áreas de floresta tropical protegida do planeta.\n\nA área quase não tem estradas e faz fronteira com unidades de conservação da Guiana Francesa e do Suriname, formando um corredor transfronteiriço.\n\nA escala cria um paradoxo: o parque é enorme e, ao mesmo tempo, pouco conhecido, o que limita o apoio público a sua manutenção.",
    "autor_id": 4,
    "autor_nome": "Gustavo Ferraz Lima",
    "autor_avatar": "https://placehold.co/80x80/065f46/ffffff?text=GL",
    "tags": [
      "amapá",
      "pará",
      "amazônia",
      "corredor ecológico"
    ],
    "imagem_url": "https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-montanhas-do-tumucumaque",
    "publicado_em": "2026-09-19T09:50:00-03:00",
    "curtidas": 13,
    "comentarios": [],
    "origem": "ning_mock",
    "url_ning": null
  },
  {
    "id": 19,
    "parque_id": 32,
    "parque_slug": "parque-nacional-de-aparados-da-serra",
    "parque_nome": "P.N. de Aparados da Serra",
    "tipo": "foto",
    "titulo": "Itaimbezinho em dia de neblina",
    "resumo": "Fotos do mirante e da trilha do Vértice em Aparados da Serra, com visibilidade baixa.",
    "conteudo": "Registros feitos em manhã de neblina densa, condição comum na borda dos cânions e que costuma frustrar quem viaja sem alternativa de data.\n\nAs imagens servem para ilustrar, no site, a importância de orientar o visitante sobre condições climáticas antes da viagem.",
    "autor_id": 8,
    "autor_nome": "Caio Monteiro Vilela",
    "autor_avatar": "https://placehold.co/80x80/065f46/ffffff?text=CV",
    "tags": [
      "rio grande do sul",
      "cânions",
      "fotografia"
    ],
    "imagem_url": "https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-de-aparados-da-serra",
    "publicado_em": "2026-09-15T07:55:00-03:00",
    "curtidas": 16,
    "comentarios": [],
    "origem": "ning_mock",
    "url_ning": null
  },
  {
    "id": 20,
    "parque_id": 31,
    "parque_slug": "parque-nacional-de-anavilhanas",
    "parque_nome": "P.N. de Anavilhanas",
    "tipo": "blog",
    "titulo": "Anavilhanas: um arquipélago dentro do rio",
    "resumo": "O segundo maior arquipélago fluvial do mundo muda de forma a cada ciclo de cheia do rio Negro.",
    "conteudo": "O Parque Nacional de Anavilhanas protege centenas de ilhas no rio Negro, no trecho próximo a Novo Airão.\n\nDurante a cheia, boa parte das ilhas fica submersa, e a floresta alagada passa a abrigar peixes que se alimentam de frutos e sementes.\n\nEssa interação entre floresta e peixes é um dos exemplos mais citados de dependência mútua em ecossistemas amazônicos.",
    "autor_id": 3,
    "autor_nome": "Beatriz Okamoto",
    "autor_avatar": "https://placehold.co/80x80/065f46/ffffff?text=BO",
    "tags": [
      "amazonas",
      "rio negro",
      "igapó"
    ],
    "imagem_url": "https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-de-anavilhanas",
    "publicado_em": "2026-09-10T15:12:00-03:00",
    "curtidas": 22,
    "comentarios": [],
    "origem": "ning_mock",
    "url_ning": null
  },
  {
    "id": 21,
    "parque_id": 34,
    "parque_slug": "parque-nacional-de-brasilia",
    "parque_nome": "P.N. de Brasília",
    "tipo": "forum",
    "titulo": "Proposta: comparar a visitação do P.N. de Brasília com outros parques urbanos",
    "resumo": "Tópico para organizar dados de visitação e pensar um recorte comum de análise.",
    "conteudo": "O Parque Nacional de Brasília, conhecido como Água Mineral, recebe visitação alta e tem uso cotidiano por moradores da cidade.\n\nQueria propor uma comparação com Tijuca e com outros parques próximos de centros urbanos, usando dados públicos de visitação. Alguém se interessa em dividir a coleta?",
    "autor_id": 6,
    "autor_nome": "Thiago Rocha Albuquerque",
    "autor_avatar": "https://placehold.co/80x80/065f46/ffffff?text=TA",
    "tags": [
      "distrito federal",
      "visitação",
      "parques urbanos"
    ],
    "imagem_url": "https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-de-brasilia",
    "publicado_em": "2026-09-05T10:40:00-03:00",
    "curtidas": 7,
    "comentarios": [
      {
        "id": 14,
        "post_id": 21,
        "autor_id": 1,
        "autor_nome": "Mariana Lopes Figueiredo",
        "autor_avatar": "https://placehold.co/80x80/065f46/ffffff?text=MF",
        "texto": "Topo. Posso cuidar da parte da Tijuca.",
        "criado_em": "2026-09-05T15:53:00-03:00"
      },
      {
        "id": 15,
        "post_id": 21,
        "autor_id": 4,
        "autor_nome": "Gustavo Ferraz Lima",
        "autor_avatar": "https://placehold.co/80x80/065f46/ffffff?text=GL",
        "texto": "Consigo montar os gráficos depois que a planilha estiver pronta.",
        "criado_em": "2026-09-05T21:06:00-03:00"
      }
    ],
    "origem": "ning_mock",
    "url_ning": null
  },
  {
    "id": 22,
    "parque_id": 72,
    "parque_slug": "parque-nacional-marinho-dos-abrolhos",
    "parque_nome": "P.N. Marinho dos Abrolhos",
    "tipo": "blog",
    "titulo": "Abrolhos: recifes de coral em formato de chapeirão",
    "resumo": "As formações do banco dos Abrolhos não se parecem com os recifes do Caribe e abrigam espécies que só existem no Atlântico Sul.",
    "conteudo": "O Parque Nacional Marinho dos Abrolhos protege um conjunto de ilhas e recifes no sul da Bahia, com estruturas em forma de cogumelo chamadas chapeirões.\n\nA área é também rota de reprodução da baleia jubarte, que frequenta a região entre julho e novembro.\n\nA proximidade com áreas de interesse para exploração de petróleo mantém o parque recorrentemente em pauta nas discussões de licenciamento.",
    "autor_id": 1,
    "autor_nome": "Mariana Lopes Figueiredo",
    "autor_avatar": "https://placehold.co/80x80/065f46/ffffff?text=MF",
    "tags": [
      "bahia",
      "marinho",
      "corais",
      "baleias"
    ],
    "imagem_url": "https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-marinho-dos-abrolhos",
    "publicado_em": "2026-08-31T14:08:00-03:00",
    "curtidas": 25,
    "comentarios": [],
    "origem": "ning_mock",
    "url_ning": null
  },
  {
    "id": 23,
    "parque_id": 50,
    "parque_slug": "parque-nacional-do-catimbau",
    "parque_nome": "P.N. do Catimbau",
    "tipo": "blog",
    "titulo": "Catimbau: um parque criado sem resolver quem mora dentro",
    "resumo": "A unidade foi instituída em 2002 em área com ocupação antiga, e a regularização segue incompleta.",
    "conteudo": "O Parque Nacional do Catimbau, em Pernambuco, protege formações de arenito, sítios arqueológicos e um trecho expressivo de caatinga.\n\nA criação do parque incluiu áreas com moradores de longa data, situação que gerou um processo longo de discussão sobre permanência, indenização e uso do território.\n\nO caso é citado com frequência quando se discute a diferença entre categorias de unidade de conservação que admitem ou não a presença humana.",
    "autor_id": 5,
    "autor_nome": "Helena Duarte Campos",
    "autor_avatar": "https://placehold.co/80x80/065f46/ffffff?text=HC",
    "tags": [
      "pernambuco",
      "caatinga",
      "conflito territorial"
    ],
    "imagem_url": "https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-do-catimbau",
    "publicado_em": "2026-08-26T11:22:00-03:00",
    "curtidas": 10,
    "comentarios": [
      {
        "id": 16,
        "post_id": 23,
        "autor_id": 2,
        "autor_nome": "Rafael Toledo Nunes",
        "autor_avatar": "https://placehold.co/80x80/065f46/ffffff?text=RN",
        "texto": "Esse é o ponto que mais aparece nas leituras da disciplina. Bom tratamento do tema.",
        "criado_em": "2026-08-26T16:35:00-03:00"
      }
    ],
    "origem": "ning_mock",
    "url_ning": null
  },
  {
    "id": 24,
    "parque_id": 46,
    "parque_slug": "parque-nacional-do-araguaia",
    "parque_nome": "P.N. do Araguaia",
    "tipo": "forum",
    "titulo": "Material de educação ambiental sobre o Araguaia: o que já existe?",
    "resumo": "Procurando materiais prontos sobre a ilha do Bananal para adaptar a oficinas escolares.",
    "conteudo": "Estou reunindo material de educação ambiental sobre o Parque Nacional do Araguaia e a ilha do Bananal para usar em oficinas com turmas de ensino fundamental.\n\nSe alguém tiver cartilhas, vídeos curtos ou roteiros de atividade, podemos montar uma pasta compartilhada e indexar no site.",
    "autor_id": 7,
    "autor_nome": "Juliana Prado Serra",
    "autor_avatar": "https://placehold.co/80x80/065f46/ffffff?text=JS",
    "tags": [
      "tocantins",
      "educação ambiental",
      "ilha do bananal"
    ],
    "imagem_url": "https://placehold.co/800x450/065f46/ffffff?text=parque-nacional-do-araguaia",
    "publicado_em": "2026-08-20T16:05:00-03:00",
    "curtidas": 6,
    "comentarios": [
      {
        "id": 17,
        "post_id": 24,
        "autor_id": 5,
        "autor_nome": "Helena Duarte Campos",
        "autor_avatar": "https://placehold.co/80x80/065f46/ffffff?text=HC",
        "texto": "Tenho alguns materiais do ICMBio, posso compartilhar.",
        "criado_em": "2026-08-20T21:18:00-03:00"
      }
    ],
    "origem": "ning_mock",
    "url_ning": null
  }
];

// Atalhos uteis para o forum.html e a parque.html
export function postsDoParque(parqueId) {
    return posts.filter((p) => p.parque_id === Number(parqueId));
}

export function postsPorTipo(tipo) {
    return posts.filter((p) => p.tipo === tipo);
}

export function postsRecentes(limite = 10) {
    return [...posts]
        .sort((a, b) => new Date(b.publicado_em) - new Date(a.publicado_em))
        .slice(0, limite);
}

export default posts;
