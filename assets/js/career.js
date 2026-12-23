(() => {
  'use strict';
  const SHEET_ID='1G2lxJ7MAe3WoleEqbQm-HZKiy5eLQUa9V4pDD0jnqlA';
  const TABS=['Job Listing','Career'], MASTER_TAB='Master Perusahaan', INTERVAL=60000;
  const HEADERS=['Posisi','Perusahaan','Divisi','Lokasi','Jenis Pekerjaan','Deskripsi Pekerjaan','Kualifikasi','Batas Pendaftaran','Link Pendaftaran','Status'];
  const el=id=>document.getElementById(id);
  const list=el('jobList'),notice=el('jobNotice'),count=el('jobCount'),workspace=el('careerWorkspace'),pane=el('jobDetailPane'),linkNotice=el('jobLinkNotice'),detail=el('jobDetail');
  const filters={'jobCompany':'company','jobLocation':'location','jobType':'type','jobDepartment':'department'};
  document.querySelector('.career-safety')?.remove();
  let jobs=[],loaded=false,failed=false,inflight=false,activeJob=null;
  function node(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n}
  function safeURL(value){try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password?u.href:''}catch{return ''}}
  function cellDate(cell){
    const pad=n=>String(n).padStart(2,'0');
    for(const raw of [cell?.v,cell?.f]){
      const text=String(raw??'').trim();
      if(!text)continue;
      const g=text.match(/^Date\((\d{4}),(\d{1,2}),(\d{1,2})(?:,.*)?\)$/);
      const dmy=text.match(/^(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})$/);
      const iso=text.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
      const date=g?g[1]+'-'+pad(Number(g[2])+1)+'-'+pad(g[3]):dmy?dmy[3]+'-'+pad(dmy[2])+'-'+pad(dmy[1]):iso?iso[1]+'-'+pad(iso[2])+'-'+pad(iso[3]):'';
      if(!date)continue;
      const parsed=new Date(date+'T00:00:00Z');
      if(!Number.isNaN(parsed.valueOf())&&parsed.toISOString().slice(0,10)===date)return date;
    }
    return '';
  }
  function todayWIB(){
    const p=new Intl.DateTimeFormat('en-CA',{year:'numeric',month:'2-digit',day:'2-digit',timeZone:'Asia/Jakarta'}).formatToParts(new Date());
    const get=t=>p.find(v=>v.type===t)?.value;
    return get('year')+'-'+get('month')+'-'+get('day');
  }
  function dateLabel(v){return v?new Intl.DateTimeFormat('id-ID',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(v+'T00:00:00Z')):''}
  const norm=v=>String(v??'').replace(/\u200b/g,'').trim().toLowerCase().replace(/\s+/g,' ');
  const cellText=c=>String(c?.v??c?.f??'').replace(/\u200b/g,'').trim();
  function readTable(resp,headers,optional=[]){
    if(resp?.status!=='ok'||!Array.isArray(resp.table?.cols)||!Array.isArray(resp.table?.rows))throw Error('Data tidak tersedia');
    let rows=resp.table.rows;
    let labels=resp.table.cols.map(c=>norm(c.label));
    let columns=[...headers,...optional].map(h=>labels.indexOf(norm(h)));
    if(columns.slice(0,headers.length).some(i=>i<0)&&rows.length){
      labels=(rows[0].c||[]).map(c=>norm(cellText(c)));
      columns=[...headers,...optional].map(h=>labels.indexOf(norm(h)));
      if(columns.slice(0,headers.length).every(i=>i>=0))rows=rows.slice(1);
    }
    if(columns.slice(0,headers.length).some(i=>i<0))throw Error('Header sheet tidak sesuai');
    return rows.map(row=>columns.map(i=>i<0?null:row.c?.[i]));
  }
  function parseMaster(resp){
    const map=new Map();
    for(const cs of readTable(resp,['Perusahaan','URL Logo'])){
      const company=norm(cellText(cs[0])),url=safeURL(cellText(cs[1]));
      if(company&&url&&!map.has(company))map.set(company,url);
    }
    return map;
  }
  function jobId(fields){
    const key=fields.map(norm).join('\u001f');
    let hash=2166136261;
    for(const ch of key){hash^=ch.codePointAt(0);hash=Math.imul(hash,16777619);}
    return 'job-'+(hash>>>0).toString(36);
  }
  function parse(resp,logos=new Map(),today=todayWIB()){
    const result=[],seen=new Set();
    for(const cs of readTable(resp,HEADERS,['Key Skills','Salary'])){
      const v=i=>cellText(cs[i]);
      if(norm(v(9))!=='open')continue;
      const title=v(0),company=v(1),department=v(2),location=v(3),type=v(4),description=v(5),qualifications=v(6),closing=cellDate(cs[7]),apply=safeURL(v(8));
      if(!title||!company||!department||!location||!type||!description||!qualifications||!apply)continue;
      if((v(7)&&!closing)||(closing&&closing<today))continue;
      const id=jobId([title,company,department,location,type]);
      if(seen.has(id))continue;
      seen.add(id);
      result.push({id,title,company,department,location,type,description,qualifications,skills:v(10),salary:String(cs[11]?.f??cs[11]?.v??'').trim(),closing,apply,logo:logos.get(norm(company))||''});
    }
    return result;
  }
  const active=j=>!j.closing||j.closing>=todayWIB();
  function syncFilters(){
    for(const [id,key] of Object.entries(filters)){
      const s=el(id),prev=s.value,defaultLabel=s.options[0]?.textContent||'Semua';
      s.replaceChildren(node('option','',defaultLabel));s.options[0].value='';
      const values=[...new Set(jobs.filter(active).map(j=>j[key]))].sort((a,b)=>a.localeCompare(b,'id'));
      for(const v of values){const o=node('option','',v);o.value=v;s.append(o)}
      s.value=values.includes(prev)?prev:'';
    }
  }
  function linkButton(label,url,cls){const a=node('a',cls,label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a}
  function logo(j){
    const box=node('div','career-company-logo');
    if(j.logo){const im=node('img');im.src=j.logo;im.alt='Logo '+j.company;im.loading='lazy';im.referrerPolicy='no-referrer';im.addEventListener('error',()=>{im.remove();box.textContent=j.company.slice(0,2).toUpperCase()});box.append(im)}else box.textContent=j.company.slice(0,2).toUpperCase();
    return box;
  }
  function salaryLine(value){
    const p=node('p','career-deadline','Salary: '+value);Object.assign(p.style,{textAlign:'left',fontWeight:'600',margin:'2px 0 5px'});return p;
  }
  function placeDetailPane(){
    const card=activeJob?[...list.children].find(x=>x.dataset.jobId===activeJob):null;
    if(card){if(pane.parentElement!==card)card.append(pane);pane.hidden=false;}
    else {pane.hidden=true;if(pane.parentElement!==workspace)workspace.append(pane);}
  }
  let lastListSignature='',visibleJobs=[];
  function jobCard(j){
    const article=node('article','career-card');article.dataset.jobId=j.id;
    article.classList.toggle('is-selected',activeJob===j.id);
    const summaryBox=node('div','career-card-summary'),top=node('div','career-card-top'),body=node('div','career-card-copy');
    body.append(node('h3','',j.title),node('p','career-company',j.company+' · '+j.department));top.append(logo(j),body);
    const meta=node('div','career-meta');
    [j.location,j.type].filter(Boolean).forEach(v=>meta.append(node('span','',v)));
    summaryBox.append(top,meta);
    if(j.salary)summaryBox.append(salaryLine(j.salary));
    const summary=listItems(j.description)[0];if(summary)summaryBox.append(node('p','career-card-excerpt',summary));
    if(j.closing)summaryBox.append(node('p','career-deadline','Batas pendaftaran: '+dateLabel(j.closing)));
    const actions=node('div','career-card-actions'),b=node('button','btn outline',activeJob===j.id?'Tutup Detail':'Lihat Detail');
    b.type='button';b.setAttribute('aria-controls','jobDetailPane');b.setAttribute('aria-expanded',String(activeJob===j.id));const chevron=node('span','career-chevron');chevron.setAttribute('aria-hidden','true');b.append(chevron);b.addEventListener('click',()=>activeJob===j.id?clearSelection(true):openJob(j.id,true,true));actions.append(b);
    article.append(summaryBox,actions);return article;
  }
  function render(){
    const q=el('jobSearch').value.trim().toLowerCase();
    const available=failed?[]:jobs.filter(active);
    visibleJobs=available.filter(j=>Object.entries(filters).every(([id,key])=>!el(id).value||el(id).value===j[key])&&(!q||[j.title,j.company,j.department,j.location,j.description,j.qualifications,j.skills].join(' ').toLowerCase().includes(q)));
    if(activeJob&&!visibleJobs.some(j=>j.id===activeJob))clearSelection(false);
    const signature=JSON.stringify([visibleJobs,activeJob]);
    if(signature!==lastListSignature){
      if(pane.parentElement!==workspace)workspace.append(pane);
      list.replaceChildren(...visibleJobs.map(jobCard));lastListSignature=signature;
    }
    placeDetailPane();
    notice.hidden=visibleJobs.length>0;
    if(failed){count.textContent='Informasi belum tersedia';notice.textContent='Informasi lowongan belum dapat dimuat. Silakan kembali beberapa saat lagi.'}
    else if(!loaded){count.textContent='Memuat lowongan…';notice.textContent='Memuat informasi lowongan kerja…'}
    else if(!available.length){count.textContent='0 lowongan aktif';notice.textContent='Belum ada lowongan aktif saat ini. Silakan kunjungi kembali halaman ini untuk informasi terbaru.'}
    else if(!visibleJobs.length){count.textContent='0 dari '+available.length+' lowongan';notice.textContent='Tidak ada lowongan yang cocok dengan pencarian Anda.'}
    else count.textContent=visibleJobs.length+' dari '+available.length+' lowongan aktif';
  }
  function clearSelection(restoreFocus=true,clearHash=true){
    const previous=activeJob;activeJob=null;detail.hidden=true;detail.replaceChildren();linkNotice.hidden=true;workspace.classList.remove('has-selection');placeDetailPane();
    if(clearHash&&location.hash.startsWith('#job=')){try{const u=new URL(location.href);u.hash='';history.replaceState(null,'',u.href)}catch{}}
    if(restoreFocus){render();const card=[...list.children].find(x=>x.dataset.jobId===previous);if(card){card.querySelector('button')?.focus({preventScroll:true});card.scrollIntoView({block:'start'});}}
  }
  function listItems(value){
    // Handle bullets pasted from Word, WhatsApp, or Sheets, plus numbered lists.
    const marker=/^\s*(?:(?:[•●◦▪‣∙–—]|[-*])\s*|\d+[.)]\s+|[a-z][.)]\s+)/i;
    return String(value??'').replace(/\r\n?/g,'\n')
      .replace(/\s*[•●◦▪‣∙]\s*/g,'\n• ')
      .split('\n').map(x=>x.trim().replace(marker,'').trim()).filter(Boolean);
  }
  function section(parent,title,value,bullets=false){
    if(!value)return;
    const box=node('section','career-detail-section'),heading=node('h3','',title);
    Object.assign(box.style,{padding:'18px 0 0',marginTop:'14px',borderTop:'1px solid var(--line)'});
    Object.assign(heading.style,{margin:'0 0 11px',fontSize:'17px',lineHeight:'1.4',textAlign:'left'});
    box.append(heading);
    const marked=/[•●◦▪‣∙]|(?:^|\n)\s*(?:[-*–—]\s+|\d+[.)]\s+)/.test(value);
    if(bullets||marked){
      const items=listItems(value);
      if(!items.length)return;
      const ul=node('ul','career-clean-list');
      Object.assign(ul.style,{margin:'0',paddingInlineStart:'1.4em',listStyle:'disc outside',textAlign:'left'});
      items.forEach(v=>{
        const item=node('li','',v);
        Object.assign(item.style,{paddingInlineStart:'4px',margin:'0 0 8px',lineHeight:'1.65',textAlign:'left',overflowWrap:'break-word'});
        ul.append(item);
      });
      if(ul.lastElementChild)ul.lastElementChild.style.marginBottom='0';
      box.append(ul);
    }else{
      const copy=node('p','',value);
      Object.assign(copy.style,{textAlign:'left',lineHeight:'1.65',whiteSpace:'pre-line',margin:'0'});
      box.append(copy);
    }
    parent.append(box);
  }
  function openJob(id,writeHash,moveFocus=false){
    const j=jobs.find(x=>x.id===id&&active(x));if(!j||failed)return;
    const same=activeJob===id;activeJob=id;detail.replaceChildren();detail.hidden=false;linkNotice.hidden=true;workspace.classList.add('has-selection');
    const header=node('div','career-detail-header'),title=node('h2','',j.title);title.id='jobDetailTitle';
    const brand=logo(j);Object.assign(brand.style,{width:'clamp(52px, 12vw, 84px)',height:'clamp(52px, 12vw, 84px)',flexShrink:'0'});
    const identity=node('div','career-card-copy');Object.assign(identity.style,{flex:'1',minWidth:'0',overflowWrap:'anywhere'});
    identity.append(title,node('p','career-company',j.company+' · '+j.department),node('p','career-deadline',j.location+' · '+j.type));
    if(j.salary)identity.append(salaryLine(j.salary));
    if(j.closing)identity.append(node('p','career-deadline','Batas pendaftaran: '+dateLabel(j.closing)));
    const close=node('button','btn outline career-back','Tutup Detail');close.type='button';close.addEventListener('click',()=>clearSelection(true));header.append(brand,identity);
    title.style.fontSize='clamp(19px, 3vw, 25px)';title.style.lineHeight='1.3';
    for(const p of identity.querySelectorAll('p'))p.style.textAlign='left';
    detail.append(header);
    if(j.poster){const image=node('img','career-poster');image.src=j.poster;image.alt='Poster '+j.title;image.referrerPolicy='no-referrer';image.addEventListener('error',()=>image.remove());detail.append(image)}
    section(detail,'Job Description',j.description);
    section(detail,'Qualifications',j.qualifications,true);
    section(detail,'Key Skills',j.skills,true);
    section(detail,'Pendidikan minimal',j.education);section(detail,'Pengalaman kerja',j.experience);
    section(detail,'Responsibilities',j.responsibilities,true);
    section(detail,'Benefits',j.benefits,true);
    const actions=node('div','career-detail-actions');
    const share=node('button','btn outline','Salin tautan lowongan');share.type='button';
    const copyStatus=node('p','career-copy-status');copyStatus.setAttribute('role','status');copyStatus.hidden=true;
    share.addEventListener('click',async()=>{
      const u=new URL(location.href);u.hash='job='+encodeURIComponent(j.id);
      try{await navigator.clipboard.writeText(u.href);share.textContent='Tautan disalin';copyStatus.textContent='Tautan lowongan berhasil disalin.';copyStatus.hidden=false}
      catch{
        let field=actions.querySelector('input');
        if(!field){field=node('input','career-copy-link');field.type='text';field.readOnly=true;field.setAttribute('aria-label','Tautan lowongan untuk disalin');actions.append(field)}
        field.value=u.href;field.focus();field.select();copyStatus.textContent='Salin tautan yang telah dipilih secara manual.';copyStatus.hidden=false;
      }
    });
    actions.append(linkButton('Apply Now',j.apply,'btn'),share,close);detail.append(actions,copyStatus);
    if(writeHash){try{const u=new URL(location.href);u.hash='job='+encodeURIComponent(j.id);history.replaceState(null,'',u.href)}catch{}}
    render();
    if(!same&&pane.animate&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){pane.animate([{opacity:0,transform:'translateY(-6px)'},{opacity:1,transform:'translateY(0)'}],{duration:180,easing:'ease-out'});}
    if(moveFocus){title.tabIndex=-1;title.focus({preventScroll:true});pane.scrollIntoView({block:'start',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}
  }
  function openHash(){
    const hash=location.hash;
    if(!hash.startsWith('#job=')){linkNotice.hidden=true;if(activeJob){clearSelection(false,false);render()}return;}
    if(!loaded||failed)return;
    let id;try{id=decodeURIComponent(hash.slice(5))}catch{id='';}
    if(!jobs.some(j=>j.id===id&&active(j))){clearSelection(false,false);render();linkNotice.textContent='Lowongan yang dibagikan sudah tidak tersedia. Silakan lihat lowongan aktif lainnya.';linkNotice.hidden=false;return;}
    if(activeJob!==id){el('jobSearch').value='';Object.keys(filters).forEach(key=>el(key).value='');openJob(id,false,true);}

  }
  function getSheet(tab,range){
    return new Promise((resolve,reject)=>{
      const callback='peopleCareerResponse_'+Math.random().toString(36).slice(2);
      const script=document.createElement('script');let done=false;
      const finish=(err,value)=>{if(done)return;done=true;clearTimeout(timeout);script.remove();window[callback]=()=>{};setTimeout(()=>{delete window[callback]},30000);err?reject(err):resolve(value)};
      const timeout=setTimeout(()=>finish(Error('Timeout')),12000);
      window[callback]=resp=>finish(null,resp);
      script.onerror=()=>finish(Error('Gagal memuat sheet'));
      script.src='https://docs.google.com/spreadsheets/d/'+SHEET_ID+'/gviz/tq?'+(tab?'sheet='+encodeURIComponent(tab)+'&':'')+'headers=1&range='+encodeURIComponent(range)+'&tqx='+encodeURIComponent('out:json;responseHandler:'+callback)+'&_='+Date.now();
      script.async=true;document.head.append(script);
    });
  }
  async function getJobTable(){
    for(const tab of [...TABS,null]){
      try{const resp=await getSheet(tab,'A1:L');readTable(resp,HEADERS);return resp}catch{}
    }
    throw Error('Sheet Job Listing tidak tersedia');
  }
  async function load(){
    if(inflight||document.hidden)return;
    inflight=true;
    try{
      const [resp,logos]=await Promise.all([getJobTable(),getSheet(MASTER_TAB,'A1:B').then(parseMaster).catch(()=>new Map())]);
      const next=parse(resp,logos),changed=JSON.stringify(jobs)!==JSON.stringify(next);
      jobs=next;loaded=true;failed=false;
      if(changed){syncFilters();if(activeJob){if(jobs.some(j=>j.id===activeJob&&active(j)))openJob(activeJob,false);else clearSelection(false)}}
      render();if(!activeJob&&location.hash.startsWith('#job='))openHash();
    }catch{
      failed=true;jobs=[];syncFilters();clearSelection(false,false);render();
    }finally{inflight=false;}
  }
  el('jobSearch').addEventListener('input',render);
  Object.keys(filters).forEach(id=>el(id).addEventListener('change',render));
  el('jobReset').addEventListener('click',()=>{el('jobSearch').value='';Object.keys(filters).forEach(id=>el(id).value='');render()});
  window.addEventListener('hashchange',openHash);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)load()});
  load();setInterval(()=>{render();load()},INTERVAL);
})();
