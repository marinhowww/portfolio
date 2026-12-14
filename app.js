/* Portfólio · comportamento. O conteúdo fica na pasta dados/ e é editado pelo painel em /admin. */
(async function(){
  'use strict';
  const get=f=>fetch(`dados/${f}.json`,{cache:'no-cache'}).then(r=>{if(!r.ok)throw new Error(f);return r.json()});
  let perfil,proj,carr;
  try{[perfil,proj,carr]=await Promise.all([get('perfil'),get('projetos'),get('carreira')])}catch(e){document.getElementById('grid').innerHTML='<p>Não foi possível carregar o conteúdo. Recarregue a página.</p>';return}
  const P=perfil,PR=(proj.projetos||[]).map(p=>({categorias:[],imagens:[],celular:[],destaques:[],tecnologias:[],resultados:[],...p})),CAT=[['todos','Todos'],...(P.categorias||[]).map(c=>[c.id,c.nome])];
  const $=s=>document.querySelector(s);
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const wa=`https://wa.me/${P.whatsapp}?text=${encodeURIComponent(P.whatsappTexto||'')}`;
  const live=PR.filter(p=>p.status!=='em-breve');
  let filter='todos',current=null,img=0,tab='caso',device='desk';

  function toast(t){const el=$('#toast');el.textContent=t;el.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('on'),2400)}

  /* ---------- perfil ---------- */
  $('#logoName').textContent=P.nome.split(' ').slice(0,2).join(' ')+' Jr.';
  $('#heroKicker').textContent=`${P.nome} · ${P.titulo}`;
  $('#heroLead').textContent=P.resumo;
  $('#heroLoc').textContent=P.local;
  $('#ftName').textContent=`© ${new Date().getFullYear()} ${P.nome}`;
  $('#heroWa').href=wa;$('#hdTalk').href=wa;
  if(P.curriculo){fetch(P.curriculo,{method:'HEAD'}).then(r=>{if(r.ok){$('#heroCv').href=P.curriculo;$('#heroCv').hidden=false;renderContact(true)}}).catch(()=>{})}
  $('#nums').innerHTML=(P.numeros||[]).map(({numero:n,texto:l},i)=>`<div class="num reveal" style="transition-delay:${i*80}ms"><strong>${esc(n==='auto'?live.length:n)}</strong><span>${esc(l)}</span></div>`).join('');
  function renderContact(cv){
    $('#contactBtns').innerHTML=`<a class="btn accent" href="${wa}" target="_blank" rel="noopener">WhatsApp <span>→</span></a>
      <button class="btn" type="button" data-copy="${esc(P.email)}">${esc(P.email)} <span>copiar</span></button>
      ${P.linkedin?`<a class="btn" href="${esc(P.linkedin)}" target="_blank" rel="noopener">LinkedIn <span>→</span></a>`:''}
      ${P.github?`<a class="btn" href="${esc(P.github)}" target="_blank" rel="noopener">GitHub <span>→</span></a>`:''}
      ${cv?`<a class="btn" href="${esc(P.curriculo)}" target="_blank" rel="noopener">Currículo em PDF <span>↓</span></a>`:''}`;
  }
  renderContact(false);

  /* ---------- texto digitando ---------- */
  (function type(){const el=$('#typed'),words=P.frases;let w=0,i=0,del=false;
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){el.textContent=words[0];return}
    (function step(){const word=words[w];el.textContent=word.slice(0,i);
      if(!del&&i<word.length){i++;return setTimeout(step,65)}
      if(!del){del=true;return setTimeout(step,1700)}
      if(i>0){i--;return setTimeout(step,30)}
      del=false;w=(w+1)%words.length;setTimeout(step,250)})();
  })();

  /* ---------- pilha de prints no topo ---------- */
  const stack=$('#stack');
  stack.innerHTML=live.filter(p=>p.capa).slice(0,3).map(p=>`<div class="shot" data-open="${p.id}"><div class="bar"><i></i><i></i><i></i></div><img src="${esc(p.capa)}" alt="" loading="eager"><span class="lbl">${esc(p.titulo)}</span></div>`).join('');
  stack.addEventListener('mousemove',e=>{const r=stack.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    [...stack.children].forEach((s,i)=>{const d=(i+1)*8,rot=[-4,3,-1][i];s.style.transform=`translate(${x*d}px,${y*d}px) rotate(${rot+x*2}deg)`})});
  stack.addEventListener('mouseleave',()=>[...stack.children].forEach(s=>s.style.transform=''));

  /* ---------- projetos ---------- */
  function renderFilters(){
    $('#filters').innerHTML=CAT.map(([k,l])=>{const n=k==='todos'?PR.length:PR.filter(p=>p.categorias.includes(k)).length;if(!n)return '';return `<button class="chip${filter===k?' on':''}" role="tab" aria-selected="${filter===k}" data-filter="${k}">${esc(l)}<b>${n}</b></button>`}).join('');
  }
  function renderGrid(){
    $('#grid').innerHTML=PR.map((p,i)=>{const soon=p.status==='em-breve';
      return `<${soon?'div':'button type="button"'} class="card reveal${soon?' soon':''}" ${soon?'':`data-open="${p.id}"`} data-cats="${p.categorias.join(' ')}" style="transition-delay:${(i%3)*80}ms">
        <div class="card-img">${soon?`<span class="emoji" aria-hidden="true">${p.icone||'✦'}</span>`:`<img src="${esc(p.capa)}" alt="Tela do projeto ${esc(p.titulo)}" loading="lazy">`}<span class="pill ${soon?'soon':'live'}">${soon?'Em breve':'Demo no ar'}</span></div>
        <div class="card-body"><h3>${esc(p.titulo)}</h3><p class="card-sub">${esc(p.subtitulo)}</p><p>${esc(p.resumo)}</p>
        ${p.tecnologias.length?`<div class="tags">${p.tecnologias.slice(0,4).map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div>`:''}
        ${soon?'':'<span class="more">Ver o caso →</span>'}</div></${soon?'div':'button'}>`}).join('');
    applyFilter();observe();
  }
  function applyFilter(){document.querySelectorAll('#grid .card').forEach(c=>c.classList.toggle('hide',filter!=='todos'&&!c.dataset.cats.split(' ').includes(filter)))}

  /* ---------- experiência e competências ---------- */
  $('#tl').innerHTML=(carr.experiencia||[]).map(x=>`<li class="reveal"><span class="when">${esc(x.quando)}</span><div><h3>${esc(x.cargo)}</h3><p class="where">${esc(x.onde)}</p><p>${esc(x.texto)}</p></div></li>`).join('');
  $('#skills').innerHTML=(carr.competencias||[]).map(({grupo:t,itens:l=[]},i)=>`<div class="skill reveal" style="transition-delay:${i*80}ms"><h3>${esc(t)}</h3><ul>${l.map(s=>`<li>${esc(s)}</li>`).join('')}</ul></div>`).join('');

  /* ---------- página do caso ---------- */
  function openCase(id,push=true){
    const p=PR.find(x=>x.id===id&&x.status!=='em-breve');if(!p)return;
    current=p;img=0;tab='caso';device=innerWidth<700?'mob':'desk';
    if(push&&location.hash!==`#/projeto/${id}`)history.pushState({case:id},'',`#/projeto/${id}`);
    document.title=`${p.titulo} · ${P.nome}`;
    renderCase();const el=$('#case');el.hidden=false;el.scrollTop=0;document.body.classList.add('locked');el.querySelector('.case-bar button')?.focus();
  }
  function closeCase(push=true){if($('#case').hidden)return;$('#case').hidden=true;$('#case').innerHTML='';document.body.classList.remove('locked');document.title=`${P.nome} · Portfólio`;
    if(push)history.pushState({},'',location.pathname+location.search+'#projetos');current=null}
  function renderCase(){
    const p=current,i=live.indexOf(p),prev=live[(i-1+live.length)%live.length],next=live[(i+1)%live.length];
    const gallery=p.imagens.length?`<div class="gal-main"><img src="${esc(p.imagens[img])}" alt="Tela ${img+1} de ${p.imagens.length} do projeto ${esc(p.titulo)}" data-zoom="${esc(p.imagens[img])}">${p.imagens.length>1?`<button class="gal-nav prev" data-gal="-1" aria-label="Imagem anterior">‹</button><button class="gal-nav next" data-gal="1" aria-label="Próxima imagem">›</button>`:''}<span class="gal-count">${img+1}/${p.imagens.length}</span></div>
      <div class="thumbs">${p.imagens.map((s,k)=>`<button class="${k===img?'on':''}" data-thumb="${k}" aria-label="Ver imagem ${k+1}"><img src="${esc(s)}" alt="" loading="lazy"></button>`).join('')}</div>`:'';
    const phones=p.celular?.length?`<div class="phones">${p.celular.map(s=>`<div class="phone"><img src="${esc(s)}" alt="Tela no celular" loading="lazy" data-zoom="${esc(s)}"></div>`).join('')}</div>`:'';
    const caseBody=`${gallery}${phones}
      <div class="case-cols">
        ${p.problema?`<div class="block"><h2>O problema</h2><p>${esc(p.problema)}</p></div>`:''}
        ${p.solucao?`<div class="block"><h2>A solução</h2><p>${esc(p.solucao)}</p></div>`:''}
        ${p.destaques.length?`<div class="block full"><h2>Destaques</h2><ul class="hl">${p.destaques.map(d=>`<li>${esc(d)}</li>`).join('')}</ul></div>`:''}
        ${p.resultados?.length?`<div class="block full"><h2>Resultados</h2><div class="res">${p.resultados.map(r=>`<div>${esc(r)}</div>`).join('')}</div></div>`:''}
        ${p.tecnologias.length?`<div class="block full"><h2>Tecnologias</h2><div class="tags">${p.tecnologias.map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div></div>`:''}
      </div>`;
    const liveBody=p.demo?`<div class="live-bar"><div class="seg" role="group" aria-label="Tamanho da tela"><button class="${device==='desk'?'on':''}" data-device="desk">Computador</button><button class="${device==='mob'?'on':''}" data-device="mob">Celular</button></div>
      <a class="btn small ghost" href="${esc(p.demo)}" target="_blank" rel="noopener">Abrir em nova aba ↗</a></div>
      <div class="frame ${device}"><div class="fbar"><i></i><i></i><i></i><span>${esc(p.demo)}</span></div><iframe src="${esc(p.demo)}" title="Demonstração ao vivo: ${esc(p.titulo)}" loading="lazy"></iframe></div>
      ${p.nota?`<p class="note">${esc(p.nota)}</p>`:''}`:'<p class="note">Demonstração em breve.</p>';
    $('#case').innerHTML=`<div class="case-bar"><button class="btn small ghost" data-close aria-label="Voltar aos projetos">← Projetos</button><span class="grow"></span>${p.demo?`<a class="btn small accent" href="${esc(p.demo)}" target="_blank" rel="noopener">Abrir demo ↗</a>`:''}</div>
      <div class="case-in"><div class="case-head"><div><p class="kicker">${esc(p.categorias.map(c=>(CAT.find(x=>x[0]===c)||[])[1]).filter(Boolean).join(' · '))}</p><h1 id="caseTitle">${esc(p.titulo)}</h1><p class="sub">${esc(p.resumo)}</p>
        <div class="meta">${p.ano?`<span>Ano <b>${esc(p.ano)}</b></span>`:''}${p.papel?`<span>Papel <b>${esc(p.papel)}</b></span>`:''}<span>Status <b>Demo no ar</b></span></div></div></div>
        <div class="tabs" role="tablist"><button role="tab" class="${tab==='caso'?'on':''}" aria-selected="${tab==='caso'}" data-tab="caso">O caso</button>${p.demo?`<button role="tab" class="${tab==='live'?'on':''}" aria-selected="${tab==='live'}" data-tab="live">Testar aqui</button>`:''}</div>
        <div>${tab==='caso'?caseBody:liveBody}</div>
        <div class="case-next">${live.length>1?`<button data-open="${prev.id}"><small>← Anterior</small><b>${esc(prev.titulo)}</b></button><button class="r" data-open="${next.id}"><small>Próximo →</small><b>${esc(next.titulo)}</b></button>`:''}</div>
      </div>`;
  }
  function setImg(k){const n=current.imagens.length;img=(k+n)%n;const main=$('.gal-main img');if(!main)return renderCase();main.src=current.imagens[img];main.dataset.zoom=current.imagens[img];main.alt=`Tela ${img+1} de ${n} do projeto ${current.titulo}`;$('.gal-count').textContent=`${img+1}/${n}`;document.querySelectorAll('.thumbs button').forEach((b,i)=>b.classList.toggle('on',i===img));document.querySelector('.thumbs button.on')?.scrollIntoView({block:'nearest',inline:'nearest'})}

  /* ---------- eventos ---------- */
  document.addEventListener('click',e=>{
    const t=e.target;
    const f=t.closest('[data-filter]');if(f){filter=f.dataset.filter;renderFilters();applyFilter();return}
    const o=t.closest('[data-open]');if(o){openCase(o.dataset.open);return}
    if(t.closest('[data-close]'))return closeCase();
    const g=t.closest('[data-gal]');if(g)return setImg(img+Number(g.dataset.gal));
    const th=t.closest('[data-thumb]');if(th)return setImg(Number(th.dataset.thumb));
    const tb=t.closest('[data-tab]');if(tb){tab=tb.dataset.tab;renderCase();return}
    const dv=t.closest('[data-device]');if(dv){device=dv.dataset.device;const fr=$('.frame');fr.className=`frame ${device}`;document.querySelectorAll('[data-device]').forEach(b=>b.classList.toggle('on',b.dataset.device===device));return}
    const z=t.closest('[data-zoom]');if(z){const lb=$('#lightbox');lb.innerHTML=`<img src="${esc(z.dataset.zoom)}" alt="Imagem ampliada">`;lb.hidden=false;return}
    if(t.closest('#lightbox')){$('#lightbox').hidden=true;return}
    const c=t.closest('[data-copy]');if(c){navigator.clipboard?.writeText(c.dataset.copy).then(()=>toast('E-mail copiado'),()=>toast(c.dataset.copy));return}
  });
  document.addEventListener('keydown',e=>{
    if(!$('#lightbox').hidden&&e.key==='Escape'){$('#lightbox').hidden=true;return}
    if(!current)return;
    if(e.key==='Escape')closeCase();
    if(tab==='caso'&&e.key==='ArrowRight'&&current.imagens.length)setImg(img+1);
    if(tab==='caso'&&e.key==='ArrowLeft'&&current.imagens.length)setImg(img-1);
  });
  // toque: arrastar para o lado troca a imagem
  let sx=null;document.addEventListener('touchstart',e=>{if(e.target.closest('.gal-main'))sx=e.touches[0].clientX},{passive:true});
  document.addEventListener('touchend',e=>{if(sx==null)return;const dx=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(dx)>50)setImg(img+(dx<0?1:-1))},{passive:true});
  window.addEventListener('popstate',route);
  function route(){const m=location.hash.match(/^#\/projeto\/([\w-]+)/);if(m)openCase(m[1],false);else closeCase(false)}

  $('#themeBtn').addEventListener('click',()=>{const r=document.documentElement,n=r.dataset.theme==='dark'?'light':'dark';r.dataset.theme=n;try{localStorage.setItem('pf_theme',n)}catch{}document.querySelector('meta[name=theme-color]').content=n==='dark'?'#0c0f0e':'#f5f4f0'});

  /* ---------- cabeçalho e animações ---------- */
  const hd=$('#hd');addEventListener('scroll',()=>hd.classList.toggle('scrolled',scrollY>10),{passive:true});
  const links=[...document.querySelectorAll('.hd-nav a')];
  const secObs=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+en.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
  document.querySelectorAll('section.sec').forEach(s=>secObs.observe(s));
  const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}}),{rootMargin:'0px 0px -8% 0px'}):null;
  function observe(){document.querySelectorAll('.reveal:not(.in)').forEach(el=>io?io.observe(el):el.classList.add('in'))}

  renderFilters();renderGrid();observe();route();
})();
