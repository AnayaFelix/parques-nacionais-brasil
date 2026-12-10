/* Componentes de design — Parques Nacionais do Brasil. Sem dependências JS. */
(() => {
  const el = (tag, classes, text) => { const n = document.createElement(tag); n.className = classes; if (text != null) n.textContent = text; return n; };
  const icon = (name) => { const i = el('i', `fa-solid ${name}`); i.setAttribute('aria-hidden','true'); return i; };
  function button(label, name) { const b = el('button','pn-action inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold'); b.type='button'; b.append(icon(name), el('span','',label)); return b; }
  function avatar(nome, foto) { const a=el('div','pn-avatar flex h-12 w-12 shrink-0 items-center justify-center rounded-full overflow-hidden font-bold'); a.textContent=String(nome).trim().split(/\s+/).slice(0,2).map(v=>v[0]).join('').toUpperCase() || '?'; if(foto){ const img=el('img','h-full w-full object-cover'); img.alt=''; img.addEventListener('load',()=>a.replaceChildren(img)); img.src=foto; } return a; }
  function PostCard(post={}, handlers={}) {
    const {id, nome='Visitante', foto='', texto='', parque='', data='', curtidas=0, comentarios=0, curtido=false}=post;
    const card=el('article','pn-card rounded-2xl p-5 sm:p-6');
    const head=el('header','flex items-center gap-3'); const info=el('div','min-w-0 flex-1'); info.append(el('h3','pn-title font-semibold break-words',nome),el('p','pn-muted text-xs',data)); head.append(avatar(nome,foto),info); card.append(head);
    if(parque){const tag=el('p','pn-tag mt-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold');tag.append(icon('fa-location-dot'),document.createTextNode(parque));card.append(tag);}
    card.append(el('p','mt-4 whitespace-pre-wrap break-words text-sm leading-relaxed',texto));
    const foot=el('footer','pn-footer mt-5 flex flex-wrap items-center gap-2 pt-3');
    let liked=Boolean(curtido), count=Math.max(0,Number(curtidas)||0), busy=false;
    const like=button('', 'fa-heart'), comment=button('', 'fa-comment');
    const update=()=>{like.setAttribute('aria-pressed',String(liked));like.lastChild.textContent=`Curtir · ${count}`;};update();
    comment.lastChild.textContent=`Comentar · ${Math.max(0,Number(comentarios)||0)}`;
    const status=el('p','pn-muted text-xs');status.setAttribute('role','status');
    like.addEventListener('click',async()=>{if(busy)return; busy=true;like.disabled=true;status.textContent='';const next=!liked;try{if(handlers.onLike)await handlers.onLike({id,curtido:next});liked=next;count=Math.max(0,count+(next?1:-1));update();}catch{status.textContent='Não foi possível registrar a curtida.';}finally{busy=false;like.disabled=false;}});
    const area=el('section','mt-3');area.hidden=true;const form=el('form','flex flex-col gap-2');const label=el('label','text-sm font-semibold','Seu comentário');const input=el('textarea','pn-input w-full rounded-lg p-3 text-sm');input.rows=3;input.required=true;input.maxLength=2000;label.append(input);const send=el('button','pn-primary self-end rounded-lg px-4 py-2 text-sm font-semibold','Publicar comentário');send.type='submit';form.append(label,send);const list=el('div','mt-3 space-y-2');area.append(form,list);
    comment.setAttribute('aria-expanded','false');comment.addEventListener('click',()=>{area.hidden=!area.hidden;comment.setAttribute('aria-expanded',String(!area.hidden));if(!area.hidden)input.focus();});
    let total=Math.max(0,Number(comentarios)||0);form.addEventListener('submit',async e=>{e.preventDefault();const text=input.value.trim();if(!text)return;send.disabled=true;status.textContent='';try{if(handlers.onComment)await handlers.onComment({id,texto:text});list.append(el('p','pn-comment rounded-lg p-3 text-sm break-words',text));total++;comment.lastChild.textContent=`Comentar · ${total}`;input.value='';}catch{status.textContent='Não foi possível publicar o comentário.';}finally{send.disabled=false;}});
    foot.append(like,comment);card.append(foot,area,status);return card;
  }
  window.ParquesUI=Object.freeze({PostCard});
})();
