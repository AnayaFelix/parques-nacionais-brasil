# 🗄️ Banco de dados inicial

Documentação da tarefa **"Separar a lista de parques do HTML principal e criar o banco de dados inicial"** + **"Mock dos posts antigos do Ning (JSON)"**.

---

## 📁 O que é cada arquivo

| Arquivo | Para que serve | Quem usa |
|---|---|---|
| `dados.js` | Os 76 parques como módulo JS. É o que o site usa **hoje**, sem precisar de servidor. | `index.html`, `parque.html` |
| `parques.json` | Os mesmos 76 parques em JSON puro. É o que vai para a tabela `parques` do Supabase. | Giovanna (Supabase) |
| `posts_ning.json` | **Mock** das postagens antigas do Ning: 8 autores, 24 posts, 17 comentários. | Giovanna, Clara, Kamilly |
| `dados-posts.js` | O mesmo mock, mas como módulo JS (ver aviso do `file://` abaixo). | Kamilly (fórum e página do parque) |
| `supabase_schema.sql` | Cria as tabelas, índices, a view de apoio e as regras de segurança (RLS). | Giovanna, Anaya |
| `supabase_seed.sql` | Enche as tabelas: 76 parques + os posts e comentários de exemplo. | Giovanna |

> ⚠️ **Os posts são fictícios.** Autores, textos, curtidas e comentários foram inventados só para a interface ter conteúdo de teste. Nenhum texto real da comunidade Ning foi copiado. A estrutura (blog, artigo, fórum, fotos) espelha a da comunidade real, para que a migração de verdade depois seja só trocar os registros.

---

## 🧩 Por que existem `posts_ning.json` **e** `dados-posts.js`?

Porque hoje a gente testa o site abrindo o `index.html` direto no navegador (`file://...`), sem servidor local. Nesse modo o navegador **bloqueia** `fetch('posts_ning.json')` por segurança (CORS) — o arquivo simplesmente não carrega.

- **`dados-posts.js`** → funciona agora, com `import`, sem servidor.
- **`posts_ning.json`** → é a fonte de verdade e o arquivo que vai para o Supabase.

Os dois têm exatamente o mesmo conteúdo. Quando o Supabase estiver ligado, o `dados-posts.js` pode ser apagado.

---

## 🔌 Como usar no HTML (sem Supabase ainda)

O `index.html` **já está** puxando os parques do arquivo externo. O que ele tem é isto:

```html
<!-- O type="module" é obrigatório para o import funcionar -->
<script type="module">
    import { parques } from './dados.js';
    // ...resto do código
</script>
```

Para usar os posts nas páginas novas (`parque.html`, `forum.html`), o padrão é o mesmo:

```html
<script type="module">
    import { buscarParquePorId } from './dados.js';
    import { postsDoParque, postsRecentes } from './dados-posts.js';

    // Lê o ?id=3 da URL
    const id = new URLSearchParams(location.search).get('id');

    const parque = buscarParquePorId(id);
    const posts  = postsDoParque(id);

    document.getElementById('titulo').textContent   = parque.nome_completo;
    document.getElementById('estado').textContent   = parque.uf;
    document.getElementById('hectares').textContent = parque.hectares;

    posts.forEach((post) => {
        // montar o PostCard da Clara aqui
    });
</script>
```

### Funções prontas

**De `dados.js`:**
- `parques` — a lista completa
- `buscarParquePorId(3)` — um parque pelo id da URL
- `buscarParquePorSlug('parque-nacional-da-tijuca')` — um parque pelo slug

**De `dados-posts.js`:**
- `posts`, `usuarios` — as listas completas
- `postsDoParque(69)` — só os posts daquele parque
- `postsPorTipo('forum')` — `'blog'`, `'artigo'`, `'forum'` ou `'foto'`
- `postsRecentes(10)` — os mais novos primeiro, para o feed

> ⚠️ `import` só funciona com `<script type="module">`. Em módulo, as funções **não** ficam disponíveis no `onclick="..."` do HTML. Se precisar, exponha na mão: `window.minhaFuncao = minhaFuncao;` (é o que o `index.html` já faz).

---

## 🗃️ Como criar o banco no Supabase

1. Entre no painel do projeto no Supabase.
2. Menu lateral → **SQL Editor** → **New query**.
3. Cole o **`supabase_schema.sql`** inteiro → **Run**. (Cria as tabelas.)
4. Nova query → cole o **`supabase_seed.sql`** inteiro → **Run**. (Insere os dados.)
5. No fim do seed aparece uma conferência. Deve mostrar:

   | tabela | count |
   |---|---|
   | parques | 76 |
   | posts | 24 |
   | comentarios | 17 |

Os dois arquivos podem ser rodados mais de uma vez sem dar erro nem duplicar nada.

### Tabelas criadas

```
parques      -> os 76 parques (id, slug, nome, uf, regiao, lat, lng, hectares, responsavel)
perfis       -> nome/avatar/bio de quem faz login (ligada ao Supabase Auth)
posts        -> postagens do site e as migradas do Ning
comentarios  -> comentários dos posts
curtidas     -> uma curtida por pessoa por post
amizades     -> pedidos de amizade (pendente / aceita / recusada)
```

Mais uma view de apoio, **`vw_posts_completos`**, que já devolve o post junto com o nome do parque e o total de comentários — útil para o feed do fórum não precisar de três consultas.

### Detalhe importante: `autor_id` **e** `autor_nome`

A tabela `posts` tem os dois campos de propósito:

- `autor_id` → preenchido quando quem postou está **logado** no site (vem do Supabase Auth).
- `autor_nome` → usado nos posts **antigos do Ning**, cujos autores ainda não têm conta aqui. Nesses casos `autor_id` fica `NULL`.

O campo `origem` diferencia: `site`, `ning` (migração real) ou `ning_mock` (os dados fictícios). Para limpar só os de teste depois:

```sql
delete from public.posts where origem = 'ning_mock';
```

### Segurança (RLS)

O RLS está ligado em todas as tabelas, com a regra: **todo mundo lê, só quem está logado escreve, e cada pessoa só mexe no que é dela.** Sem isso a chave pública (`anon`) do Supabase não conseguiria ler nada e o site apareceria vazio.

Tem também um *trigger* que **cria o perfil automaticamente** quando alguém se cadastra — serve tanto para o login com Google quanto com e-mail (ajuda na tarefa da Anaya).

---

## ➡️ Próximo passo (Giovanna)

Com o banco criado, a função `fetchParques()` fica assim:

```js
const { data, error } = await supabase
    .from('parques')
    .select('*')
    .order('nome');

if (error) {
    console.error(error);
    return;
}
renderMapMarkers(data);
```

Os nomes das colunas no Supabase são **idênticos** aos campos do `dados.js`, então o resto do código do mapa continua funcionando sem alteração.

---

## ✅ Testes já feitos

- `dados.js` e `dados-posts.js` importados com sucesso como módulos ES.
- `parques.json` e `posts_ning.json` validados como JSON.
- 76 parques, 76 slugs únicos, nenhum id repetido.
- `supabase_schema.sql` e `supabase_seed.sql` executados em um PostgreSQL 16 real, duas vezes cada, sem erro e sem duplicar registros.
- Nenhum post aponta para um `parque_id` inexistente.
