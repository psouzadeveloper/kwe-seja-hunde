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
   A grade abre preenchida com notícias reais já publicadas pela Prefeitura
   (inclusive de datas passadas) e, em segundo plano, tenta buscar
   publicações novas para mesclar. Se a busca falhar, as notícias abaixo
   continuam à mostra. Atualiza ao abrir, a cada 30 min e ao voltar à aba. */
const AFRO_NEWS_STATIC=[
{titulo:'Poços de Caldas recebe Selo Petronilha Beatriz Gonçalves por ações de equidade racial na Rede Municipal de Ensino',data:'2026-12-14T13:02:59',resumo:'Reconhecimento do MEC ao compromisso da rede municipal com a educação para as relações étnico-raciais e com o ensino da história e cultura afro-brasileira nas escolas.',imagem:'https://pocosdecaldas.mg.gov.br/wp-content/uploads/2026/12/WhatsApp-Image-2026-11-03-at-13.31.42-3-768x576-1.jpeg',url:'https://pocosdecaldas.mg.gov.br/noticias/pocos-de-caldas-recebe-selo-petronilha-beatriz-goncalves-por-acoes-de-equidade-racial-na-rede-municipal-de-ensino/'},
{titulo:'Caravana da Juventude Negra visita Prefeitura e aproxima estudantes dos espaços de participação pública',data:'2026-12-02T15:46:16',resumo:'Estudantes do 9º ano conheceram setores da Prefeitura em ação de formação, cidadania e fortalecimento do protagonismo da juventude negra.',imagem:'https://pocosdecaldas.mg.gov.br/wp-content/uploads/2026/12/WhatsApp-Image-2026-12-02-at-15.35.45-1024x768.jpeg',url:'https://pocosdecaldas.mg.gov.br/noticias/caravana-da-juventude-negra-visita-prefeitura-e-aproxima-estudantes-dos-espacos-de-participacao-publica/'},
{titulo:'Festival Negritudes celebra Dia da Consciência Negra em Poços de Caldas',data:'2026-11-18T17:11:31',resumo:'Evento na Cascatinha com ancestralidade, cultura afro-brasileira, passeata contra o racismo religioso, Xirê, samba e roda de conversa sobre o sagrado afro-brasileiro.',imagem:'https://pocosdecaldas.mg.gov.br/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-18-at-16.32.50-1-1024x1022.jpeg',url:'https://pocosdecaldas.mg.gov.br/noticias/festival-negritudes-celebra-dia-da-consciencia-negra-em-pocos-de-caldas/'},
{titulo:'Encontro de Ogãs 2026 celebra a ancestralidade e a cultura afro-brasileira em Poços de Caldas',data:'2026-11-18T16:43:07',resumo:'A 5ª edição reuniu na Urca músicos e comunidades tradicionais em celebração da cultura negra, da música e das tradições de matriz africana, ligadas à Umbanda e ao Candomblé.',imagem:'https://pocosdecaldas.mg.gov.br/wp-content/uploads/2026/11/@_ojoaofer-@_ojofe-4515-1024x683.jpeg',url:'https://pocosdecaldas.mg.gov.br/noticias/encontro-de-ogas-2026-celebra-a-ancestralidade-e-a-cultura-afro-brasileira-em-pocos-de-caldas/'},
{titulo:'Novembro Negro 2026 começa com programação voltada à valorização da cultura e da identidade negra',data:'2026-11-04T13:10:21',resumo:'Com o tema “Ancestralidade que move, potência que transforma”, o mês reuniu capoeira, exposições, debates, celebração do Dia da Umbanda e Afoxé Herança Africana.',imagem:'https://pocosdecaldas.mg.gov.br/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-03-at-13.10.11-1-1024x576.jpeg',url:'https://pocosdecaldas.mg.gov.br/noticias/novembro-negro-2026-comeca-com-programacao-voltada-a-valorizacao-da-cultura-e-da-identidade-negra/'},
{titulo:'Mãe Lourdinha recebe premiação estadual por trajetória dedicada à cultura afro-brasileira',data:'2026-10-23T13:51:39',resumo:'Sacerdotisa da Umbanda e fundadora da Casa de Oração Filhos de Iemanjá foi reconhecida por mais de quatro décadas de trabalho voluntário e ancestralidade.',imagem:'https://pocosdecaldas.mg.gov.br/wp-content/uploads/2026/10/Foto-Mae-Lourdinha-445x1024.jpeg',url:'https://pocosdecaldas.mg.gov.br/noticias/mae-lourdinha-recebe-premiacao-estadual-por-trajetoria-dedicada-a-cultura-afro-brasileira/'},
{titulo:'Baile do Ébano promove encontro de celebração da identidade negra em Poços de Caldas',data:'2026-08-04T16:45:01',resumo:'Na Arena Cascatinha, a 3ª edição celebrou ancestralidade, cultura negra e periférica, música e dança, com parceria do Grupo de Afoxé Herança Africana.',imagem:'https://pocosdecaldas.mg.gov.br/wp-content/uploads/2026/08/WhatsApp-Image-2026-08-04-at-16.17.21-1-819x1024.jpeg',url:'https://pocosdecaldas.mg.gov.br/noticias/baile-do-ebano-promove-encontro-de-celebracao-da-identidade-negra-em-pocos-de-caldas/'},
{titulo:'Afoxé, Maracatu e Samba de Mununu agitam a programação de Carnaval na Arena Cascatinha',data:'2026-02-06T10:36:23',resumo:'O Cortejo do Afoxé, coordenado pela Associação Cultural Afoxé Herança Africana Kòrin Àyó, homenageou tradições afro-brasileiras e a memória cultural da Cascatinha.',imagem:'https://pocosdecaldas.mg.gov.br/wp-content/uploads/2024/02/afoxe-2023-01-1024x729.jpg',url:'https://pocosdecaldas.mg.gov.br/noticias/afoxe-maracatu-e-samba-de-mununu-agitam-a-programacao-de-carnaval-na-arena-cascatinha/'},
{titulo:'Tributo aos Orixás celebra força e ancestralidade na Praça do Museu neste domingo (16)',data:'2025-11-14T09:29:20',resumo:'A Associação Afro Ancestral realizou a 12ª edição do Tributo aos Orixás, celebrando fé, cultura e religiões de matriz africana como Candomblé e Umbanda.',imagem:'https://pocosdecaldas.mg.gov.br/wp-content/uploads/2023/11/Tributo-aos-orixas-01.jpg',url:'https://pocosdecaldas.mg.gov.br/noticias/tributo-aos-orixas-celebra-forca-e-ancestralidade-na-praca-do-museu-neste-domingo-16/'}
];
const AFRO_NEWS={
  categoriaUrl:'https://pocosdecaldas.mg.gov.br/categorias-noticias/cultura/',
  api:'https://pocosdecaldas.mg.gov.br/wp-json/wp/v2',
  rss:'https://pocosdecaldas.mg.gov.br/categorias-noticias/cultura/feed/',
  cacheKey:'kwe-prefeitura-cultura-afro-cache-v3',
  ttlMs:30*60*1000,
  max:5,
  taxonomyPages:3,
  searchTerms:['cultura afro','matriz africana','candomblé','umbanda','consciência negra','afoxé','terreiro','orixás','cultura negra','igualdade racial']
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
function afroValidUrl(v){try{const u=new URL(String(v||''));return u.protocol==='https:'&&['pocosdecaldas.mg.gov.br','www.gov.br','gov.br'].includes(u.hostname)}catch{return false}}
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
  return {titulo,resumo:resumo||'Leia a matéria completa na fonte oficial.',imagem:image,data:post.date||'',url:post.link,fonte:'Prefeitura de Poços de Caldas'};
}
async function afroFetchOnce(url,timeoutMs){
  const c=new AbortController();const t=setTimeout(()=>c.abort(),timeoutMs);
  try{return await fetch(url,{signal:c.signal,headers:{Accept:'application/json, application/rss+xml, text/xml, */*'}})}
  finally{clearTimeout(t)}
}
/* Tenta direto e, se o navegador bloquear, por caminhos alternativos.
   Se nenhum responder, a grade segue com as notícias já embutidas. */
