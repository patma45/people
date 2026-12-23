
(() => {
  const root = document.getElementById('agenda');
  const slider = document.getElementById('agendaSlider');
  let slides = [...slider.querySelectorAll('.agenda-slide')];
  // Isi sekali dengan link Google Sheets publik khusus agenda. Jangan gunakan sheet berisi data internal.
  const AGENDA_SHEET_URL = "https://docs.google.com/spreadsheets/d/17pEssp73Cfx_yQ6HUYUw3x1NGWDXWkEiPMcI6yY0K1Y/edit?usp=sharing";
  const SHEET_TAB = 'Agenda';
  const sourceColumns=['ID','Tampilkan','Nama Kegiatan','Tanggal Mulai','Tanggal Selesai','Waktu','Lokasi','Biaya','Deskripsi','URL Gambar','Tipe Gambar','Link Pendaftaran','Link Instagram'];
  const embeddedImages = new Map(slides.map(el=>[el.dataset.key,el.querySelector('img').src]));
  let lastSource='', sourceLoaded=false, requestRunning=false;
  function sheetEndpoint(link){
    const u=new URL(link);
    if(u.protocol!=='https:'||u.hostname!=='docs.google.com')throw Error('Link Google Sheets tidak valid');
    const m=u.pathname.match(/^\/spreadsheets\/d\/([a-zA-Z0-9_-]+)(?:\/|$)/);
    if(!m)throw Error('Gunakan link Share Google Sheets, bukan Publish to web');
    return 'https://docs.google.com/spreadsheets/d/'+m[1]+'/gviz/tq';
  }
  function isoDate(cell){
    const val=String(cell?.v??'').trim();
    const d=val.match(/^Date\((\d{4}),(\d{1,2}),(\d{1,2})(?:,.*)?\)$/);
    const iso=d?d[1]+'-'+String(Number(d[2])+1).padStart(2,'0')+'-'+d[3].padStart(2,'0'):val;
    if(!/^\d{4}-\d{2}-\d{2}$/.test(iso))return '';
    const day=new Date(iso+'T00:00:00Z');
    return !Number.isNaN(day.valueOf())&&day.toISOString().slice(0,10)===iso?iso:'';
  }
  function publicURL(value){
    try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password?u.href:''}catch{return ''}
  }
  function instagramURL(value){
    try{
      const u=new URL(value);
      if(u.protocol!=='https:'||!['instagram.com','www.instagram.com','m.instagram.com'].includes(u.hostname)||u.username||u.password||u.port)return '';
      const path=u.pathname.match(/^\/(?:[A-Za-z0-9._]+\/)?(p|reel|tv)\/([A-Za-z0-9_-]+)\/?$/);
      return path?'https://www.instagram.com/'+path[1]+'/'+path[2]+'/':'';
    }catch{return ''}
  }
  let instagramScriptLoading=false;
  function ensureInstagram(slide){
    if(!slide||!slide.querySelector('.instagram-media'))return;
    if(window.instgrm?.Embeds?.process){window.instgrm.Embeds.process();return}
    if(instagramScriptLoading)return;
    instagramScriptLoading=true;
    const script=document.createElement('script');
    script.src='https://www.instagram.com/embed.js';script.async=true;
    script.onload=()=>{instagramScriptLoading=false;window.instgrm?.Embeds?.process?.()};
    script.onerror=()=>{instagramScriptLoading=false;script.remove()};
    document.head.append(script);
  }
  function parseAgenda(resp){
    if(!resp||resp.status!=='ok'||!resp.table||!Array.isArray(resp.table.cols)||!Array.isArray(resp.table.rows))throw Error('Data sheet belum tersedia');
    const indexes=sourceColumns.map(name=>resp.table.cols.findIndex(c=>String(c.label||'').trim().toLowerCase()===name.toLowerCase()));
    if(indexes.slice(0,12).some(i=>i<0))throw Error('Nama kolom agenda tidak sesuai');
    const seen=new Set(), results=[];
    resp.table.rows.forEach(row=>{
      const cells=indexes.map(i=>row.c?.[i]);
      const val=i=>String(cells[i]?.f??cells[i]?.v??'').trim();
      if(!['ya','true','1'].includes(val(1).toLowerCase()))return;
      const key=val(0),title=val(2),start=isoDate(cells[3]),end=val(4)?isoDate(cells[4]):start;
      if(!key||!title||!start||!end||end<start||seen.has(key)){console.warn('Agenda diabaikan: ID/tanggal/nama tidak valid atau ID ganda',key);return;}
      seen.add(key);
      const time=val(5),clockMatch=time.match(/^([01]?\d|2[0-3])[:.]([0-5]\d)/);
      results.push({key,title,start,end,time,clock:clockMatch?clockMatch[1].padStart(2,'0')+':'+clockMatch[2]:'',location:val(6),price:val(7),description:val(8),image:publicURL(val(9)),poster:val(10).toLowerCase()==='poster',video:val(10).toLowerCase()==='video',register:publicURL(val(11)),instagram:instagramURL(val(12))});
    });
    return results;
  }
  const eventDateFormat=new Intl.DateTimeFormat('id-ID',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
  function dateLabel(start,end){
    const format=x=>eventDateFormat.format(new Date(x+'T00:00:00Z'));
    return start===end?format(start):format(start)+' – '+format(end);
  }
  function node(tag,cls,value){
    const el=document.createElement(tag);if(cls)el.className=cls;if(value)el.textContent=value;return el;
  }
  function buildSlide(event){
    const article=node('article','agenda-slide');
    Object.assign(article.dataset,{key:event.key,start:event.start,end:event.end,clock:event.clock});
    article.hidden=true;
    const picture=node('div','agenda-visual'+(event.poster?' agenda-poster':''));
    const photo=node('img');photo.alt=event.title;photo.loading='lazy';photo.referrerPolicy='no-referrer';
    const fallback=embeddedImages.get(event.key)||'';
    const image=event.image||fallback;
    function missing(){photo.remove();picture.classList.remove('agenda-poster');picture.classList.add('agenda-no-image');picture.textContent='PEOPLE';}
    if(event.instagram){
      picture.classList.remove('agenda-poster');
      picture.classList.add('agenda-instagram');
      const embed=node('blockquote','instagram-media');
      embed.setAttribute('data-instgrm-permalink',event.instagram);
      embed.setAttribute('data-instgrm-version','14');
      const direct=node('a','agenda-instagram-link','Lihat postingan di Instagram ↗');
      direct.href=event.instagram;direct.target='_blank';direct.rel='noopener noreferrer';
      embed.append(direct);picture.append(embed);
    }else if(event.video&&event.image){
      picture.classList.remove('agenda-poster');picture.classList.add('agenda-video');
      const video=node('video');video.src=event.image;video.controls=true;video.preload='none';video.playsInline=true;video.setAttribute('aria-label','Video '+event.title);
      video.addEventListener('error',()=>{video.remove();missing()});video.addEventListener('play',()=>{paused=true;syncPause();resetTimer()});
      picture.append(video);
    }else if(image){photo.src=image;photo.addEventListener('error',()=>{if(fallback&&photo.src!==fallback)photo.src=fallback;else missing()});picture.append(photo)}else missing();
    const copy=node('div','agenda-copy');
    copy.append(node('span','agenda-status'),node('h3','',event.title));
    if(event.description)copy.append(node('p','',event.description));
    const meta=node('dl','agenda-meta');
    for(const [name,value] of [['Tanggal',dateLabel(event.start,event.end)],['Waktu',event.time],['Lokasi',event.location],['Biaya',event.price]]){
      if(!value)continue;
      const row=node('div');row.append(node('dt','',name),node('dd','',value));meta.append(row);
    }
    copy.append(meta);
    if(event.register){const a=node('a','btn agenda-register','Daftar Kegiatan →');a.href=event.register;a.target='_blank';a.rel='noopener noreferrer';copy.append(a);}
    if(event.instagram){const a=node('a','agenda-instagram-source','Lihat postingan Instagram ↗');a.href=event.instagram;a.target='_blank';a.rel='noopener noreferrer';copy.append(a);}

    article.append(picture,copy);return article;
  }
  function replaceEvents(events){
    const signature=JSON.stringify(events);
    if(sourceLoaded&&lastSource===signature)return;
    const oldKey=active[index]?.dataset.key;
    const newSlides=events.map(buildSlide);
    slides.forEach(el=>el.remove());
    newSlides.forEach(el=>slider.insertBefore(el,empty));
    slides=newSlides;sourceLoaded=true;lastSource=signature;
    updateStatuses();applyFilter(activeFilter);
    const nextIndex=active.findIndex(slide=>slide.dataset.key===oldKey);
    if(nextIndex>=0)show(nextIndex);
  }
  function fetchAgenda(){
    if(!AGENDA_SHEET_URL||requestRunning||document.hidden)return;
    let base;
    try{base=sheetEndpoint(AGENDA_SHEET_URL)}catch(err){console.warn(err.message);return}
    requestRunning=true;
    const callback='peopleAgendaResponse_'+Math.random().toString(36).slice(2);
    const script=document.createElement('script');
    let timeout,done=false;
    function finish(){
      if(done)return;done=true;clearTimeout(timeout);requestRunning=false;script.remove();
      delete window[callback];
    }
    window[callback]=resp=>{try{replaceEvents(parseAgenda(resp))}catch(err){console.warn('Agenda Google Sheets: '+err.message)}finally{finish()}};
    script.onerror=()=>{console.warn('Agenda Google Sheets belum bisa diakses; data terakhir dipertahankan.');finish()};
    script.src=base+'?sheet='+encodeURIComponent(SHEET_TAB)+'&headers=1&range=A1:M&tqx='+encodeURIComponent('out:json;responseHandler:'+callback)+'&_='+Date.now();
    timeout=setTimeout(finish,15000);
    document.head.append(script);
  }
  const filters = [...root.querySelectorAll('.agenda-filter')];
  const prev = document.getElementById('agendaPrev'), next = document.getElementById('agendaNext');
  const pause = document.getElementById('agendaPause'), dots = document.getElementById('agendaDots');
  const page = document.getElementById('agendaPage'), empty = document.getElementById('agendaEmpty');
  const labels = { upcoming:'Akan Datang', live:'Sedang Berlangsung', past:'Telah Berlangsung' };
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const dayFormat = new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Jakarta',year:'numeric',month:'2-digit',day:'2-digit'});
  let activeFilter='all', active=[], index=0, paused=reduce.matches, timer=null, lastDay='';
  let hover=false, focused=false;
  function dateWIB(){
    const v=Object.fromEntries(dayFormat.formatToParts(new Date()).filter(p=>p.type!=='literal').map(p=>[p.type,p.value]));
    return v.year+'-'+v.month+'-'+v.day;
  }
  function updateStatuses(){
    lastDay=dateWIB();
    slides.forEach(slide=>{
      const status=lastDay<slide.dataset.start?'upcoming':lastDay>slide.dataset.end?'past':'live';
      slide.dataset.status=status;
      const badge=slide.querySelector('.agenda-status');badge.dataset.status=status;badge.textContent=labels[status];
      const link=slide.querySelector('.agenda-register');if(link)link.hidden=status!=='upcoming';
    });
  }
  function syncPause(){
    pause.textContent=paused?'▶':'Ⅱ';
    pause.title=pause.getAttribute('aria-label');pause.setAttribute('aria-label',paused?'Putar otomatis':'Jeda putar otomatis');
    pause.title=paused?'Putar otomatis':'Jeda putar otomatis';
  }
  function resetTimer(){
    clearInterval(timer);timer=null;
    if(!paused&&!hover&&!focused&&!document.hidden&&active.length>1)timer=setInterval(()=>show(index+1),7000);
  }
  function show(n){
    index=active.length?(n%active.length+active.length)%active.length:0;
    slides.forEach(slide=>{slide.hidden=slide!==active[index];if(slide.hidden)slide.querySelectorAll('video').forEach(v=>v.pause())});
    ensureInstagram(active[index]);
    [...dots.children].forEach((dot,i)=>dot.setAttribute('aria-current',String(i===index)));
    empty.hidden=active.length>0;
    page.textContent=active.length?(index+1)+' / '+active.length:'0 / 0';
    prev.disabled=next.disabled=pause.disabled=active.length<2;
  }
  function applyFilter(filter,preserve=false){
    const old=active[index];activeFilter=filter;
    filters.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===filter)));
    active=slides.filter(s=>filter==='all'||s.dataset.status===filter).sort((a,b)=>{
      const order={live:0,upcoming:1,past:2};
      return order[a.dataset.status]-order[b.dataset.status] ||
        (a.dataset.status==='past'?b.dataset.start.localeCompare(a.dataset.start):a.dataset.start.localeCompare(b.dataset.start));
    });
    dots.replaceChildren();
    active.forEach((slide,i)=>{
      const b=document.createElement('button');b.type='button';b.className='agenda-dot';
      b.setAttribute('aria-label','Tampilkan '+slide.querySelector('h3').textContent);
      b.addEventListener('click',()=>{show(i);resetTimer()});dots.append(b);
    });
    show(preserve&&active.includes(old)?active.indexOf(old):0);resetTimer();
  }
  filters.forEach(b=>b.addEventListener('click',()=>applyFilter(b.dataset.filter)));
  prev.addEventListener('click',()=>{show(index-1);resetTimer()});
  next.addEventListener('click',()=>{show(index+1);resetTimer()});
  pause.addEventListener('click',()=>{paused=!paused;syncPause();resetTimer()});
  root.addEventListener('mouseenter',()=>{hover=true;resetTimer()});
  root.addEventListener('mouseleave',()=>{hover=false;resetTimer()});
  root.addEventListener('focusin',()=>{focused=true;resetTimer()});
  root.addEventListener('focusout',e=>{if(!root.contains(e.relatedTarget)){focused=false;resetTimer()}});
  slider.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();show(index+(e.key==='ArrowRight'?1:-1));resetTimer()}});
  let touchX=0,touchY=0;
  slider.addEventListener('touchstart',e=>{touchX=e.changedTouches[0].clientX;touchY=e.changedTouches[0].clientY},{passive:true});
  slider.addEventListener('touchend',e=>{
    const dx=e.changedTouches[0].clientX-touchX,dy=e.changedTouches[0].clientY-touchY;
    if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.4){show(index+(dx<0?1:-1));resetTimer()}
  },{passive:true});
  document.addEventListener('visibilitychange',()=>{if(dateWIB()!==lastDay){updateStatuses();applyFilter(activeFilter,true)}resetTimer();if(!document.hidden)fetchAgenda()});
  updateStatuses();syncPause();applyFilter('all');
  fetchAgenda();
  setInterval(fetchAgenda,60000);
  setInterval(()=>{if(dateWIB()!==lastDay){updateStatuses();applyFilter(activeFilter,true)}},60000);
})();
