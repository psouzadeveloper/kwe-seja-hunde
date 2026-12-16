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
document.getElementById('deityGrid').innerHTML=deities.map(d=>`<article><p class="tag">APRESENTAÇÃO GERAL</p><h3>${d[0]}</h3><p>${d[1]}</p></article>`).join('');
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
function renderDict(q=''){list.innerHTML=dict.filter(d=>(d[0]+d[1]).toLowerCase().includes(q.toLowerCase())).map(d=>`<article><strong>${d[0]}</strong><p>${d[1]}</p></article>`).join('')||'<p>Nenhuma palavra encontrada.</p>';}
renderDict();document.getElementById('dictSearch').addEventListener('input',e=>renderDict(e.target.value));
const btn=document.getElementById('menuBtn'),nav=document.getElementById('nav');
btn.addEventListener('click',()=>nav.classList.toggle('open'));
nav.addEventListener('click',()=>nav.classList.remove('open'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
addEventListener('scroll',()=>{const h=document.documentElement;document.querySelector('.progress').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';},{passive:true});
