const SITE_ROOT = new URL('../../', document.currentScript.src);

/* PEOPLE — Interaksi katalog, daftar kebutuhan dan pengajuan WhatsApp. */
const imageSources = {"C02.webp":"assets/media/eae4669ff4b3fdd6.webp","D11.webp":"assets/media/b33e8a719895dd47.webp","B13.webp":"assets/media/e7ff4a5346ed0241.webp","A02.webp":"assets/media/b8a3ae672759b638.webp","A04.webp":"assets/media/1ea3d44732cd1d99.webp","D14.webp":"assets/media/98d0fa0aad41a98d.webp","B10.webp":"assets/media/e75c1555e762bc96.webp","C07.webp":"assets/media/d6e29907ddfd3474.webp","A14.webp":"assets/media/c41212a06c4ba242.webp","A05.webp":"assets/media/26c1dc515a6aa5f0.webp","A07.webp":"assets/media/6e6f587dd770677d.webp","C06.webp":"assets/media/178d4097c0acf429.webp","C12.webp":"assets/media/ab82af6ae00faba7.webp","D03.webp":"assets/media/5ea940c71c4f8254.webp","C13.webp":"assets/media/568fd2689322bfc8.webp","A12.webp":"assets/media/dbdb08f989441d43.webp","C16.webp":"assets/media/6806d35f3388b683.webp","A16.webp":"assets/media/c6d6aa673a795c74.webp","D05.webp":"assets/media/05395b866ef0cb8c.webp","B07.webp":"assets/media/696401feee14c838.webp","D10.webp":"assets/media/2603f0680ab1ca5c.webp","A15.webp":"assets/media/16c4e81d39223817.webp","B04.webp":"assets/media/347d76dedc728c83.webp","C08.webp":"assets/media/1f21e44bcad96880.webp","C11.webp":"assets/media/577402a66634a68d.webp","C15.webp":"assets/media/f5c1efa7e7425c37.webp","B14.webp":"assets/media/453d35bbbe56b410.webp","B12.webp":"assets/media/8f2855c4357404a0.webp","A08.webp":"assets/media/ac7491a98b9ad851.webp","B09.webp":"assets/media/9c5c98d06595295a.webp","D12.webp":"assets/media/313d882d06733091.webp","C09.webp":"assets/media/8c8b8b0f5ff821ef.webp","C01.webp":"assets/media/d36f6966145eb7c0.webp","A13.webp":"assets/media/9c58a8918e743343.webp","B16.webp":"assets/media/41ad547f9afdcb41.webp","D16.webp":"assets/media/ebc30d6986cbc0d2.webp","B11.webp":"assets/media/3ef4372d04b56593.webp","D04.webp":"assets/media/91bdf93d78b2444c.webp","B05.webp":"assets/media/c4af1e22fe7a7ef5.webp","D08.webp":"assets/media/0061400cc6494847.webp","D06.webp":"assets/media/bca1e71f6ba82ca1.webp","A11.webp":"assets/media/4739e5a4382f703e.webp","C14.webp":"assets/media/9aacfb2257825b3d.webp","D15.webp":"assets/media/9e61a73a0ed70c1c.webp","D07.webp":"assets/media/31ff769a4734758c.webp","D13.webp":"assets/media/960ea3f5a4f4b501.webp","B08.webp":"assets/media/e7a5caa0e411c444.webp","D02.webp":"assets/media/21436520b41757f1.webp","B15.webp":"assets/media/ae32d887019c8407.webp","A03.webp":"assets/media/bc75282ccb2890af.webp","B02.webp":"assets/media/b818185c7590c101.webp","B01.webp":"assets/media/7f4dc6e3462d0420.webp","B06.webp":"assets/media/eb5d32da3f280224.webp","C10.webp":"assets/media/ccb2842a8ada3ad8.webp","B03.webp":"assets/media/fce01e2e4167e96d.webp","A09.webp":"assets/media/7f327c2ee56fa560.webp","A10.webp":"assets/media/594680ece795a191.webp","A01.webp":"assets/media/10fb4a852bf2793d.webp","C03.webp":"assets/media/0b8a77a054fa4841.webp","D09.webp":"assets/media/8ee3eb29045f9d85.webp","A06.webp":"assets/media/7a5a4732b707a958.webp","C04.webp":"assets/media/d46d7766fefcc207.webp","C05.webp":"assets/media/3864472cc92921bf.webp","D01.webp":"assets/media/a62dae24900b5f82.webp"};
const photoFallback = new URL('assets/media/4f25e3b57abdbcd1.webp',SITE_ROOT).href;

