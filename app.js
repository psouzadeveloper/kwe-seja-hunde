const deities=[
["Exu","Mensageiro e guardião dos caminhos e das encruzilhadas; comunicação e movimento."],
["Ogum","Ferro, trabalho e abertura de caminhos; força de quem constrói e protege."],
["Oxóssi","Matas, caça e conhecimento; fartura e atenção ao que a floresta ensina."],
["Xangô","Trovão, fogo e justiça; equilíbrio, palavra e responsabilidade."],
["Oxum","Águas doces, cuidado e fertilidade; doçura que também é força."],
["Iemanjá","Mar e maternidade; acolhimento e memória das águas grandes."],
["Iansã","Ventos e tempestades; coragem, mudança e movimento."],
["Oxalá","Criação, paz e paciência; o branco da calma e do respeito."],
["Obaluaiê / Omolu","Terra, doença e cura; humildade diante dos ciclos da vida."],
["Ossaim","Folhas e ervas; o saber das plantas guardado com cuidado."],
["Nanã","Águas paradas e ancestralidade antiga; sabedoria do tempo."],
["Ibejis","Infância, alegria e dupla proteção; leveza e começo."]];
const deityGrid=document.getElementById('deityGrid');if(deityGrid)deityGrid.innerHTML=deities.map(d=>`<article><p class="tag">APRESENTAÇÃO GERAL</p><h3>${d[0]}</h3><p>${d[1]}</p></article>`).join('');
const dict=[["Axé","Força vital que circula e sustenta pessoas, comunidade e divindades."],
["Terreiro","Casa/comunidade religiosa onde o culto acontece."],
["Casa de axé","O terreiro entendido como família espiritual e espaço sagrado."],
["Fundamento","Conhecimento e prática transmitidos na vivência e na iniciação."],
["Ialorixá / Babalorixá","Sacerdotisa / sacerdote que conduz uma casa (nomes variam por nação)."],
["Filho/filha de santo","Pessoa iniciada e vinculada a uma casa e a uma divindade."],
["Ebó","Oferenda/ritual de cuidado e equilíbrio, orientado pela casa."],
["Festa pública","Celebração aberta a visitantes, nos termos definidos pela casa."],
["Agô","Pedido de licença ao entrar ou passar — respeito em forma de palavra."],
["Motumbá","Saudação de respeito aos mais velhos em algumas tradições."],
["Orixá / Vodum / Inquice","Divindades conforme a nação: Ketu, Jeje e Angola, respectivamente."],
["Ervas / folhas","Plantas de uso sagrado e de cuidado, com saber transmitido pelos mais velhos."]];
const list=document.getElementById('dictList');
function renderDict(q=''){if(!list)return;list.innerHTML=dict.filter(d=>(d[0]+d[1]).toLowerCase().includes(q.toLowerCase())).map(d=>`<article><strong>${d[0]}</strong><p>${d[1]}</p></article>`).join('')||'<p>Nenhuma palavra encontrada.</p>';}
renderDict();const dictSearch=document.getElementById('dictSearch');if(dictSearch)dictSearch.addEventListener('input',e=>renderDict(e.target.value));
const btn=document.getElementById('menuBtn'),nav=document.getElementById('nav');
if(btn&&nav)btn.addEventListener('click',()=>{const o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
if(nav)nav.addEventListener('click',()=>{nav.classList.remove('open');btn.setAttribute('aria-expanded','false')});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
addEventListener('scroll',()=>{const h=document.documentElement;const prog=document.querySelector('.progress');if(prog)prog.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';},{passive:true});

/* Notícias da Cultura Afro — fonte oficial Prefeitura de Poços de Caldas
   Varredura ampla e automática: busca por termos afro em todo o acervo de
   notícias da Prefeitura (inclusive notícias antigas, de anos anteriores,
   mesmo com a data já passada, para a grade ficar preenchida), páginas
   profundas da categoria Cultura, recentes e RSS. Somente cultura
   afro e matriz africana. Atualiza ao abrir, a cada 30 min e ao voltar à aba.
   Cache local 30 min. Somente notícias reais do domínio oficial. */
const AFRO_NEWS={
  categoriaUrl:'https://pocosdecaldas.mg.gov.br/categorias-noticias/cultura/',
  api:'https://pocosdecaldas.mg.gov.br/wp-json/wp/v2',
  rss:'https://pocosdecaldas.mg.gov.br/categorias-noticias/cultura/feed/',
  cacheKey:'kwe-prefeitura-cultura-afro-cache-v2',
  ttlMs:30*60*1000,
  max:9,
  taxonomyPages:8,
  searchTerms:['cultura afro','matriz africana','candomblé','umbanda','consciência negra','novembro afro','novembro negro','afoxé','capoeira','congada','quilombo','ancestralidade','terreiro','orixás','encontro de ogãs','festa black','cultura negra','igualdade racial']
};
const AFRO_KEYWORDS=['cultura afro','afro-brasileir','afrobrasileir','matriz africana','matrizes africanas','candomble','umbanda','terreiro','orixa','vodum','inquice','ancestralidade','quilombo','quilombola','consciencia negra','novembro negro','novembro afro','negritude','festa black','baile black','black music','capoeira','congada','mocambique','afoxe','samba de roda','maracatu','jongo','religiao de matriz','povo de santo','povos de terreiro','casa de axe','axe','ogum','oxum','iemanja','xango','iansa','oxala','exu','obaluaie','omolu','nana','ossaim','oxossi','logun','ibeji','erês','eres','caboclo','preto velho','cultura negra','povo negro','populacao negra','identidade negra','igualdade racial','racismo','antirracista','oga','ogas','africa','africano','africana','afro'];
function afroNormalize(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()}
function isAfroNews(title,summary){
  const text=' '+afroNormalize(title+' '+summary)+' ';
  return AFRO_KEYWORDS.some(k=>{
    const key=afroNormalize(k);
    return new RegExp('(^|[^a-z0-9])'+key.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'([^a-z0-9]|$)').test(text);
  });
}
function afroStrip(value){const el=document.createElement('textarea');el.innerHTML=String(value||'').replace(/<[^>]*>/g,' ');return el.value.replace(/\s+/g,' ').replace(/\[\s*…\s*\]|\[\.\.\.\]/g,'').trim()}
function afroSummary(value,max=220){const t=afroStrip(value);if(t.length<=max)return t;const c=t.slice(0,max);return c.slice(0,Math.max(0,c.lastIndexOf(' '))).trim()+'…'}
function afroValidUrl(v){try{const u=new URL(String(v||''));return u.protocol==='https:'&&u.hostname==='pocosdecaldas.mg.gov.br'}catch{return false}}
function afroEsc(s){return String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function afroDate(v){const d=new Date(v);return Number.isNaN(d.getTime())?'':d.toLocaleDateString('pt-BR',{day:'2-digit',month:'short',year:'numeric'})}
function afroNormalizePost(post){
  if(!post||!afroValidUrl(post.link))return null;
  const titulo=afroStrip(post.title&&post.title.rendered);
  const resumo=afroSummary(post.excerpt&&post.excerpt.rendered);
  if(!titulo||!isAfroNews(titulo,resumo))return null;
  const media=post._embedded&&post._embedded['wp:featuredmedia']&&post._embedded['wp:featuredmedia'][0];
  const sizes=media&&media.media_details&&media.media_details.sizes;
  let image=(sizes&&((sizes.medium_large&&sizes.medium_large.source_url)||(sizes.large&&sizes.large.source_url)||(sizes.medium&&sizes.medium.source_url)))||(media&&media.source_url)||'';
  if(!afroValidUrl(image))image='';
  return {titulo,resumo:resumo||'Leia a matéria completa no site oficial da Prefeitura.',imagem:image,data:post.date||'',url:post.link};
}
async function afroFetch(url,timeoutMs=12000){
  const c=new AbortController();const t=setTimeout(()=>c.abort(),timeoutMs);
  try{return await fetch(url,{signal:c.signal,headers:{Accept:'application/json, application/rss+xml, text/xml, */*'}})}
  finally{clearTimeout(t)}
}
const AFRO_FIELDS='_fields=id,date,link,title,excerpt,class_list,_embedded';
async function afroFetchPosts(url){
  const res=await afroFetch(url);
  if(!res.ok)throw new Error('noticias '+res.status);
  const posts=await res.json();
  return Array.isArray(posts)?posts:[];
}
/* Busca por termos afro em todo o acervo (anos anteriores incluídos):
   é o que preenche a grade mesmo quando não há notícia recente. */
async function afroViaSearch(){
  const results=await Promise.allSettled(AFRO_NEWS.searchTerms.map(term=>
    afroFetchPosts(`${AFRO_NEWS.api}/noticias?search=${encodeURIComponent(term)}&per_page=20&orderby=relevance&order=desc&_embed=wp:featuredmedia&${AFRO_FIELDS}`)
  ));
  const ok=results.filter(r=>r.status==='fulfilled');
  if(!ok.length)throw new Error('busca indisponível');
  return ok.flatMap(r=>r.value).map(afroNormalizePost).filter(Boolean);
}
/* Categoria Cultura em profundidade: várias páginas para trás no tempo. */
async function afroViaTaxonomyDeep(collected){
  const tr=await afroFetch(`${AFRO_NEWS.api}/categorias-noticias?slug=cultura&_fields=id,slug,name`);
  if(!tr.ok)throw new Error('taxonomia '+tr.status);
  const terms=await tr.json();
  const term=Array.isArray(terms)&&terms.find(t=>t.slug==='cultura');
  if(!term||!term.id)throw new Error('categoria cultura não encontrada');
  const items=[];
  for(let page=1;page<=AFRO_NEWS.taxonomyPages;page++){
    if(collected.size+items.length>=AFRO_NEWS.max)break;
    let posts;
    try{
      posts=await afroFetchPosts(`${AFRO_NEWS.api}/noticias?categorias-noticias=${encodeURIComponent(term.id)}&per_page=50&page=${page}&orderby=date&order=desc&_embed=wp:featuredmedia&${AFRO_FIELDS}`);
    }catch(e){ if(page===1)throw e; break; }
    if(!posts.length)break;
    items.push(...posts.map(afroNormalizePost).filter(Boolean));
    if(posts.length<50)break;
  }
  return items;
}
async function afroViaScan(){
  const posts=await afroFetchPosts(`${AFRO_NEWS.api}/noticias?per_page=100&orderby=date&order=desc&_embed=wp:featuredmedia&${AFRO_FIELDS}`);
  return posts
    .filter(p=>Array.isArray(p.class_list)&&p.class_list.includes('categoria-noticias-cultura'))
    .map(afroNormalizePost).filter(Boolean);
}
async function afroViaRss(){
  const res=await afroFetch(AFRO_NEWS.rss);
  if(!res.ok)throw new Error('rss '+res.status);
  const xml=new DOMParser().parseFromString(await res.text(),'text/xml');
  if(xml.querySelector('parsererror'))throw new Error('rss inválido');
  return [...xml.querySelectorAll('item')].map(item=>{
    const link=(item.querySelector('link')?.textContent||'').trim();
    const titulo=afroStrip(item.querySelector('title')?.textContent||'');
    const resumo=afroSummary(item.querySelector('description')?.textContent||'');
    if(!titulo||!afroValidUrl(link)||!isAfroNews(titulo,resumo))return null;
    let image=item.querySelector('enclosure')?.getAttribute('url')||'';
    if(!afroValidUrl(image))image='';
    const pub=item.querySelector('pubDate')?.textContent||'';
    return {titulo,resumo:resumo||'Leia a matéria completa no site oficial da Prefeitura.',imagem:image,data:pub?new Date(pub).toISOString():'',url:link};
  }).filter(Boolean);
}
function afroRender(items,state){
  const grid=document.getElementById('afroNewsGrid');
  const status=document.getElementById('afroNewsStatus');
  if(!grid)return;
  if(items&&items.length){
    grid.innerHTML=items.map(n=>`<article class="news-card">${n.imagem?`<img src="${afroEsc(n.imagem)}" alt="" loading="lazy" decoding="async" onerror="this.remove()">`:''}<p class="tag">FONTE OFICIAL · PREFEITURA${n.data?' · '+afroEsc(afroDate(n.data)):''}</p><h3>${afroEsc(n.titulo)}</h3><p>${afroEsc(n.resumo)}</p><a class="btn gold" target="_blank" rel="noopener" href="${afroEsc(n.url)}">Ler na Prefeitura ↗</a></article>`).join('');
    if(status)status.textContent=state==='cache'?'Notícias da cultura afro da Prefeitura de Poços de Caldas, incluindo publicações de anos anteriores. Atualização automática.':'Notícias da cultura afro da Prefeitura de Poços de Caldas, incluindo publicações de anos anteriores. Atualização automática.';
  }else{
    grid.innerHTML=`<article class="news-empty"><h3>Nenhuma notícia afro encontrada na Prefeitura</h3><p>No momento, não há notícias de cultura afro, matriz africana, Candomblé, Umbanda ou afins por aqui. Quando a Prefeitura publicar, elas aparecem nesta área automaticamente.</p><a class="btn gold" target="_blank" rel="noopener" href="${AFRO_NEWS.categoriaUrl}">Ver Cultura na Prefeitura ↗</a></article>`;
    if(status)status.textContent='Fonte oficial: Prefeitura de Poços de Caldas · notícias da cultura afro.';
  }
}
function afroReadCache(){try{const r=JSON.parse(localStorage.getItem(AFRO_NEWS.cacheKey)||'null');if(r&&Array.isArray(r.items))return r}catch{}return null}
async function loadAfroNews(force=false){
  const cached=afroReadCache();
  if(cached&&cached.items.length)afroRender(cached.items,'cache');
  if(cached&&cached.items.length&&!force&&(Date.now()-(cached.fetchedAt||0)<AFRO_NEWS.ttlMs))return;
  const byUrl=new Map();
  let anySourceOk=false;
  const collect=items=>{anySourceOk=true;for(const n of items||[])if(n&&n.url&&!byUrl.has(n.url))byUrl.set(n.url,n)};
  /* 1) busca por termos no acervo inteiro (preenche com notícias antigas) */
  try{collect(await afroViaSearch())}catch{/* segue para as outras fontes */}
  /* 2) categoria Cultura em páginas profundas, até completar a grade */
  if(byUrl.size<AFRO_NEWS.max){try{collect(await afroViaTaxonomyDeep(byUrl))}catch{}}
  /* 3) recentes + RSS como complemento */
  if(byUrl.size<AFRO_NEWS.max){try{collect(await afroViaScan())}catch{}}
  if(byUrl.size<AFRO_NEWS.max){try{collect(await afroViaRss())}catch{}}
  if(!anySourceOk){if(!cached||!cached.items.length)afroRender([],'fallback');return}
  const items=[...byUrl.values()]
    .sort((a,b)=>(new Date(b.data||0)-new Date(a.data||0)))
    .slice(0,AFRO_NEWS.max);
  try{localStorage.setItem(AFRO_NEWS.cacheKey,JSON.stringify({fetchedAt:Date.now(),items}))}catch{}
  afroRender(items,'live');
}
if(document.getElementById('afroNewsGrid')){loadAfroNews();setInterval(()=>loadAfroNews(true),AFRO_NEWS.ttlMs);document.addEventListener('visibilitychange',()=>{if(!document.hidden)loadAfroNews()});}

/* ============================================================
   LIVE & PODCAST + YOUTUBE — CONFIGURAÇÃO FÁCIL
   Cole aqui os links oficiais quando existirem. Não invente canal.
   Exemplos:
   youtubeChannelUrl: 'https://www.youtube.com/@nome-do-canal'
   liveUrl: 'https://www.youtube.com/watch?v=ID_DA_LIVE'
          ou 'https://www.youtube.com/live/ID_DA_LIVE'
   agenda: [{titulo:'Conversa ao vivo', data:'20/12/2026', hora:'19h', descricao:'Tema da live'}]
   episodios/videos: [{titulo:'Episódio 1', descricao:'Resumo', url:'https://youtu.be/ID', data:'20/12/2026'}]
   ============================================================ */
const LIVE_PODCAST_CONFIG={
  youtubeChannelUrl:'',
  liveUrl:'',
  liveTitulo:'',
  liveDescricao:'',
  agenda:[],
  episodios:[],
  videos:[]
};
function ytId(url){
  try{
    const u=new URL(String(url||''));
    if(!/(^|\.)youtube\.com$|(^|\.)youtu\.be$/.test(u.hostname))return '';
    if(u.hostname.includes('youtu.be'))return u.pathname.split('/').filter(Boolean)[0]||'';
    if(u.searchParams.get('v'))return u.searchParams.get('v');
    const p=u.pathname.split('/').filter(Boolean);
    if(['live','shorts','embed'].includes(p[0]))return p[1]||'';
    return '';
  }catch{return ''}
}
function ytChannelId(url){
  try{const u=new URL(String(url||''));const p=u.pathname.split('/').filter(Boolean);return p[0]==='channel'?(p[1]||''):''}catch{return ''}
}
function ytEmbed(url){
  const id=ytId(url);
  if(/^[A-Za-z0-9_-]{6,}$/.test(id))return 'https://www.youtube-nocookie.com/embed/'+encodeURIComponent(id)+'?rel=0';
  const ch=ytChannelId(url);
  if(ch)return 'https://www.youtube-nocookie.com/embed/live_stream?channel='+encodeURIComponent(ch);
  return '';
}
function lpEsc(s){return String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function lpCard(item,tipo){
  const id=ytId(item&&item.url);const embed=ytEmbed(item&&item.url);
  const thumb=id?'https://i.ytimg.com/vi/'+encodeURIComponent(id)+'/hqdefault.jpg':'';
  return `<article class="media-card">${thumb?`<img src="${lpEsc(thumb)}" alt="" loading="lazy" decoding="async">`:''}<div class="media-body"><p class="tag">${tipo}${item.data?' · '+lpEsc(item.data):''}</p><h3>${lpEsc(item.titulo||'Sem título')}</h3><p>${lpEsc(item.descricao||'')}</p>${embed?`<button class="btn red" type="button" data-play="${lpEsc(embed)}" data-title="${lpEsc(item.titulo||'Vídeo')}">Assistir aqui</button> <a class="btn gold" target="_blank" rel="noopener" href="${lpEsc(item.url)}">YouTube</a>`:'<p class="live-empty">Link do vídeo ainda não cadastrado.</p>'}</div></article>`;
}
function renderLivePodcast(){
  const frame=document.getElementById('liveFrame');if(!frame)return;
  const cfg=LIVE_PODCAST_CONFIG;
  const ytBtn=document.getElementById('youtubeBtn');
  if(cfg.youtubeChannelUrl&&ytBtn){ytBtn.href=cfg.youtubeChannelUrl;ytBtn.classList.remove('disabled');ytBtn.removeAttribute('aria-disabled');ytBtn.textContent='Canal no YouTube';}
  const embed=ytEmbed(cfg.liveUrl);
  if(embed){
    frame.classList.add('has-video');frame.classList.remove('live-off');
    frame.innerHTML=`<iframe title="${lpEsc(cfg.liveTitulo||'Live no YouTube')}" src="${lpEsc(embed)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>`;
    const lmt=document.getElementById('liveMetaTitle');if(lmt)lmt.textContent=cfg.liveTitulo||'Live / vídeo em destaque';
    const lmx=document.getElementById('liveMetaText');if(lmx)lmx.textContent=cfg.liveDescricao||'Assista pelo player oficial do YouTube, sem sair do site.';
  }
  const agenda=document.getElementById('liveAgenda');
  if(agenda)agenda.innerHTML=(cfg.agenda&&cfg.agenda.length)?cfg.agenda.map(a=>`<div class="live-item"><strong>${lpEsc(a.titulo||'Live')}</strong><span>${lpEsc([a.data,a.hora].filter(Boolean).join(' · '))}</span>${a.descricao?`<span>${lpEsc(a.descricao)}</span>`:''}</div>`).join(''):'<p class="live-empty">Nenhuma live agendada no momento.<br>As próximas datas serão anunciadas aqui e nas redes sociais.</p>';
  const ep=document.getElementById('podcastGrid');
  if(ep)ep.innerHTML=(cfg.episodios&&cfg.episodios.length)?cfg.episodios.map(i=>lpCard(i,'PODCAST')).join(''):'<article class="media-card"><div class="media-body"><p class="tag">PODCAST</p><h3>Episódios em breve</h3><p>As conversas gravadas serão publicadas aqui como episódios, com vídeo do YouTube.</p></div></article>';
  const vg=document.getElementById('youtubeGrid');
  if(vg)vg.innerHTML=(cfg.videos&&cfg.videos.length)?cfg.videos.map(i=>lpCard(i,'YOUTUBE')).join(''):'<article class="media-card"><div class="media-body"><p class="tag">YOUTUBE</p><h3>Vídeos em breve</h3><p>Quando o canal oficial for cadastrado, os vídeos aparecerão nesta grade.</p></div></article>';
  document.querySelectorAll('[data-play]').forEach(b=>b.addEventListener('click',()=>{
    frame.classList.add('has-video');frame.innerHTML=`<iframe title="${lpEsc(b.dataset.title)}" src="${lpEsc(b.dataset.play)}&autoplay=1" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
    const mt=document.getElementById('liveMetaTitle');if(mt)mt.textContent=b.dataset.title;
    frame.scrollIntoView({behavior:'smooth',block:'center'});
  }));
}
renderLivePodcast();
