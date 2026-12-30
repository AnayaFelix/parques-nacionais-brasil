# 📷 Fotos dos parques

Guia da tarefa "fotinhas": de onde tirar as fotos, como creditar e como cadastrar no site.

---

## ✅ O que já está pronto

| Peça | O que faz |
|---|---|
| `supabase_fotos.sql` | Acrescenta na tabela `parques` os campos `imagem_url`, `imagem_credito`, `imagem_licenca` e `imagem_fonte`. |
| `parque.html` | Já mostra a foto e o crédito sozinho. Sem foto cadastrada, exibe "Foto ainda não cadastrada" em vez de quadro quebrado. |
| `fotos_parques.csv` | A planilha de trabalho, com os 76 parques já divididos entre duas pessoas. |

Ou seja: **a programação acabou.** O que falta é escolher as fotos e preencher a planilha.

---

## ⚖️ A parte chata que é importante entender

Toda foto tem dono. Para usar a foto de outra pessoa você precisa de **duas** permissões diferentes, e elas costumam ser confundidas:

**1. O direito sobre a imagem do parque** (do ICMBio, porque o parque é área pública protegida)
Aqui temos boa notícia. Pela Instrução Normativa nº 12/2025, o uso **educacional** de imagens de unidades de conservação é dispensado de autorização e gratuito. A exigência de pedir autorização e pagar vale para o uso **comercial**, que é quando a imagem promove marca, produto ou serviço. Um projeto de extensão universitária, sem venda de nada, cai no uso educacional.

**2. O direito autoral de quem apertou o botão** (do fotógrafo)
Esse continua existindo e não é dispensado por nenhuma instrução normativa. É por isso que a planilha tem a coluna de crédito: **nunca publique foto sem dizer quem fez.**

O formato de crédito usado pelos órgãos ambientais é:

```
Nome do fotógrafo / ICMBio
```

Se a página não disser quem fotografou, escreva `Acervo ICMBio`. Se não der para identificar nem o órgão, **não use essa foto** — procure outra.

> Eu não sou advogado e isso não é parecer jurídico. Para o projeto ficar com tudo registrado por escrito, vale mandar um e-mail à Coordenação-Geral de Comunicação Social do ICMBio explicando que é um projeto de extensão da UFABC, sem fins comerciais, e pedir confirmação. O telefone deles é (61) 2028-9280. Leva dez minutos e resolve qualquer dúvida na apresentação.

---

## 🔎 Onde procurar as fotos

Atenção a uma coisa: o **IBAMA** tem um banco de imagens público com licença Creative Commons. O **ICMBio** não tem um equivalente — são órgãos diferentes. Então a busca é mais manual.

**Fontes, em ordem de preferência:**

1. **Página do parque no site do ICMBio** — `gov.br/icmbio`, busque pelo nome do parque. Quase toda unidade tem página com foto de capa.
2. **Notícias do ICMBio** — a seção de notícias publica muita foto de campo, quase sempre com o nome do fotógrafo na legenda.
3. **Publicações do ICMBio** — o livro *Travessias: uma aventura pelos parques nacionais do Brasil* e a série *Parques do Brasil* têm fotos com ficha técnica completa.
4. **Wikimédia Commons** (`commons.wikimedia.org`) — plano B para os parques sem foto no ICMBio. Tudo lá tem licença livre declarada; copie a licença exata (ex: `CC BY-SA 4.0`) e o nome do autor para a planilha.

**Para os parques remotos, não insista.** Vários dos 76 quase não têm registro fotográfico publicado — Acari, Serra da Cutia, Nascentes do Lago Jari. Marque `status` como `sem foto` e siga. É melhor entregar 60 parques com foto creditada do que 76 com fotos de procedência duvidosa.

---

## 📝 Como preencher a planilha

Abra o `fotos_parques.csv` no Excel ou no Google Planilhas. Uma linha por parque, cinco colunas para preencher:

| Coluna | O que colocar | Exemplo |
|---|---|---|
| `imagem_url` | Endereço **do arquivo da imagem**, não da página. Tem que terminar em `.jpg`, `.png` ou `.webp`. | `https://www.gov.br/.../tijuca.jpg` |
| `imagem_credito` | Quem fotografou. | `Maria Silva / ICMBio` |
| `imagem_licenca` | A base do uso. | `Uso educacional - IN 12/2025 ICMBio` |
| `imagem_fonte` | Endereço **da página** de onde a foto saiu. É o comprovante. | `https://www.gov.br/icmbio/...` |
| `status` | `a fazer`, `pronto` ou `sem foto` | `pronto` |

**Como pegar o endereço direto da imagem:** clique com o botão direito na foto → "Copiar endereço da imagem" (ou "Copiar link da imagem"). Se o que colar não terminar em `.jpg` ou `.png`, é o endereço errado.

**Teste rápido:** cole o endereço numa aba nova do navegador. Se aparecer só a foto, na tela inteira, está certo. Se abrir uma página com texto e menu em volta, está errado.

---

## 🚀 Como colocar no site

**Passo 1 — uma vez só.** No Supabase: SQL Editor → New query → cole o `supabase_fotos.sql` → Run. Isso cria os campos.

**Passo 2 — quando a planilha estiver pronta.** Me mandem o CSV preenchido aqui no chat que eu gero o arquivo de `UPDATE` com todas as linhas de uma vez. Aí é colar no SQL Editor e rodar.

Se preferirem fazer na mão, o comando de um parque é assim:

```sql
update public.parques set
    imagem_url     = 'https://.../foto.jpg',
    imagem_credito = 'Maria Silva / ICMBio',
    imagem_licenca = 'Uso educacional - IN 12/2025 ICMBio',
    imagem_fonte   = 'https://www.gov.br/icmbio/...'
where id = 26;
```

**Passo 3 — conferir.** O final do `supabase_fotos.sql` tem duas consultas prontas: uma conta quantos parques já têm foto e quantos faltam, a outra lista os que faltam. Dá para acompanhar o progresso sem abrir a planilha.

---

## 👯 Divisão do trabalho

A planilha já vem dividida: **ids 1 a 38** para uma pessoa, **ids 39 a 76** para a outra. Trocar é só editar a coluna `quem_busca`.

Como os ids seguem ordem alfabética, cada uma pega um bloco contínuo — e isso ajuda, porque parques da mesma região costumam aparecer juntos nas mesmas páginas e notícias do ICMBio.

**Dica para render:** façam primeiro os parques famosos (Tijuca, Iguaçu, Lençóis, Chapada Diamantina, Fernando de Noronha, Itatiaia). São os que têm mais foto disponível, resolvem rápido e são os que as pessoas vão clicar primeiro quando o site for apresentado.
