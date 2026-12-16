/* Componentes de design — Parques Nacionais do Brasil. */
(() => {
  const el = (tag, classes, text) => {
    const n = document.createElement(tag);
    n.className = classes;
    if (text != null) n.textContent = text;
    return n;
  };

  const icon = (name) => {
    const i = el('i', `fa-solid ${name}`);
    i.setAttribute('aria-hidden', 'true');
    return i;
  };

  function button(label, name) {
    const b = el('button', 'pn-action inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold');
    b.type = 'button';
    b.append(icon(name), el('span', '', label));
    return b;
  }

  function avatar(nome, foto) {
    const a = el('div', 'pn-avatar flex h-12 w-12 shrink-0 items-center justify-center rounded-full overflow-hidden font-bold');
    a.textContent = String(nome || '?')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map(v => v[0])
      .join('')
      .toUpperCase() || '?';

    if (foto) {
      const img = el('img', 'h-full w-full object-cover');
      img.alt = '';
      img.addEventListener('load', () => a.replaceChildren(img));
      img.src = foto;
    }
    return a;
  }

  function PostCard(post = {}, handlers = {}) {
    const {
      id,
      nome = 'Visitante',
      foto = '',
      texto = '',
      parque = '',
      data = '',
      curtidas = 0,
      comentarios = 0,
      curtido = false,
      comentariosLista = [],
      podeApagar = false
    } = post;

    const card = el('article', 'pn-card rounded-2xl p-5 sm:p-6');

    // Cabeçalho
    const head = el('header', 'flex items-center gap-3');
    const info = el('div', 'min-w-0 flex-1');
    info.append(
      el('h3', 'pn-title font-semibold break-words', nome),
      el('p', 'pn-muted text-xs', data)
    );
    head.append(avatar(nome, foto), info);

    // Botão apagar post (se permitido)
    if (podeApagar && handlers.onDeletePost) {
      const delBtn = el('button', 'text-xs text-red-600 hover:text-red-800 font-semibold ml-auto');
      delBtn.type = 'button';
      delBtn.textContent = 'Apagar';
      delBtn.addEventListener('click', async () => {
        if (!confirm('Apagar esta postagem?')) return;
        try {
          await handlers.onDeletePost({ id });
          card.remove();
        } catch {
          alert('Não foi possível apagar a postagem.');
        }
      });
      head.append(delBtn);
    }
    card.append(head);

    // Tag do parque
    if (parque) {
      const tag = el('p', 'pn-tag mt-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold');
      tag.append(icon('fa-location-dot'), document.createTextNode(parque));
      card.append(tag);
    }

    // Texto
    card.append(el('p', 'mt-4 whitespace-pre-wrap break-words text-sm leading-relaxed', texto));

    // Rodapé com curtir e comentar
    const foot = el('footer', 'pn-footer mt-5 flex flex-wrap items-center gap-2 pt-3');
    let liked = Boolean(curtido);
    let count = Math.max(0, Number(curtidas) || 0);
    let busy = false;

    const like = button('', 'fa-heart');
    const comment = button('', 'fa-comment');

    const update = () => {
      like.setAttribute('aria-pressed', String(liked));
      like.lastChild.textContent = `Curtir · ${count}`;
    };
    update();
    comment.lastChild.textContent = `Comentar · ${Math.max(0, Number(comentarios) || 0)}`;

    const status = el('p', 'pn-muted text-xs');
    status.setAttribute('role', 'status');

    like.addEventListener('click', async () => {
      if (busy) return;
      busy = true;
      like.disabled = true;
      status.textContent = '';
      const next = !liked;
      try {
        if (handlers.onLike) await handlers.onLike({ id, curtido: next });
        liked = next;
        count = Math.max(0, count + (next ? 1 : -1));
        update();
      } catch {
        status.textContent = 'Não foi possível registrar a curtida.';
      } finally {
        busy = false;
        like.disabled = false;
      }
    });

    // Área de comentários
    const area = el('section', 'mt-3');
    area.hidden = true;

    const form = el('form', 'flex flex-col gap-2');
    const label = el('label', 'text-sm font-semibold', 'Seu comentário');
    const input = el('textarea', 'pn-input w-full rounded-lg p-3 text-sm');
    input.rows = 3;
    input.required = true;
    input.maxLength = 2000;
    label.append(input);

    const send = el('button', 'pn-primary self-end rounded-lg px-4 py-2 text-sm font-semibold', 'Publicar comentário');
    send.type = 'submit';
    form.append(label, send);

    const list = el('div', 'mt-3 space-y-2');

    // Renderiza comentários existentes
    function renderComentario(c) {
      const item = el('div', 'pn-comment rounded-lg p-3 text-sm break-words flex justify-between items-start gap-2');
      const textWrap = el('div', '');
      textWrap.append(
        el('p', 'font-semibold text-xs text-stone-600', c.nome),
        el('p', 'mt-1', c.texto)
      );
      item.append(textWrap);

      if (handlers.onDeleteComment && c.id) {
        const delCom = el('button', 'text-xs text-red-600 hover:text-red-800 font-semibold shrink-0');
        delCom.type = 'button';
        delCom.textContent = 'Apagar';
        delCom.addEventListener('click', async () => {
          try {
            await handlers.onDeleteComment({ id: c.id });
            item.remove();
            total = Math.max(0, total - 1);
            comment.lastChild.textContent = `Comentar · ${total}`;
          } catch {
            alert('Não foi possível apagar o comentário.');
          }
        });
        item.append(delCom);
      }
      return item;
    }

    comentariosLista.forEach(c => list.append(renderComentario(c)));

    area.append(form, list);

    comment.setAttribute('aria-expanded', 'false');
    comment.addEventListener('click', () => {
      area.hidden = !area.hidden;
      comment.setAttribute('aria-expanded', String(!area.hidden));
      if (!area.hidden) input.focus();
    });

    let total = Math.max(0, Number(comentarios) || 0);

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const text = input.value.trim();
      if (!text) return;
      send.disabled = true;
      status.textContent = '';
      try {
        if (handlers.onComment) await handlers.onComment({ id, texto: text });
        list.append(renderComentario({ nome: 'Você', texto: text }));
        total++;
        comment.lastChild.textContent = `Comentar · ${total}`;
        input.value = '';
      } catch {
        status.textContent = 'Não foi possível publicar o comentário.';
      } finally {
        send.disabled = false;
      }
    });

    foot.append(like, comment);
    card.append(foot, area, status);
    return card;
  }

  window.ParquesUI = Object.freeze({ PostCard });
})();