const services=[
{name:'PEOPLE Services',summary:'Jaga operasi HR dan GA lebih tertib, responsif, dan terdokumentasi.',items:['Payroll & Administration: penggajian, BPJS, absensi dan employee master','HR Operations: onboarding, probation, renewal, performance support dan exit','Industrial Relations: advisory, review dokumen dan koordinasi kasus','General Affairs: fasilitas, aset, kendaraan, vendor dan office services']},
{name:'PEOPLE Talent',summary:'Temukan talenta yang tepat dan bangun pipeline kepemimpinan.',items:['Recruitment & executive search, mass recruitment dan placement','Assessment: BEI/STAR, psikotes, assessment center dan 360 feedback','Talent management: nine-box, succession dan individual development plan','Managed recruitment: dedicated recruiter dan RPO']},
{name:'PEOPLE Advisory',summary:'Ubah strategi SDM menjadi keputusan dan rencana aksi yang terarah.',items:['Human capital strategy, HR operating model dan workforce planning','Organization design, job analysis, grading, salary structure dan KPI','Policy & SOP, budaya, people risk, IR & GA diagnostics','Project-based, retainer, fractional CHRO dan diagnostic engagement']},
{name:'PEOPLE Academy',summary:'Bangun keterampilan yang relevan dengan kebutuhan kinerja dan karier.',items:['Learning architecture: TNA, annual learning plan, kurikulum','Leadership development, management trainee, coaching','Technical training, train-the-trainer, e-learning dan dukungan sertifikasi','Learning operations: LMS, class management dan impact evaluation']},
{name:'PEOPLE Digital',summary:'Satukan proses dan data untuk keputusan SDM yang lebih terarah.',items:['HRIS implementation: konfigurasi, UAT, go-live dan support','Data foundation: cleansing, migration, master data dan governance','People analytics: headcount, turnover, payroll dan productivity','Process automation: workflow, document generation dan reporting']}
];
const packages=[['Essential Operations','Stabilkan operasi HR dasar: payroll, BPJS, master data, attendance, letters, reporting dan helpdesk.','Retainer + volume'],['Managed HRGA','Kelola HRGA end-to-end, dengan HRBP/GA dedicated, IR support, fasilitas dan aset.','Retainer + capacity + volume'],['Talent Growth','Bangun pipeline talenta dan pemimpin melalui recruitment, assessment, succession dan learning.','Per hire / peserta / program'],['Transformation','Tata ulang sistem HRGA melalui organization design, grading, KPI, HRIS, budaya dan kebijakan.','Project / milestone']];
const $=id=>document.getElementById(id),modal=$('modal'),money=n=>'Rp'+n.toLocaleString('id-ID');let category='Training & Development',page=1,cart=[];try{cart=JSON.parse(localStorage.getItem('peopleNeeds2026')||'[]').filter(id=>products.some(p=>p.id===id))}catch{}
function esc(v){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function photo(p){return new URL(imageSources[p.image] || ('assets/images/'+p.image),SITE_ROOT).href}
const cats=['Semua','Training & Development','Certification',...new Set(products.map(p=>p.cat).filter(c=>!['Training & Development','Certification'].includes(c)))];
const categoryDescriptions={"Semua":"Jelajahi seluruh layanan HRGA, program pengembangan SDM, dan skema sertifikasi kompetensi dalam katalog PEOPLE.","Training & Development":"Perencanaan kebutuhan pelatihan, pengembangan kepemimpinan, coaching, pelatihan teknis, e-learning, serta evaluasi hasil pembelajaran.","Certification":"Skema sertifikasi kompetensi bidang konstruksi dan bidang terkait melalui Lembaga Sertifikasi Profesi Mekatronik Konstruksi Nusantara, mencakup proteksi kebakaran, lift dan eskalator, elektrikal, alat berat, serta pekerjaan pendukung.","Shared Services":"Layanan administrasi bersama untuk payroll, BPJS, data karyawan, kehadiran, cuti, pelaporan HR, serta dukungan administrasi GA.","Konsultansi":"Konsultasi pengelolaan SDM dan organisasi, termasuk audit HR, desain organisasi, analisis jabatan, struktur gaji, KPI, kebijakan, dan SOP.","Outsourcing / Dedicated Services":"Penyediaan tenaga kerja khusus dan pengelolaan fungsi layanan, termasuk administrasi HR, rekrutmen, payroll, GA, dan dukungan operasional kantor.","HR Project":"Pelaksanaan proyek pengembangan dan transformasi HR, meliputi implementasi HRIS, migrasi data, sistem kinerja, transformasi budaya, integrasi HR, dan penataan dokumen.","Recruitment & Assessment":"Pencarian, seleksi, dan asesmen kandidat serta pengembangan pemetaan talenta melalui wawancara, psikotes, assessment center, dan pemeriksaan referensi.","HR Strategy":"Perencanaan strategis sumber daya manusia, workforce planning, strategi talenta dan suksesi, total rewards, produktivitas, digitalisasi HR, serta manajemen risiko SDM.","Industrial Relations":"Dukungan hubungan industrial melalui konsultasi, peninjauan dokumen kerja, pendampingan peraturan perusahaan dan PKB, penanganan keluhan, mediasi, serta audit risiko.","HR Operations":"Dukungan pelaksanaan operasional HR sehari-hari, seperti onboarding, kontrak, mutasi, kehadiran, benefit, kinerja, komunikasi karyawan, dan administrasi kepatuhan.","General Affairs":"Pengelolaan fasilitas, aset, kendaraan, vendor, perjalanan dinas, perlengkapan kantor, kegiatan internal, serta administrasi fasilitas perusahaan."};
const categoryCount=c=>c==='Semua'?products.length:products.filter(p=>p.cat===c).length;
const categoryUnits=()=>products.filter(p=>p.cat==='Certification').reduce((sum,p)=>sum+(p.unitCount||0),0);
function renderCategoryInfo(list,q){
  const panel=$('categoryInfo');
  if(!panel)return;
  const total=categoryCount(category);
  const label=category==='Certification'?'skema sertifikasi':'produk & layanan';
  panel.innerHTML='<div class="category-info-copy"><h3>'+esc(category==='Semua'?'Semua produk & program':category)+'</h3><p>'+esc(categoryDescriptions[category]||'')+'</p></div><div class="category-info-count"><strong>'+total+'</strong><span>'+label+'</span>'+(category==='Certification'?'<span class="category-unit-count">'+categoryUnits()+' unit kompetensi</span>':'')+(q?'<span class="category-search-count">'+list.length+' hasil pencarian</span>':'')+'</div>';
}
function syncCertificationAnchor(){
  try {
    const url=new URL(location.href);
    if(category==='Certification')url.hash='certification';
    else if(url.hash==='#certification')url.hash='';
    history.replaceState(null,'',url.href);
  }catch{}
}

const serviceImages=['B01.webp','A15.webp','B03.webp','A03.webp','B09.webp'];
if($('serviceGrid')) $('serviceGrid').innerHTML=services.map((s,i)=>'<article class="service"><img loading="lazy" src="'+photo({image:serviceImages[i]})+'" alt="Foto ilustratif '+esc(s.name)+'"><div class="service-text"><h3>'+esc(s.name)+'</h3><p>'+esc(s.summary)+'</p><button onclick="serviceDetail('+i+')">Jelajahi layanan →</button></div></article>').join('');
if($('packages')) $('packages').innerHTML=packages.map((p,i)=>'<article class="package"><h3>'+esc(p[0])+'</h3><p>'+esc(p[1])+'</p><p><strong>'+esc(p[2])+'</strong></p><button onclick="consult(null,'+i+')">Minta Penawaran →</button></article>').join('');
function filter(c){if(!cats.includes(c))return;category=c;page=1;$('search').value='';syncCertificationAnchor();render();$('market')?.scrollIntoView({block:'start'})}
function goPage(n){page=n;render();$('market')?.scrollIntoView({block:'start'})}
function render(){
  $('filters').innerHTML=cats.map(c=>'<button type="button" class="'+(c===category?'active':'')+'" aria-pressed="'+(c===category)+'" onclick="filter(\''+c+'\')"><span>'+esc(c)+'</span><span class="filter-count" aria-label="'+categoryCount(c)+' produk">'+categoryCount(c)+'</span></button>').join('');
  const q=$('search').value.trim().toLowerCase();
  const list=products.filter(p=>(category==='Semua'||p.cat===category)&&JSON.stringify(p).toLowerCase().includes(q));
  renderCategoryInfo(list,q);
  const size=category==='Certification'?16:9;const total=Math.max(1,Math.ceil(list.length/size));page=Math.min(page,total);$('products').innerHTML=list.slice((page-1)*size,page*size).map(p=>`<article class="product"><div class="product-img"><img src="${photo(p)}" alt="Foto ilustratif ${esc(p.name)}" loading="lazy" onerror="this.onerror=null;this.src=photoFallback"><span class="category">${esc(p.cat)}</span></div><div class="product-body"><h3>${esc(p.name)}</h3>${p.unitCount?`<span class="cert-unit">${p.unitCount} Unit Kompetensi · ${esc(p.domain)}</span><p class="cert-meta">Lembaga Sertifikasi Profesi Mekatronik Konstruksi Nusantara</p>`:''}<strong class="product-benefit-label">Manfaat untuk Anda</strong><ul class="benefits">${p.benefits.map(b=>'<li>'+esc(b)+'</li>').join('')}</ul><p><b>Lingkup / hasil:</b> ${esc(p.scope)}</p><div class="product-bottom"><div class="price">${p.unitCount?'Info Sertifikasi':'Minta penawaran'}</div><div class="basis">${p.unitCount?esc(p.basis):'Basis: '+esc(p.basis)}</div><button class="btn outline" onclick="detail(${p.id})">${p.unitCount?'Lihat Unit Kompetensi':'Lihat Detail'}</button><button class="btn" onclick="add(${p.id})">Tambah ke Daftar Kebutuhan</button></div></div></article>`).join('')||'<p>Tidak ada layanan yang sesuai.</p>';$('pagination').innerHTML=list.length?'<button class="btn outline" '+(page===1?'disabled':'')+' onclick="goPage('+(page-1)+')">Sebelumnya</button><span class="small">'+list.length+(category==='Certification'?' skema':' produk & layanan')+' · Halaman '+page+' / '+total+'</span><button class="btn outline" '+(page===total?'disabled':'')+' onclick="goPage('+(page+1)+')">Berikutnya</button>':''}
function save(){try{localStorage.setItem('peopleNeeds2026',JSON.stringify(cart))}catch{}$('count').textContent=cart.length}
function notify(t){$('toast').textContent=t;$('toast').style.display='block';clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>$('toast').style.display='none',2200)}
function add(id){if(cart.includes(id)){notify('Layanan sudah ada dalam daftar kebutuhan.');return}cart.push(id);save();notify('Layanan ditambahkan ke daftar kebutuhan.')}
function show(title,html){modal.innerHTML='<div class="row"><h2>'+esc(title)+'</h2><button class="close" aria-label="Tutup" onclick="modal.close()">×</button></div>'+html;if(!modal.open)modal.showModal()}
function serviceDetail(i){const s=services[i];show(s.name,'<p>'+esc(s.summary)+'</p><h3>Cakupan layanan</h3><ul class="benefits">'+s.items.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul><button class="btn" onclick="consult(null,null,'+i+')">Diskusikan Kebutuhan</button>')}
function detail(id){const p=products.find(x=>x.id===id);if(!p)return;
if(p.unitCount){show(p.name,'<p class="cert-meta">'+esc(p.provider)+'</p><span class="cert-unit">'+p.unitCount+' unit kompetensi · '+esc(p.domain)+'</span><h3>Manfaat & kebutuhan industri</h3><p>'+esc(p.scope)+'</p><h3>Unit Kompetensi</h3><ol class="unit-list">'+p.units.map(u=>'<li>'+esc(u.replace(/^\d+\.\s*/,''))+'</li>').join('')+'</ol><p class="notice">Persyaratan dasar, jadwal, biaya dan pelaksanaan asesmen perlu dikonfirmasi kepada LSP. Sertifikasi mengikuti hasil asesmen.</p><button class="btn" onclick="add('+id+');modal.close()">Tambah ke Daftar Kebutuhan</button> <button class="btn outline" onclick="consult('+id+')">Minta Informasi Sertifikasi</button>');return}
show(p.name,'<p>'+esc(p.cat)+'</p><h3>Manfaat untuk Anda</h3><ul class="benefits">'+p.benefits.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul><h3>Lingkup / hasil pekerjaan</h3><p>'+esc(p.scope)+'</p><p><b>Basis penagihan:</b> '+esc(p.basis)+'</p><p class="notice">Harga dan lingkup final dikonfirmasi melalui proposal.</p><button class="btn" onclick="add('+id+');modal.close()">Tambah ke Daftar Kebutuhan</button> <button class="btn outline" onclick="consult('+id+')">Minta Informasi</button>')}
function showCart(){let items=cart.map(i=>products.find(p=>p.id===i)).filter(Boolean);show('Daftar Kebutuhan',items.length?items.map(p=>'<div class="cart-line"><div><b>'+esc(p.name)+'</b><br>'+esc(p.cat)+'</div><button onclick="cart=cart.filter(x=>x!=='+p.id+');save();showCart()">Hapus</button></div>').join('')+'<p class="notice">Biaya berdasarkan lingkup dan volume yang disepakati, belum ada pembayaran.</p><button class="btn" onclick="consult(null,null,null,true)">Kirim Permintaan via WhatsApp</button>':'<p>Daftar kebutuhan masih kosong.</p>')}
function consult(id,pack,svc,multi){const p=products.find(x=>x.id===id);const v=multi?cart.map(id=>products.find(p=>p.id===id)?.name).filter(Boolean).join('\n'):p?(p.unitCount?'Sertifikasi LSP Mekatronik Konstruksi Nusantara - ':'')+p.name:Number.isInteger(pack)?packages[pack][0]:Number.isInteger(svc)?services[svc].name:'';show('Konsultasi & Permintaan Proposal','<p>Isi kebutuhan Anda dan lanjutkan ke WhatsApp untuk mengirim permintaan kepada tim PEOPLE.</p><form id="consultForm"><label>Nama / Perusahaan</label><input name="Nama" required><label>Email</label><input name="Email" type="email" required><label>Nomor WhatsApp</label><input name="WhatsApp" type="tel" required placeholder="08xxxxxxxxxx"><label>Kebutuhan</label><textarea name="Kebutuhan" rows="4" required>'+esc(v)+'</textarea><p class="notice">Data akan disalin ke pesan WhatsApp untuk nomor tujuan 0819-5334-1874. Anda perlu menekan Kirim di WhatsApp. Formulir belum terhubung ke database.</p><button class="btn">Kirim Permintaan via WhatsApp</button> <a class="btn outline" href="tel:+622130620245">Telepon Kantor</a></form>');$('consultForm').onsubmit=e=>{e.preventDefault();const data=new FormData(e.target);const text=['Halo Tim PEOPLE,','Saya ingin berkonsultasi / meminta proposal layanan.','','Nama / Perusahaan: '+data.get('Nama'),'Email: '+data.get('Email'),'Nomor WhatsApp: '+data.get('WhatsApp'),'','Kebutuhan: '+data.get('Kebutuhan'),'','Mohon informasi dan tindak lanjutnya. Terima kasih.'].join('\n');const url='https://wa.me/6281953341874?text='+encodeURIComponent(text);window.open(url,'_blank','noopener,noreferrer');show('Lanjut ke WhatsApp','<p>Pesan sudah disiapkan. Tekan <b>Kirim</b> di WhatsApp agar permintaan diterima. Jika WhatsApp belum terbuka, gunakan tautan berikut.</p><a class="btn" target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">Buka WhatsApp</a><p class="notice">Permintaan belum dicatat pada database PEOPLE.</p>')}}
if($('search')){if(location.hash==='#certification')category='Certification';$('search').addEventListener('input',()=>{category='Semua';page=1;syncCertificationAnchor();render()});render();}
$('cartButton').onclick=showCart;
try{document.body.classList.toggle('dark',localStorage.getItem('peopleTheme')==='dark')}catch{}
$('theme').setAttribute('aria-pressed',String(document.body.classList.contains('dark')));
$('theme').onclick=()=>{const dark=document.body.classList.toggle('dark');$('theme').setAttribute('aria-pressed',String(dark));try{localStorage.setItem('peopleTheme',dark?'dark':'light')}catch{}};
const corporateToggle=$('corporateToggle'),corporateSubmenu=$('corporateSubmenu'),corporateNav=$('corporateNav');
function setCorporateOpen(open){if(!corporateToggle||!corporateSubmenu)return;corporateToggle.setAttribute('aria-expanded',String(open));corporateSubmenu.hidden=!open}
function closeNav(){ $('links').classList.remove('open');$('menu').setAttribute('aria-expanded','false');setCorporateOpen(false) }
$('menu').onclick=()=>{const open=$('links').classList.toggle('open');$('menu').setAttribute('aria-expanded',String(open));if(!open)setCorporateOpen(false)};
if(corporateToggle&&corporateNav){
  let hoverTimer;
  const canHover=()=>window.matchMedia('(any-hover: hover) and (any-pointer: fine)').matches;
  // Mouse opens the disclosure immediately. Touch and keyboard retain the normal toggle.
  corporateNav.addEventListener('pointerenter',e=>{
    if(e.pointerType!=='mouse'||!canHover())return;
    clearTimeout(hoverTimer);
    setCorporateOpen(true);
  });
  corporateNav.addEventListener('pointerleave',e=>{
    if(e.pointerType!=='mouse'||!canHover())return;
    clearTimeout(hoverTimer);
    hoverTimer=setTimeout(()=>{
      // Do not hide a submenu link while a keyboard user is focused on it.
      if(!corporateSubmenu.contains(document.activeElement))setCorporateOpen(false);
    },120);
  });
  corporateToggle.onclick=e=>{
    clearTimeout(hoverTimer);
    if(e.pointerType==='mouse'&&canHover())setCorporateOpen(true);
    else setCorporateOpen(corporateToggle.getAttribute('aria-expanded')!=='true');
  };
}
$('links').onclick=e=>{if(e.target.closest('a[href]'))closeNav()};
document.addEventListener('click',e=>{if(corporateNav&&!corporateNav.contains(e.target))setCorporateOpen(false)});
document.addEventListener('focusin',e=>{if(corporateNav&&!corporateNav.contains(e.target))setCorporateOpen(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(corporateToggle?.getAttribute('aria-expanded')==='true'){setCorporateOpen(false);corporateToggle.focus()}else if($('links').classList.contains('open')){closeNav();$('menu').focus()}}});
$('copyrightYear').textContent=new Date().getFullYear();save();


/* Back to top: only appears after scrolling, supports reduced motion. */
const topButton=$('backToTop');
function updateTopButton(){topButton.hidden=window.scrollY<320}
window.addEventListener('scroll',updateTopButton,{passive:true});
topButton.addEventListener('click',()=>window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));
updateTopButton();


// Animated statistics; the final values are also present in HTML for accessibility.
(function animateStats(){
  const stats = document.querySelectorAll('[data-count]');
  if (!stats.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const node = entry.target, target = Number(node.dataset.count);
      observer.unobserve(node);
      const start = performance.now(), duration = 1100;
      function tick(now){
        const fraction = Math.min(1, (now-start)/duration);
        node.textContent = String(Math.round(target*(1-Math.pow(1-fraction,3))));
        if(fraction<1) requestAnimationFrame(tick);
      }
      node.textContent = '0';
      requestAnimationFrame(tick);
    });
  }, {threshold:0.3});
  stats.forEach(node=>observer.observe(node));
})();

