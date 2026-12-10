# Design — Clara

Arquivos novos na raiz do projeto. Não substituem index.html ou arquivos das colegas.

- `design-clara.css`: paleta e estilos isolados dos componentes.
- `componentes.js`: componente PostCard reutilizável, em JavaScript puro, com HTML criado por DOM e classes Tailwind.
- `preview-clara.html`: demonstração independente. Abra no navegador com internet (CDNs).

## Integração pela Kamilly
Na página do fórum ou parque, use as dependências já existentes (não duplique):

```html
<script src="https://cdn.tailwindcss.com"></script>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="design-clara.css">
```

No corpo da página, depois de carregar o componente:

```html
<section id="publicacoes" class="space-y-4"></section>
<script src="componentes.js"></script>
<script>
const post = {id: 1, nome: 'Ana', foto: '', texto: 'Minha experiência no parque', parque: 'Parque Nacional da Tijuca', data: 'Hoje', curtidas: 0, comentarios: 0, curtido: false};
document.getElementById('publicacoes').append(ParquesUI.PostCard(post));
</script>
```

A função recebe `post` e opcionalmente `{onLike, onComment}`. As callbacks recebem respectivamente `{id, curtido}` e `{id, texto}` e podem retornar Promises. Devem rejeitar em caso de falha no banco. Sem callbacks, interações são apenas locais e somem ao recarregar. Comentários já existentes e autenticação ficam a cargo da integração. Use dados reais somente após definir o esquema com Giovanna e Anaya. Textos são inseridos via textContent, sem HTML de usuários. O estilo `.pn-theme` é opcional para o fundo da página. Não é necessário alterar o mapa.

## Identidade
Floresta #254D3A; sálvia #A5BE91; creme #F5F2E9; terracota #E9A66C; branco #FFFFFF; texto #26352E. Inter, cantos arredondados, ícones Font Awesome, espaçamento generoso. Terracota apenas em destaques, com texto escuro.

## Envio
Crie uma branch feature/design-clara a partir da main atualizada. Copie estes quatro arquivos para a raiz. Abra preview-clara.html, teste curtidas, comentários e largura mobile. Faça commit apenas destes arquivos e abra PR para main. Não faça merge sem revisão.
