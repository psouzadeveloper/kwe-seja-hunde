import fs from 'node:fs';
const token=process.env.IG_ACCESS_TOKEN, igId=process.env.IG_USER_ID;
if(!token||!igId){console.log('sem credenciais Meta: mantendo data/instagram.json');process.exit(0)}
const url=`https://graph.facebook.com/v25.0/${igId}/media?fields=permalink,timestamp&limit=6&access_token=${encodeURIComponent(token)}`;
const r=await fetch(url); if(!r.ok)throw new Error('Meta '+r.status);
const d=await r.json(); const posts=(d.data||[]).map(x=>x.permalink).filter(Boolean).slice(0,6);
if(posts.length)fs.writeFileSync('data/instagram.json',JSON.stringify({username:'kwes.ejahundetogunomincile',posts},null,2));