async function afroFetch(url,timeoutMs=9000){
  const tries=[url,
    'https://api.allorigins.win/raw?url='+encodeURIComponent(url),
    'https://corsproxy.io/?url='+encodeURIComponent(url)];
  let lastErr;
  for(const u of tries){
    try{const r=await afroFetchOnce(u,timeoutMs);if(r.ok)return r;lastErr=new Error('noticias '+r.status)}
    catch(e){lastErr=e}
  }
  throw lastErr||new Error('noticias indisponíveis');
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

/* Fontes extras públicas: Palmares (RSS gov.br) + Google News RSS + arquivo gerado */
async function afroViaGenericRss(url,fonte,requireKeyword=true){
  const res=await afroFetch(url); if(!res.ok)throw new Error('rss '+res.status);
  const xml=new DOMParser().parseFromString(await res.text(),'text/xml');
  if(xml.querySelector('parsererror'))throw new Error('rss inválido');
  return [...xml.querySelectorAll('item')].map(item=>{
    const link=(item.querySelector('link')?.textContent||'').trim();
    const titulo=afroStrip(item.querySelector('title')?.textContent||'');
    const resumo=afroSummary(item.querySelector('description')?.textContent||'');
    if(!titulo||!/^https:\/\//.test(link)||(requireKeyword&&!isAfroNews(titulo,resumo)))return null;
    const pub=item.querySelector('pubDate')?.textContent||'';
    return {titulo,resumo:resumo||'Leia a matéria completa na fonte.',imagem:'',data:pub?new Date(pub).toISOString():'',url:link,fonte};
  }).filter(Boolean);
}
async function afroViaArquivo(){
  const r=await fetch('data/noticias.json?v='+Date.now(),{cache:'no-store'});
  if(!r.ok)throw new Error('arquivo '+r.status);
  const d=await r.json(); return Array.isArray(d.items)?d.items:[];
}
function afroRender(items,state){
  const grid=document.getElementById('afroNewsGrid');
  const status=document.getElementById('afroNewsStatus');
  if(!grid)return;
  if(items&&items.length){
    grid.innerHTML=items.map(n=>`<article class="news-card">${n.imagem?`<img src="${afroEsc(n.imagem)}" alt="" loading="lazy" decoding="async" onerror="this.remove()">`:''}<p class="tag">${afroEsc(n.fonte||'Cultura afro')}${n.data?' · '+afroEsc(afroDate(n.data)):''}</p><h3>${afroEsc(n.titulo)}</h3><p>${afroEsc(n.resumo)}</p><a class="btn gold" target="_blank" rel="noopener" href="${afroEsc(n.url)}">Ler na Prefeitura ↗</a></article>`).join('');
    if(status)status.textContent='';
  }else{
    grid.innerHTML=`<article class="news-empty"><h3>Notícias da cultura afro</h3><p>Veja as publicações da Prefeitura sobre cultura afro, matriz africana, Candomblé, Umbanda e afins.</p><a class="btn gold" target="_blank" rel="noopener" href="${AFRO_NEWS.categoriaUrl}">Ver Cultura na Prefeitura ↗</a></article>`;
    if(status)status.textContent='';
  }
}
function afroReadCache(){try{const r=JSON.parse(localStorage.getItem(AFRO_NEWS.cacheKey)||'null');if(r&&Array.isArray(r.items))return r}catch{}return null}
function afroMerge(...lists){
  const byUrl=new Map();
  for(const list of lists)for(const n of list||[])
    if(n&&n.titulo&&/^https:\/\//.test(n.url))byUrl.set(n.url,{...byUrl.get(n.url),...n,imagem:afroValidUrl(n.imagem)?n.imagem:((byUrl.get(n.url)||{}).imagem||'')});
  return [...byUrl.values()]
    .sort((a,b)=>(new Date(b.data||0)-new Date(a.data||0)))
    .slice(0,AFRO_NEWS.max);
}
async function loadAfroNews(force=false){
  const cached=afroReadCache();
  /* Grade preenchida na hora, sem esperar rede nem proxy. */
  afroRender(afroMerge(AFRO_NEWS_STATIC,cached&&cached.items),'static');
  if(cached&&cached.items.length&&!force&&(Date.now()-(cached.fetchedAt||0)<AFRO_NEWS.ttlMs))return;
  const found=[];
  let anySourceOk=false;
  const collect=items=>{anySourceOk=true;found.push(...(items||[]))};
  try{collect(await afroViaSearch())}catch{/* segue para as outras fontes */}
  try{collect(await afroViaTaxonomyDeep(new Map()))}catch{}
  try{collect(await afroViaScan())}catch{}
  try{collect(await afroViaArquivo())}catch{}
  try{collect(await afroViaGenericRss('https://www.gov.br/palmares/pt-br/assuntos/noticias/RSS','Fundação Cultural Palmares',false))}catch{}
  try{collect(await afroViaGenericRss('https://news.google.com/rss/search?q='+encodeURIComponent('cultura afro OR matriz africana OR candomblé OR umbanda OR terreiro when:30d')+'&hl=pt-BR&gl=BR&ceid=BR:pt-419','Notícias · cultura afro'))}catch{}
  try{collect(await afroViaRss())}catch{}
  if(!anySourceOk)return; /* mantém as notícias embutidas à mostra */
  const items=afroMerge(AFRO_NEWS_STATIC,cached&&cached.items,found);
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

/* Ferramentas Kwè 2026-12-25: acessibilidade, compartilhar, visita */
(function(){
 const tools=document.createElement('div');tools.className='kwe-tools';tools.innerHTML='<button type="button" id="fontBtn" aria-label="Aumentar fonte">A+</button><button type="button" id="shareBtn" aria-label="Compartilhar site">↗</button><button type="button" id="topBtn" aria-label="Voltar ao topo">↑</button>';document.body.appendChild(tools);
 if(!document.querySelector('.kwe-wa')){const wa=document.createElement('a');wa.className='kwe-wa';wa.href='https://wa.me/5535991035809';wa.target='_blank';wa.rel='noopener';wa.textContent='WA';wa.setAttribute('aria-label','WhatsApp da casa');document.body.appendChild(wa);}
 document.getElementById('fontBtn').onclick=()=>{document.body.classList.toggle('font-large');localStorage.setItem('kwe-font',document.body.classList.contains('font-large')?'1':'0')};
 if(localStorage.getItem('kwe-font')==='1')document.body.classList.add('font-large');
 document.getElementById('topBtn').onclick=()=>scrollTo({top:0,behavior:'smooth'});
 document.getElementById('shareBtn').onclick=async()=>{const data={title:document.title,text:'Kwè sejá Hundê Togun Omin Cilé — Casa de Ogum',url:location.href};try{if(navigator.share)await navigator.share(data);else{await navigator.clipboard.writeText(location.href);alert('Link copiado!')}}catch(e){}};
 const boxes=[...document.querySelectorAll('[data-visit]')],status=document.getElementById('visitStatus');
 function visit(){let done=0;boxes.forEach(b=>{b.checked=localStorage.getItem('kwe-visit-'+b.dataset.visit)==='1';if(b.checked)done++});if(status)status.textContent=done===boxes.length&&boxes.length?'Tudo pronto. Chegue com respeito e peça licença. 🙏':done+' de '+boxes.length+' itens preparados.'}
 boxes.forEach(b=>b.onchange=()=>{localStorage.setItem('kwe-visit-'+b.dataset.visit,b.checked?'1':'0');visit()});visit();
 const links=[...document.querySelectorAll('nav a[href^="#"]')];
 addEventListener('scroll',()=>{let cur='';links.forEach(a=>{const el=document.querySelector(a.getAttribute('href'));if(el&&el.getBoundingClientRect().top<180)cur=a.getAttribute('href')});links.forEach(a=>a.classList.toggle('active',a.getAttribute('href')===cur))},{passive:true});
})();


/* Instagram oficial ao vivo — oEmbed público da Meta (sem token/senha).
   O perfil incorporado mostra publicações novas automaticamente.
   Se a Meta bloquear, os posts em destaque abaixo continuam visíveis. */
(function(){
  const box=document.getElementById('igLive'); if(!box)return;
  const profile='https://www.instagram.com/kwes.ejahundetogunomincile/';
  const endpoint='https://graph.facebook.com/v25.0/instagram_oembed?omitscript=true&maxwidth=540&url='+encodeURIComponent(profile);
  fetch(endpoint).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}).then(d=>{
    if(!d||!d.html)throw new Error('sem html');
    box.innerHTML=d.html;
    if(window.instgrm&&window.instgrm.Embeds)window.instgrm.Embeds.process();
  }).catch(()=>{
    box.innerHTML='<blockquote class="instagram-media" data-instgrm-permalink="'+profile+'" data-instgrm-version="14"><a href="'+profile+'" target="_blank" rel="noopener">Ver o Instagram oficial da casa</a></blockquote>';
    if(window.instgrm&&window.instgrm.Embeds)window.instgrm.Embeds.process();
  });
  const refresh=document.getElementById('afroNewsRefresh');
  if(refresh)refresh.addEventListener('click',()=>loadAfroNews(true));
})();

/* Destaques Instagram: checagem a cada 30 min */
(function(){
 const grid=document.getElementById('igGrid'); if(!grid)return;
 let current=[...grid.querySelectorAll('[data-instgrm-permalink]')].map(e=>e.dataset.instgrmPermalink);
 async function check(){
   try{
     const r=await fetch('data/instagram.json?v='+Date.now(),{cache:'no-store'}); if(!r.ok)return;
     const d=await r.json(); const posts=(d.posts||[]).filter(u=>/^https:\/\/www\.instagram\.com\/(p|reel)\/[A-Za-z0-9_-]+\/?$/.test(u)).slice(0,6);
     if(posts.length&&JSON.stringify(posts)!==JSON.stringify(current)){
       current=posts;
       grid.innerHTML=posts.map(u=>'<div class="ig-post"><blockquote class="instagram-media" data-instgrm-permalink="'+u+'" data-instgrm-version="14"><a href="'+u+'" target="_blank" rel="noopener">Ver publicação</a></blockquote></div>').join('');
       if(window.instgrm&&window.instgrm.Embeds)window.instgrm.Embeds.process();
     }
   }catch(e){}
 }
 check(); setInterval(check,30*60*1000);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()});
})();
