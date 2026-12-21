(() => {
'use strict';
const page=document.getElementById('activity-page');if(!page)return;
const $a=id=>document.getElementById(id), tr=(a,b)=>document.documentElement.lang==='en'?b:a;
const sheet='1TwM93E8P3YaLCXVW0GumLMmLag4EDwxDForvZI5lhIA';
let rows=[], state='loading', filter='all', serial=0, cancel=null;
const clean=v=>String(v??'').trim(), lower=v=>clean(v).toLowerCase();
function node(tag,cls,value){const n=document.createElement(tag);if(cls)n.className=cls;if(value!==undefined)n.textContent=value;return n}
function url(raw){try{const u=new URL(raw);return u.protocol==='https:'&&!u.username&&!u.password?u:null}catch{return null}}
function driveId(u){if(!u||u.hostname!=='drive.google.com')return null;const m=u.pathname.match(/\/file\/d\/([\w-]+)(?:\/|$)/);return m?.[1]||(/^[\w-]+$/.test(u.searchParams.get('id')||'')?u.searchParams.get('id'):null)}
function instagram(u){return u&&['www.instagram.com','instagram.com'].includes(u.hostname)&&/^\/(p|reel|tv)\/[\w-]+\/?$/.test(u.pathname)?'https://www.instagram.com'+u.pathname.replace(/\/$/,'')+'/embed/':null}
function youtube(u){if(!u)return null;let id='';if(u.hostname==='youtu.be')id=u.pathname.split('/')[1];else if(['www.youtube.com','youtube.com','m.youtube.com','www.youtube-nocookie.com'].includes(u.hostname))id=u.searchParams.get('v')||u.pathname.match(/^\/(shorts|embed)\/([\w-]+)/)?.[2];return /^[\w-]{11}$/.test(id||'')?'https://www.youtube-nocookie.com/embed/'+id:null}
function date(c){const s=clean(c?.v);let m=s.match(/^Date\((\d{4}),(\d{1,2}),(\d{1,2})/);if(m)return new Date(+m[1],+m[2],+m[3]);if(/^\d{4}-\d{2}-\d{2}$/.test(s))return new Date(s+'T00:00:00');return null}
function parse(r){const c=r.c||[],v=i=>clean(c[i]?.v),u=i=>url(v(i));if(lower(v(1))!=='ya'||!v(2))return null;let type=lower(v(10));type=type==='video'?'video':type==='instagram'?'instagram':type==='artikel'||type==='article'?'article':'photo';
const media=u(9),ig=u(12);return {id:v(0),name:v(2),start:date(c[3]),end:date(c[4]),time:v(5),location:v(6),cost:v(7),description:v(8),media,type,registration:u(11),ig:instagram(ig)?ig:(instagram(media)?media:null),article:u(13),articleText:v(14)}}
function dateText(r){const d=new Intl.DateTimeFormat(tr('id-ID','en-GB'),{day:'numeric',month:'long',year:'numeric'});if(!r.start||isNaN(r.start))return '';return d.format(r.start)+(r.end&&!isNaN(r.end)&&+r.end!==+r.start&&r.end>=r.start?' – '+d.format(r.end):'')}
function link(label,u,primary=false){const a=node('a',primary?'primary':'',label);a.href=u.href||u;a.target='_blank';a.rel='noopener noreferrer';return a}
function makeEmbed(box,src,label,kind){const b=node('button','media-play');b.type='button';b.append(node('span','',label));box.append(b);b.addEventListener('click',()=>{const m=node(kind==='video'?'video':'iframe');m.src=src;m.title=label;if(kind==='video'){m.controls=true;m.preload='metadata'}else{m.allowFullscreen=true;m.loading='lazy';m.referrerPolicy='strict-origin-when-cross-origin';m.allow='accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen'}box.replaceChildren(m)})}
function media(r){
 const box=node('div','activity-media'),u=r.media,instagramSrc=instagram(r.ig),yt=youtube(u),dr=driveId(u);
 if(r.type==='video'&&(yt||dr||u&&/\.(mp4|webm|ogg)$/i.test(u.pathname))){makeEmbed(box,yt||(dr?'https://drive.google.com/file/d/'+dr+'/preview':u.href),tr('Putar video','Play video'),!yt&&!dr?'video':'iframe');return box}
 // Use an automatic official Instagram embed when no separate photo cover exists.
 // Its height is controlled by Instagram, not by the fixed-size photo container.
 if((r.type==='instagram'||instagramSrc)&&(!u||instagram(u))){
   if(!instagramSrc)return null;
   const panel=node('div','activity-instagram');
   const quote=node('blockquote','instagram-media');
   quote.setAttribute('data-instgrm-permalink',instagramSrc.replace(/embed\/$/,''));
   quote.setAttribute('data-instgrm-version','14');
   const fallback=node('a','instagram-fallback',tr('Buka postingan di Instagram','Open post on Instagram'));
   fallback.href=r.ig.href;fallback.target='_blank';fallback.rel='noopener noreferrer';
   quote.append(fallback);panel.append(quote);return panel
 }
 if(r.type!=='video'&&u&&!instagram(u)){const im=node('img');im.src=dr?'https://drive.google.com/thumbnail?id='+encodeURIComponent(dr)+'&sz=w1200':u.href;im.alt=r.name;im.loading='lazy';im.decoding='async';im.addEventListener('error',()=>box.replaceWith(node('div','activity-empty',tr('Foto tidak tersedia. Gunakan tautan media di bawah.','Photo unavailable. Use the media link below.'))));box.append(im);return box}
 return null
}
function card(r){
 const a=node('article','activity-card'),m=media(r);if(m)a.append(m);
 const b=node('div','activity-body'),meta=node('div','activity-meta');meta.append(node('span','activity-type',({photo:tr('Foto','Photo'),video:'Video',instagram:'Instagram',article:tr('Artikel','Article')})[r.type]));const dt=dateText(r);if(dt)meta.append(node('span','',dt));b.append(meta,node('h2','',r.name));
 if(r.description)b.append(node('p','',r.description));
 if(r.articleText){const d=node('details');d.append(node('summary','',tr('Baca artikel lengkap','Read full article')),node('p','',r.articleText));b.append(d)}
 const dl=node('dl','activity-details');for(const [k,v] of [[tr('Waktu','Time'),r.time],[tr('Lokasi','Location'),r.location],[tr('Biaya','Fee'),r.cost]])if(v){const div=node('div');div.append(node('dt','',k+':'),node('dd','',v));dl.append(div)}if(dl.children.length)b.append(dl);
 const links=node('div','activity-links');if(r.registration)links.append(link(tr('Pendaftaran','Registration'),r.registration,true));if(r.ig)links.append(link(tr('Buka Instagram','Open Instagram'),r.ig));if(r.article)links.append(link(tr('Baca artikel','Read article'),r.article,true));if(r.media&&!instagram(r.media))links.append(link(r.type==='video'?tr('Buka video','Open video'):tr('Buka media','Open media'),r.media));if(links.children.length)b.append(links);a.append(b);return a
}
let igLoader=null;
function processInstagram(){
 if(!document.querySelector('#activity-results .instagram-media'))return;
 if(window.instgrm?.Embeds?.process){window.instgrm.Embeds.process();return;}
 if(igLoader)return;
 igLoader=node('script');igLoader.async=true;igLoader.src='https://www.instagram.com/embed.js';
 igLoader.onload=()=>window.instgrm?.Embeds?.process?.();
 igLoader.onerror=()=>{igLoader.remove();igLoader=null;};
 document.head.append(igLoader);
}
function display(){
 const grid=$a('activity-results'),info=$a('activity-info'),search=lower($a('activity-search').value);grid.replaceChildren();
 $a('activity-search').placeholder=tr('Cari kegiatan…','Search activities…');for(const b of page.querySelectorAll('[data-filter]'))b.setAttribute('aria-pressed',String(b.dataset.filter===filter));
 if(state!=='ready'){info.textContent=state==='loading'?tr('Memuat kegiatan…','Loading activities…'):tr('Data belum dapat dimuat. Coba muat ulang.','Unable to load activities. Please retry.');grid.append(node('div','activity-empty',info.textContent));return}
 const found=rows.filter(r=>(filter==='all'||r.type===filter||(filter==='instagram'&&r.ig)||(filter==='article'&&(r.article||r.articleText)))&&(!search||lower(r.name+' '+r.description+' '+r.location).includes(search)));
 info.textContent=found.length+' '+tr('kegiatan ditemukan','activities found');if(!found.length){grid.append(node('div','activity-empty',tr('Belum ada kegiatan yang tersedia.','No activities available.')));return}found.forEach(r=>grid.append(card(r)));processInstagram()
}
function load(){if(cancel)cancel();state='loading';display();const name='lspActivitiesFeed'+(++serial),s=node('script');let done=false,timer;
 const finish=(data,error)=>{if(done)return;done=true;clearTimeout(timer);s.remove();window[name]=()=>{};cancel=null;state=!error&&data?.status==='ok'&&Array.isArray(data?.table?.rows)?'ready':'error';rows=state==='ready'?data.table.rows.map(parse).filter(Boolean).sort((a,b)=>(+b.start||0)-(+a.start||0)):[];display()};
 cancel=()=>{done=true;clearTimeout(timer);s.remove();window[name]=()=>{};cancel=null};window[name]=d=>finish(d,false);
 // Default first worksheet; A–O includes the existing A–M structure plus optional article data.
 const params=new URLSearchParams({range:'A1:O',headers:'1',tq:"select * where B = 'Ya' and C is not null",tqx:'out:json;responseHandler:'+name,cacheBust:String(Date.now())});s.src='https://docs.google.com/spreadsheets/d/'+sheet+'/gviz/tq?'+params;s.onerror=()=>finish(null,true);timer=setTimeout(()=>finish(null,true),15000);document.head.append(s)
}
page.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;display()}));$a('activity-search').addEventListener('input',display);$a('activity-refresh').addEventListener('click',load);for(const id of ['id','en'])$a(id).addEventListener('click',display);load()
})();
