// Atualiza data/noticias.json a partir de fontes públicas (sem chaves).
import {writeFile} from 'node:fs/promises';
const terms=['cultura afro','matriz africana','candomblé','umbanda','consciência negra','afoxé','terreiro'];
const strip=s=>String(s||'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
async function json(url){const r=await fetch(url,{headers:{accept:'application/json'},signal:AbortSignal.timeout(15000)});if(!r.ok)throw new Error(r.status);return r.json()}
const items=[];
for(const t of terms){
  try{
    const posts=await json(`https://pocosdecaldas.mg.gov.br/wp-json/wp/v2/noticias?search=${encodeURIComponent(t)}&per_page=10&_embed=wp:featuredmedia`);
    for(const post of posts){
      const media=post._embedded?.['wp:featuredmedia']?.[0];
      items.push({titulo:strip(post.title?.rendered),resumo:strip(post.excerpt?.rendered).slice(0,220),imagem:media?.source_url||'',data:post.date||'',url:post.link,fonte:'Prefeitura de Poços de Caldas'});
    }
  }catch(e){console.error('prefeitura',t,e.message)}
}
try{
  const q=encodeURIComponent('cultura afro OR matriz africana OR candomblé OR umbanda OR terreiro when:30d');
  const xml=await (await fetch(`https://news.google.com/rss/search?q=${q}&hl=pt-BR&gl=BR&ceid=BR:pt-419`)).text();
  for(const m of xml.matchAll(/<item>([\s\S]*?)<\/item>/g)){
    const g=(tag)=>strip((m[1].match(new RegExp(`<${tag}>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?</${tag}>`))||[])[1]);
    const titulo=g('title'),url=g('link');
    if(titulo&&url.startsWith('https://')&&/afro|candombl|umbanda|terreiro|orix|matriz africana|quilomb|afox|consciência negra/i.test(titulo))items.push({titulo,resumo:'Leia a matéria completa na fonte.',imagem:'',data:new Date(g('pubDate')).toISOString(),url,fonte:'Notícias · cultura afro'});
  }
}catch(e){console.error('google news',e.message)}
const byUrl=new Map(items.filter(i=>i.titulo&&i.url).map(i=>[i.url,i]));
const out={atualizadoEm:new Date().toISOString(),items:[...byUrl.values()].sort((a,b)=>new Date(b.data)-new Date(a.data)).slice(0,18)};
await writeFile(new URL('../data/noticias.json',import.meta.url),JSON.stringify(out,null,2)+'\n');
console.log('noticias',out.items.length);
