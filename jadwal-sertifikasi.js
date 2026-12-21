(() => {
  'use strict';
  const root = document.getElementById('schedule-page');
  if (!root) return;
  const el = id => document.getElementById(id);
  const months = [['Januari','January'],['Februari','February'],['Maret','March'],['April','April'],['Mei','May'],['Juni','June'],['Juli','July'],['Agustus','August'],['September','September'],['Oktober','October'],['November','November'],['Desember','December']];
  const statusNames = {
    'tentatif':['Tentatif','Tentative'], 'terkonfirmasi':['Terkonfirmasi','Confirmed'],
    'pendaftaran dibuka':['Pendaftaran dibuka','Registration open'],
    'ditutup':['Ditutup','Closed'], 'selesai':['Selesai','Completed'],
    'dibatalkan':['Dibatalkan','Cancelled'], 'belum dijadwalkan':['Belum dijadwalkan','Not scheduled']
  };
  const sheetId = '1mLZ8oFTuxtr5bZS--Lz0e9MYaal3JyXbPkgk5vaKNrg';
  const gid = '1141129257';
  const q = 'select C,D,E,F,G,H,I,J,K,L,M,N where L = \'Ya\' and F >= 1 and F <= 12 and G >= 1 and G <= 4 order by F,G,D';
  const tr = (a,b) => document.documentElement.lang === 'en' ? b : a;
  const clean = value => String(value ?? '').trim();
  const cell = (row,i) => row.c?.[i] || {};
  const val = (row,i) => cell(row,i).v;
  const txt = (row,i) => clean(cell(row,i).v);
  let rows = [], phase = 'loading', loadedAt = null, timer = null, pending = null, serial = 0;
  function parseDate(c) {
    if (!c?.v) return null;
    const m = /^Date\((\d{4}),(\d{1,2}),(\d{1,2})/.exec(String(c.v));
    if (m) {
      const date = new Date(+m[1],+m[2],+m[3]);
      return Number.isNaN(date.valueOf()) ? null : date;
    }
    const raw = clean(c.v);
    if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) {
      const date = new Date(raw+'T00:00:00');
      return Number.isNaN(date.valueOf()) ? null : date;
    }
    return null;
  }
  function officialDate(r) {
    const fmt = new Intl.DateTimeFormat(tr('id-ID','en-GB'),{day:'numeric',month:'short',year:'numeric'});
    if (r.start && r.end && r.end >= r.start && +r.end !== +r.start) return fmt.format(r.start)+' – '+fmt.format(r.end);
    return r.start ? fmt.format(r.start) : tr('Minggu ke-','Week ')+r.week;
  }
  function parse(row) {
    const month = Number(val(row,3)), week = Number(val(row,4)), status = txt(row,8).toLowerCase();
    if (txt(row,9).toLowerCase() !== 'ya' || !txt(row,1) || !Number.isInteger(month) || month<1 || month>12 || !Number.isInteger(week) || week<1 || week>4 || !statusNames[status] || status==='belum dijadwalkan') return null;
    const raw = val(row,10);
    const amount = typeof raw === 'number' ? raw : /^\d+$/.test(clean(raw)) ? Number(raw) : NaN;
    return {id:txt(row,0), name:txt(row,1), field:txt(row,2), month,week,
      start:parseDate(cell(row,5)), end:parseDate(cell(row,6)), tuk:txt(row,7), status,
      price: Number.isFinite(amount) && amount>=0 ? amount : null,
      url:txt(row,11)};
  }
  function node(tag, cls, value) {
    const n = document.createElement(tag); if(cls)n.className=cls;if(value!==undefined)n.textContent=value;return n;
  }
  function validUrl(raw) {
    try { const u = new URL(raw); return u.protocol === 'https:' && !u.username && !u.password ? u.href : null; } catch { return null; }
  }
  function nameFor(r) {
    if (document.documentElement.lang === 'en' && /^SK-\d{2}$/.test(r.id)) {
      const s = schemes[Number(r.id.slice(3))-1]; if (s && s[1]===r.name) return s[2];
    }
    return r.name;
  }
  function option(value,label){const n=node('option','',label);n.value=value;return n;}
  function fillFilters() {
    const oldMonth=el('schedule-month').value || '0', oldScheme=el('schedule-scheme').value || '';
    el('schedule-month').replaceChildren(option('0',tr('Semua bulan','All months')),...months.map((m,i)=>option(String(i+1),m[tr(0,1)])));
    el('schedule-month').value=oldMonth;
    const schemeRows=schemes.map((s,i)=>({id:'SK-'+String(i+1).padStart(2,'0'),name:s[1]}));
    el('schedule-scheme').replaceChildren(option('',tr('Semua skema','All schemes')),...schemeRows.map(r=>option(r.id,nameFor(r))));
    el('schedule-scheme').value=oldScheme;
  }
  function meta(label,value) {
    const d=node('div','schedule-meta-item'); d.append(node('dt','',label),node('dd','',value));return d;
  }
  function card(r) {
    const c=node('article','schedule-card');
    const head=node('div','schedule-card-top'), badge=node('span','schedule-status '+(r.status==='pendaftaran dibuka'?'is-open':r.status==='tentatif'?'is-tentative':'is-neutral'),statusNames[r.status][tr(0,1)]);
    head.append(node('span','schedule-field',r.field),badge);
    c.append(head,node('h3','',nameFor(r)));
    const details=node('dl','schedule-meta');
    details.append(meta(tr('Jadwal','Schedule'),officialDate(r)),meta('TUK',r.tuk||tr('Akan diinformasikan','To be announced')));
    c.append(details);
    const bottom=node('div','schedule-card-bottom'), price=node('div','schedule-price');
    price.append(node('span','',tr('Biaya per peserta','Fee per participant')),node('strong','',r.price===null?tr('Hubungi Kami','Contact us'):'Rp'+new Intl.NumberFormat('id-ID').format(r.price)));
    bottom.append(price);
    const isOpen=r.status==='pendaftaran dibuka', ended=['ditutup','selesai','dibatalkan'].includes(r.status);
    if(!ended){
      const url = isOpen ? validUrl(r.url) : null;
      const a=node('a','schedule-action',url?tr('Daftar sertifikasi','Register'):tr('Tanya jadwal','Ask about schedule'));
      a.href=url||('https://wa.me/6281515309992?text='+encodeURIComponent(tr('Halo, saya ingin mengetahui jadwal sertifikasi ','Hello, I would like information about certification for ')+r.name+' — '+months[r.month-1][0]+' 2027, minggu '+r.week+'.'));
      a.target='_blank';a.rel='noopener noreferrer';bottom.append(a);
    }
    c.append(bottom);return c;
  }
  function display() {
    fillFilters();
    const month=Number(el('schedule-month').value), scheme=el('schedule-scheme').value;
    const status=el('schedule-status-line'), list=el('schedule-results');
    list.replaceChildren();
    status.textContent=phase==='loading'?tr('Memuat jadwal dari Google Sheets…','Loading schedule from Google Sheets…'):phase==='error'?tr('Jadwal belum dapat dimuat. Silakan coba lagi atau hubungi kami.','Unable to load the schedule. Please retry or contact us.'):tr('Pembaruan diperiksa: ','Last checked: ')+new Intl.DateTimeFormat(tr('id-ID','en-GB'),{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Jakarta'}).format(loadedAt)+' WIB';
    if(phase!=='ready'){
      el('schedule-count').textContent='';
      const empty=node('div','schedule-empty',phase==='loading'?tr('Sedang mengambil jadwal terbaru.','Fetching the latest schedule.'):tr('Informasi jadwal sementara tidak tersedia.','Schedule information is temporarily unavailable.'));
      list.append(empty);return;
    }
    const filtered=rows.filter(r=>(!month||r.month===month)&&(!scheme||r.id===scheme));
    el('schedule-count').textContent=filtered.length+' '+tr('jadwal ditemukan','sessions found');
    if(!filtered.length){
      const empty=node('div','schedule-empty');
      empty.append(node('h3','',tr('Belum ada jadwal yang dipublikasikan','No published schedules')),node('p','',tr('Silakan pilih bulan atau skema lain, atau hubungi kami untuk informasi lebih lanjut.','Choose another month or scheme, or contact us for more information.')));
      const a=node('a','schedule-action',tr('Hubungi Kami','Contact us'));a.href='hubungi-kami.html';empty.append(a);list.append(empty);return;
    }
    for(let m=1;m<=12;m++){
      const group=filtered.filter(r=>r.month===m);if(!group.length)continue;
      const section=node('section','schedule-month-group'), heading=node('h2','',months[m-1][tr(0,1)]+' 2027'), grid=node('div','schedule-grid');
      group.forEach(r=>grid.append(card(r)));section.append(heading,grid);list.append(section);
    }
  }
  // Google Visualization public-data endpoint. The server query selects only approved rows,
  // and the reader checks the publication flag again before rendering.
  function load(){
    if(pending)pending();
    phase='loading';display();
    const callback='lspScheduleFeed'+(++serial), script=document.createElement('script');
    let finished=false;
    const done=(data,error)=>{
      if(finished)return;finished=true;clearTimeout(timer);script.remove();window[callback]=()=>{};pending=null;
      if(error||data?.status!=='ok'||!Array.isArray(data?.table?.rows)){phase='error';rows=[];}
      else{rows=data.table.rows.map(parse).filter(Boolean).sort((a,b)=>a.month-b.month||a.week-b.week||a.name.localeCompare(b.name,'id'));phase='ready';loadedAt=new Date();}
      display();
    };
    pending=()=>{finished=true;clearTimeout(timer);script.remove();window[callback]=()=>{};pending=null;};
    window[callback]=data=>done(data,false);
    const params=new URLSearchParams({gid,range:'C6:N500',headers:'1',tq:q,tqx:'out:json;responseHandler:'+callback,cacheBust:String(Date.now())});
    script.src='https://docs.google.com/spreadsheets/d/'+sheetId+'/gviz/tq?'+params.toString();
    script.onerror=()=>done(null,true);
    timer=setTimeout(()=>done(null,true),15000);document.head.append(script);
  }
  el('schedule-month').addEventListener('change',display);
  el('schedule-scheme').addEventListener('change',display);
  el('schedule-reset').addEventListener('click',()=>{el('schedule-month').value='0';el('schedule-scheme').value='';display();});
  el('schedule-refresh').addEventListener('click',load);
  for(const id of ['id','en'])el(id).addEventListener('click',display);
  load();
})();