// All 16 schemes are displayed independently of the catalog filter.
function renderCertification(){
  const grid=$('certificationGrid');
  if(!grid)return;
  grid.innerHTML=products.filter(p=>p.cat==='Certification').map(p=>`<article class="scheme-card">
    <div class="scheme-image"><img src="${photo(p)}" alt="${esc(p.name)}" loading="lazy" onerror="this.onerror=null;this.src=photoFallback"><span>${esc(p.domain)}</span></div>
    <div class="scheme-body">
      <div class="scheme-unit">${p.unitCount} unit kompetensi</div>
      <h3>${esc(p.name)}</h3>
      <p>${esc(p.scope)}</p>
      <div class="scheme-actions">
        <button class="btn outline" onclick="detail(${p.id})">Lihat Unit Kompetensi</button>
        <button class="btn" onclick="consult(${p.id})">Minta Informasi</button>
      </div>
    </div>
  </article>`).join('');
}
function consultCertification(){
  consult();
  const form=$('consultForm');
  if(form && form.elements && form.elements.Kebutuhan) form.elements.Kebutuhan.value='Konsultasi 16 skema sertifikasi Lembaga Sertifikasi Profesi Mekatronik Konstruksi Nusantara';
}
renderCertification();



/* Local office clock: always use WIB independently of the visitor's timezone. */
(function(){
  const clock=document.getElementById('officeClock');
  if(!clock)return;
  const dateFormat=new Intl.DateTimeFormat('id-ID',{timeZone:'Asia/Jakarta',weekday:'long',day:'numeric',month:'long',year:'numeric'});
  const timeFormat=new Intl.DateTimeFormat('id-ID',{timeZone:'Asia/Jakarta',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
  function update(){
    const now=new Date();
    clock.dateTime=now.toISOString();
    clock.textContent=dateFormat.format(now)+' pukul '+timeFormat.format(now)+' WIB';
  }
  update();
  setInterval(update,1000);
})();
