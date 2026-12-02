(()=>{
const P=PM,{rp,rpj,esc,M,ST,TS}=P;
const $=s=>document.querySelector(s);
const ic=n=>`<svg class="ic"><use href="#i-${n}"/></svg>`;
const clone=x=>JSON.parse(JSON.stringify(x));
const view=$('#view'),dw=$('#dw'),dwp=$('#dwp'),dlg=$('#dlg');

/* ---------- state ---------- */
let st=P.load();
let O=st.admO||clone(P.orders);
let TI=st.admT||clone(P.tradeins);
let STK=st.admS||M.map(m=>({name:m.name,cat:m.cat,code:m.code,year:m.year,otr:m.otr,desc:m.desc,cols:clone(m.cols),img:P.img(m)}));
let CU=st.admC||[];
let KON=st.admK||{};
let READ=st.admR||[];
(st.orders||[]).slice().reverse().forEach(o=>{if(!O.some(x=>x.id===o.id))O.unshift(o)});
(st.tradeins||[]).slice().reverse().forEach(o=>{if(!TI.some(x=>x.id===o.id))TI.unshift(o)});
const persist=()=>{const s=P.load();Object.assign(s,{admO:O,admT:TI,admS:STK,admC:CU,admK:KON,admR:READ});P.save(s)};
persist();

const qty=s=>s.cols.reduce((a,c)=>a+(+c.q||0),0);
const sc=s=>({Baru:'s-baru',Verifikasi:'s-verifikasi',Disetujui:'s-disetujui','Siap Serah':'s-siap',Selesai:'s-selesai'}[s]);
const tc=s=>({'Menunggu Taksiran':'t-menunggu','Cek Fisik':'t-cek',Penawaran:'t-penawaran',Diterima:'t-diterima',Ditolak:'t-ditolak'}[s]);
const pill=(s,c)=>`<span class="pill ${c}">${esc(s)}</span>`;
const wa62=h=>String(h).replace(/\D/g,'').replace(/^0/,'62');
const waTo=(h,m)=>'https://wa.me/'+wa62(h)+'?text='+encodeURIComponent(m);
const short=l=>(l||'').split(' (')[0];
const imgOf=name=>{const s=STK.find(x=>x.name===name);return s&&s.img};

/* ---------- toast ---------- */
let tt;const toast=m=>{const t=$('#toast');t.querySelector('span').textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600)};

/* ---------- tabs & router ---------- */
const VIEWS=[['board','Board','board'],['pemesanan','Pemesanan','list'],['trade-in','Trade-In','swap'],['stok','Stok Unit','box'],['konten','Konten Motor','image'],['pelanggan','Pelanggan','users'],['laporan','Laporan','chart']];
const cur=()=>{const h=location.hash.slice(1);return VIEWS.some(v=>v[0]===h)?h:'board'};
const drawTabs=()=>{const nB=O.filter(o=>o.status==='Baru').length,nT=TI.filter(t=>t.status==='Menunggu Taksiran').length;
 $('#tabs').innerHTML=VIEWS.map(([k,l,i])=>`<a href="#${k}" class="${cur()===k?'on':''}">${ic(i)}${l}${k==='pemesanan'&&nB?`<span class="ct">${nB}</span>`:''}${k==='trade-in'&&nT?`<span class="ct">${nT}</span>`:''}</a>`).join('');drawNotif()};
const R={};
const render=()=>{closeDw();if(dlg.open)dlg.close();drawTabs();R[cur()]();scrollTo(0,0)};
addEventListener('hashchange',render);
const refresh=()=>{persist();drawTabs();R[cur()]()};

/* ---------- drawer ---------- */
const openDw=html=>{dwp.innerHTML=html;dw.classList.add('open')};
const closeDw=()=>dw.classList.remove('open');
dw.addEventListener('click',e=>{if(e.target.closest('[data-cl]'))closeDw()});
addEventListener('keydown',e=>{if(e.key==='Escape')closeDw()});
const dwHead=(sub,title,extra='')=>`<header><div><span class="mono" style="color:var(--mut)">${esc(sub)}</span><h2>${esc(title)}</h2>${extra}</div><button class="x" data-cl aria-label="Tutup">${ic('x')}</button></header>`;
const kv=rows=>`<dl class="kv">${rows.filter(Boolean).map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;

/* ---------- modal ---------- */
const modal=(title,sub,body,foot,w)=>{dlg.style.width=w||'';dlg.innerHTML=`<div class="mh"><div><h2>${title}</h2>${sub?`<div class="msub">${sub}</div>`:''}</div><button class="x" data-mx aria-label="Tutup">${ic('x')}</button></div><div class="mb">${body}</div><div class="mf">${foot}</div>`;if(!dlg.open)dlg.showModal();return dlg};
dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('[data-mx]'))dlg.close()});
const val=id=>{const el=dlg.querySelector('#'+id);return el?el.value.trim():''};
const segVal=id=>{const b=dlg.querySelector('#'+id+' .on');return b?b.dataset.v:''};
dlg.addEventListener('click',e=>{const b=e.target.closest('.seg button');if(!b)return;[...b.parentElement.children].forEach(x=>x.classList.toggle('on',x===b));b.parentElement.dispatchEvent(new Event('segchange',{bubbles:true}))});
const seg=(id,opts,on)=>`<div class="seg" id="${id}">${opts.map(o=>`<button type="button" data-v="${esc(o)}" class="${o===on?'on':''}">${esc(o)}</button>`).join('')}</div>`;
const fld=(l,inner,cls='')=>`<div class="fld ${cls}"><label>${l}</label>${inner}</div>`;
const req=ids=>{let ok=true;ids.forEach(id=>{const el=dlg.querySelector('#'+id);const bad=!el.value.trim();el.style.borderColor=bad?'var(--red)':'';if(bad&&ok){el.focus();ok=false}});return ok};

/* ---------- notifications & account ---------- */
const notifs=()=>{const L=[];
 O.filter(o=>o.status==='Baru').forEach(o=>L.push({id:'o'+o.id,i:'list',c:'#fee2e2;color:#b91c1c',t:`Pesanan baru ${o.id}`,s:`${o.nama} · ${o.motor}`,go:()=>{location.hash='pemesanan';setTimeout(()=>openOrder(o.id),0)}}));
 TI.filter(t=>t.status==='Menunggu Taksiran').slice(0,4).forEach(t=>L.push({id:'t'+t.id,i:'swap',c:'#fef3c7;color:#92400e',t:`Trade-in menunggu taksiran`,s:`${t.motor} ${t.tahun} · ${t.nama}`,go:()=>{location.hash='trade-in';setTimeout(()=>openTrade(t.id),0)}}));
 STK.filter(s=>qty(s)<=1).slice(0,3).forEach(s=>L.push({id:'s'+s.name+qty(s),i:'box',c:'#f5f5f4;color:#57534e',t:`Stok menipis: ${s.name}`,s:`Sisa ${qty(s)} unit`,go:()=>{location.hash='stok';setTimeout(()=>openStock(s.name),0)}}));
 return L};
const drawNotif=()=>{const L=notifs(),un=L.filter(n=>!READ.includes(n.id)).length;$('#bDot').textContent=un;$('#bDot').style.display=un?'':'none';
 $('#ddN').innerHTML=`<h4>Notifikasi <button class="btn ghost sm" id="nAll">Tandai semua dibaca</button></h4><div style="max-height:380px;overflow-y:auto">${L.map((n,k)=>`<button class="it ${READ.includes(n.id)?'':'unread'}" data-n="${k}"><i style="background:${n.c}">${ic(n.i)}</i><div><b>${esc(n.t)}</b><span>${esc(n.s)}</span></div></button>`).join('')||'<div class="empty">Tidak ada notifikasi</div>'}</div>`;
 $('#ddN').onclick=e=>{e.stopPropagation();if(e.target.closest('#nAll')){L.forEach(n=>READ.includes(n.id)||READ.push(n.id));persist();drawNotif();return}const b=e.target.closest('[data-n]');if(b){const n=L[+b.dataset.n];READ.includes(n.id)||READ.push(n.id);persist();$('#ddN').classList.remove('open');n.go();drawNotif()}}};
$('#bBell').addEventListener('click',e=>{e.stopPropagation();$('#ddA').classList.remove('open');$('#ddN').classList.toggle('open')});
$('#bMe').addEventListener('click',e=>{e.stopPropagation();$('#ddN').classList.remove('open');$('#ddA').classList.toggle('open')});
document.addEventListener('click',e=>{if(!e.target.closest('.dd'))document.querySelectorAll('.dd').forEach(d=>d.classList.remove('open'))});
$('#ddA').addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g){location.hash=g.dataset.go;$('#ddA').classList.remove('open')}});
$('#bReset').addEventListener('click',()=>{const s=P.load();['admO','admT','admS','admC','admK','admR','orders','tradeins'].forEach(k=>delete s[k]);P.save(s);location.reload()});

/* ===================== BOARD ===================== */
R.board=()=>{
 const n=s=>O.filter(o=>o.status===s).length,nT=TI.filter(t=>t.status==='Menunggu Taksiran').length;
 const d=new Date().toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
 const wallN=['NEW PCX 160 ABS','NEW VARIO EVO 160 ABS','NEW ADV 160 CBS','NEW BEAT CBS','NEW VARIO 125 CBS ISS','NEW SCOOPY FASHION'];
 const low=STK.filter(s=>qty(s)<=2).sort((a,b)=>qty(a)-qty(b));
 view.innerHTML=`<div class="ph"><div><h1>Lantai Showroom</h1><p>${d} · ${O.filter(o=>o.status!=='Selesai').length} pesanan berjalan <span class="proto">DATA CONTOH</span></p></div><div class="acts"><button class="btn line" data-a="manual">${ic('plus')}Pesanan Manual</button><button class="btn red" data-a="unit">${ic('plus')}Tambah Unit</button></div></div>
 <div class="pulse">
  <button data-h="pemesanan"><span class="n">${n('Baru')}</span>${ic('list')}<span class="l">Pesanan baru belum dihubungi</span></button>
  <button data-h="pemesanan"><span class="n">${n('Verifikasi')}</span>${ic('clock')}<span class="l">Menunggu verifikasi leasing</span></button>
  <button data-h="pemesanan"><span class="n">${n('Siap Serah')}</span>${ic('key')}<span class="l">Siap serah terima unit</span></button>
  <button class="hot" data-h="trade-in"><span class="n">${nT}</span>${ic('swap')}<span class="l">Trade-in menunggu taksiran</span></button>
 </div>
 <div class="bgrid">
  <section class="card" style="padding:14px"><div style="display:flex;justify-content:space-between;align-items:center;margin:2px 4px 12px;gap:10px;flex-wrap:wrap"><h2 style="margin:0;font-size:15px">Alur pesanan</h2><span class="hn">Seret kartu antar kolom untuk mengubah status</span></div>
   <div class="kan">${ST.map(s=>{const L=O.filter(o=>o.status===s);return `<div class="col" data-s="${s}"><h3>${s}<span>${L.length}</span></h3>${L.map(tk).join('')}</div>`}).join('')}</div></section>
  <aside class="card wall"><h2>Dinding Stok <a class="btn ghost sm" href="#stok">Semua ${ic('r')}</a></h2>
   <div class="wtiles">${wallN.map(nm=>{const s=STK.find(x=>x.name===nm);if(!s)return'';const q=qty(s);return `<button class="wt${q<=2?' low':''}" data-st="${esc(nm)}"><div class="wi"><img src="${s.img}" alt=""></div><span class="q">${q}</span><small>${esc(nm.replace('NEW ',''))}</small></button>`}).join('')}</div>
   <div class="lowl"><div style="padding-top:0"><span class="sec" style="margin:0">Stok ≤ 2 unit</span><span class="hn">${low.length} model</span></div>${low.slice(0,6).map(s=>`<div><span>${esc(s.name.replace('NEW ',''))}</span><b>${qty(s)}</b></div>`).join('')}</div>
  </aside>
 </div>`;
 view.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>location.hash=b.dataset.h);
 view.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>openStock(b.dataset.st));
 view.querySelector('[data-a=manual]').onclick=popManual;view.querySelector('[data-a=unit]').onclick=popUnit;
 let drag=null;
 view.querySelectorAll('.tk').forEach(t=>{t.addEventListener('dragstart',e=>{drag=t.dataset.o;t.classList.add('drag');e.dataTransfer.effectAllowed='move'});t.addEventListener('dragend',()=>t.classList.remove('drag'));t.onclick=()=>openOrder(t.dataset.o)});
 view.querySelectorAll('.col').forEach(c=>{c.addEventListener('dragover',e=>{e.preventDefault();c.classList.add('over')});c.addEventListener('dragleave',()=>c.classList.remove('over'));
  c.addEventListener('drop',e=>{e.preventDefault();c.classList.remove('over');const o=O.find(x=>x.id===drag);if(o&&o.status!==c.dataset.s){o.status=c.dataset.s;delete o.fresh;refresh();toast(`${o.id} → ${o.status}`)}})});
};
const tk=o=>`<div class="tk${o.status==='Baru'?' new':''}" draggable="true" data-o="${o.id}" role="button" tabindex="0"><div class="top"><span class="mono">${o.id.slice(4)}</span><span style="font-size:11px">${esc(o.tgl.slice(0,6))}</span></div><b>${esc(o.nama)}</b><div class="m">${esc(o.motor.replace('NEW ',''))} · ${esc(o.warna)}</div><div class="ft"><span class="pay ${o.bayar==='Kredit'?'k':''}">${o.bayar==='Kredit'?short(o.leasing).split(' ')[0]:'TUNAI'}</span><b style="margin:0;font-size:12px">${o.bayar==='Kredit'?rp(o.ang)+'/bln':rpj(o.otr)}</b></div></div>`;

/* ===================== PEMESANAN ===================== */
let fO={s:'Semua',q:'',src:'Semua'};
R.pemesanan=()=>{
 view.innerHTML=`<div class="ph"><div><h1>Pemesanan</h1><p>Pesanan dari website, WhatsApp dan walk-in showroom.</p></div><div class="acts"><button class="btn line" data-a="exp">${ic('download')}Export</button><button class="btn red" data-a="manual">${ic('plus')}Pesanan Manual</button></div></div>
 <section class="card"><div class="bar"><label class="srch">${ic('search')}<input id="oq" placeholder="Cari nama, no. pesanan, unit" value="${esc(fO.q)}"></label><div class="chips" id="oc"></div><select id="osrc" class="btn line" style="margin-left:auto">${['Semua','Website','WhatsApp','Walk-in','Telepon'].map(s=>`<option ${s===fO.src?'selected':''}>${s}</option>`).join('')}</select></div>
 <div class="tw"><table><thead><tr><th>No. Pesanan</th><th>Pelanggan</th><th>Unit</th><th>Pembayaran</th><th>Nilai</th><th>Status</th><th>Tanggal</th><th>Sumber</th></tr></thead><tbody id="ob"></tbody></table></div></section>`;
 const rows=()=>{const q=fO.q.toLowerCase();const L=O.filter(o=>(fO.s==='Semua'||o.status===fO.s)&&(fO.src==='Semua'||o.sumber===fO.src)&&(!q||[o.id,o.nama,o.motor].join(' ').toLowerCase().includes(q)));
  $('#oc').innerHTML=['Semua',...ST].map(s=>`<button class="${s===fO.s?'on':''}" data-s="${s}">${s}<span>${s==='Semua'?O.length:O.filter(o=>o.status===s).length}</span></button>`).join('');
  $('#ob').innerHTML=L.map(o=>`<tr data-o="${o.id}" class="${o.fresh?'fresh':''}"><td class="mono">${o.id}</td><td><b>${esc(o.nama)}</b><span class="sub">${esc(o.hp)}</span></td><td>${esc(o.motor)}<span class="sub">${esc(o.warna)}</span></td><td>${o.bayar==='Kredit'?`Kredit · ${esc(short(o.leasing))}<span class="sub">DP ${rp(o.dp)} · ${o.tenor} bln</span>`:'Tunai'}</td><td><b>${o.bayar==='Kredit'?rp(o.ang)+'/bln':rp(o.otr)}</b></td><td>${pill(o.status,sc(o.status))}</td><td>${esc(o.tgl)}</td><td>${esc(o.sumber)}</td></tr>`).join('')||`<tr><td colspan="8" class="empty">Tidak ada pesanan yang cocok.</td></tr>`};
 rows();
 $('#oq').oninput=e=>{fO.q=e.target.value;rows()};$('#osrc').onchange=e=>{fO.src=e.target.value;rows()};
 $('#oc').onclick=e=>{const b=e.target.closest('[data-s]');if(b){fO.s=b.dataset.s;rows()}};
 $('#ob').onclick=e=>{const r=e.target.closest('[data-o]');if(r)openOrder(r.dataset.o)};
 view.querySelector('[data-a=manual]').onclick=popManual;view.querySelector('[data-a=exp]').onclick=()=>popExport('Pemesanan');
};
const openOrder=id=>{const o=O.find(x=>x.id===id);if(!o)return;const k=ST.indexOf(o.status);
 openDw(dwHead(o.id,o.nama,`<div style="margin-top:8px">${pill(o.status,sc(o.status))} <span class="hn">· ${esc(o.sumber)} · ${esc(o.tgl)}</span></div>`)+`<div class="bd">
  <div style="display:flex;gap:14px;align-items:center;padding:12px;border-radius:14px;background:var(--soft);border:1px solid var(--line)"><div style="width:84px;height:64px;border-radius:10px;background:#fff;display:grid;place-items:center;overflow:hidden">${imgOf(o.motor)?`<img src="${imgOf(o.motor)}" style="width:100%;mix-blend-mode:multiply" alt="">`:ic('bike')}</div><div><b>${esc(o.motor)}</b><div class="hn">${esc(o.warna)} · OTR ${rp(o.otr)}</div></div></div>
  <div class="sec">Pembayaran</div>${kv(o.bayar==='Kredit'?[['Metode','Kredit'],['Leasing',esc(o.leasing)],['Uang muka',rp(o.dp)],['Tenor',o.tenor+' bulan'],['Estimasi angsuran',rp(o.ang)+'/bln']]:[['Metode','Tunai'],['Total',rp(o.otr)]])}
  <div class="sec">Pelanggan</div>${kv([['WhatsApp',esc(o.hp)],['Kecamatan',esc(o.kec)],o.alamat&&['Alamat',esc(o.alamat)],o.kirim&&['Pengambilan',esc(o.kirim)],o.catatan&&['Catatan',esc(o.catatan)]])}
  <div class="sec">Progres</div><div class="tl">${ST.map((s,i)=>`<div class="${i<k?'dn':i===k?'cur':''}"><i></i>${s}</div>`).join('')}</div>
 </div><footer><button class="btn red" data-x="st">${ic('edit')}Ubah Status</button><button class="btn line" data-x="spk">${ic('print')}Cetak SPK</button><a class="btn wa" target="_blank" rel="noopener" href="${waTo(o.hp,`Halo ${o.nama}, kami dari Pacific Motor 3 terkait pesanan ${o.id} (${o.motor}).`)}">${ic('msg')}WhatsApp</a></footer>`);
 dwp.querySelector('[data-x=st]').onclick=()=>popStatus(o);dwp.querySelector('[data-x=spk]').onclick=()=>popSpk(o);
 if(o.fresh){delete o.fresh;persist()}};
const popStatus=o=>{modal('Ubah status pesanan',`${o.id} · ${esc(o.nama)}`,fld('Status baru',seg('nst',ST,o.status))+fld('Catatan internal (opsional)','<textarea id="nnote" placeholder="Contoh: survei leasing dijadwalkan besok 10:00"></textarea>')+`<label class="sw" style="font-weight:600"><input type="checkbox" id="nwa" checked>Kabari pelanggan via WhatsApp setelah disimpan</label>`,`<button class="btn ghost" data-mx>Batal</button><button class="btn red" id="ok">Simpan Status</button>`);
 dlg.querySelector('#ok').onclick=()=>{o.status=segVal('nst');const w=dlg.querySelector('#nwa').checked;dlg.close();refresh();openOrder(o.id);toast(`Status ${o.id} → ${o.status}`);if(w)window.open(waTo(o.hp,`Halo ${o.nama}, status pesanan ${o.id} (${o.motor}) sekarang: ${o.status}. Terima kasih — Pacific Motor 3`),'_blank','noopener')}};
const popSpk=o=>{modal('Cetak SPK','Surat Pesanan Kendaraan — pratinjau',`<div class="spk"><div class="hd"><div><b>PACIFIC MOTOR 3</b><div class="hn">Dealer Resmi Honda · Jl. Raya Cikarang – Cibarusah No. 80</div></div><div style="text-align:right"><span class="mono">${o.id}</span><div class="hn">${esc(o.tgl)}</div></div></div><h3>SURAT PESANAN KENDARAAN</h3>
 <table style="margin-top:12px"><tr><td style="width:40%">Nama pemesan</td><td><b>${esc(o.nama)}</b></td></tr><tr><td>No. WhatsApp</td><td>${esc(o.hp)}</td></tr><tr><td>Alamat</td><td>${esc(o.alamat||o.kec)}</td></tr><tr><td>Tipe kendaraan</td><td><b>${esc(o.motor)}</b></td></tr><tr><td>Warna</td><td>${esc(o.warna)}</td></tr><tr><td>Harga OTR</td><td>${rp(o.otr)}</td></tr><tr><td>Cara bayar</td><td>${o.bayar==='Kredit'?`Kredit — ${esc(short(o.leasing))}, DP ${rp(o.dp)}, ${o.tenor} bln`:'Tunai'}</td></tr></table>
 <div class="sig"><div>Pemesan</div><div>Sales Counter</div></div></div>`,`<button class="btn ghost" data-mx>Tutup</button><div class="acts"><button class="btn line" id="pdf">${ic('download')}Unduh PDF</button><button class="btn red" id="prt">${ic('print')}Cetak</button></div>`);
 dlg.querySelector('#pdf').onclick=()=>{dlg.close();toast('SPK disiapkan sebagai PDF (prototipe)')};dlg.querySelector('#prt').onclick=()=>{dlg.close();toast('SPK dikirim ke printer (prototipe)')}};
const popManual=()=>{const avail=STK.filter(s=>qty(s)>0);
 modal('Pesanan manual','Catat pesanan dari walk-in, telepon atau WhatsApp.',`<div class="g2">${fld('Nama pelanggan *','<input id="mn">')}${fld('No. WhatsApp *','<input id="mh" inputmode="tel" placeholder="08xx">')}${fld('Kecamatan','<input id="mk" placeholder="Cikarang Selatan">')}${fld('Sumber',seg('msrc',['Walk-in','WhatsApp','Telepon'],'Walk-in'))}
 ${fld('Unit *',`<select id="mm">${avail.map(s=>`<option>${esc(s.name)}</option>`).join('')}</select>`,'full')}${fld('Warna','<select id="mw"></select>')}${fld('Pembayaran',seg('mp',['Kredit','Tunai'],'Kredit'))}
 <div class="g3 full" id="mkr">${fld('Leasing',`<select id="ml">${P.LEASING.map(l=>`<option>${l}</option>`).join('')}</select>`)}${fld('DP',`<select id="md">${P.DPP.map((p,i)=>`<option value="${p}">${Math.round(p*100)}%</option>`).join('')}</select>`)}${fld('Tenor',`<select id="mt">${P.TEN.map(t=>`<option ${t===35?'selected':''}>${t}</option>`).join('')}</select>`)}</div>
 <div class="full hn" id="mest"></div></div>`,`<button class="btn ghost" data-mx>Batal</button><button class="btn red" id="ok">Simpan Pesanan</button>`);
 const upd=()=>{const s=STK.find(x=>x.name===val('mm'));const w=dlg.querySelector('#mw'),cv=w.value;w.innerHTML=s.cols.filter(c=>c.q>0).map(c=>`<option>${esc(c.n)}</option>`).join('');if([...w.options].some(o=>o.value===cv))w.value=cv;
  const kr=segVal('mp')==='Kredit';dlg.querySelector('#mkr').classList.toggle('hidden',!kr);const dp=P.dpVal(s.otr,+val('md'));dlg.querySelector('#mest').innerHTML=kr?`Estimasi: DP <b>${rp(dp)}</b> · angsuran <b>${rp(P.ang(s.otr,dp,+val('mt')))}/bln</b> · OTR ${rp(s.otr)}`:`Total tunai <b>${rp(s.otr)}</b>`};
 ['mm','md','mt'].forEach(i=>dlg.querySelector('#'+i).onchange=upd);dlg.querySelector('#mp').addEventListener('segchange',upd);upd();
 dlg.querySelector('#ok').onclick=()=>{if(!req(['mn','mh']))return;const s=STK.find(x=>x.name===val('mm')),kr=segVal('mp')==='Kredit',dp=kr?P.dpVal(s.otr,+val('md')):0,t=kr?+val('mt'):0;
  const o={id:'PM3-'+P.stamp()+'-'+String(Math.floor(Math.random()*900)+100).padStart(4,'0'),nama:val('mn'),hp:val('mh'),kec:val('mk')||'—',motor:s.name,warna:val('mw'),bayar:kr?'Kredit':'Tunai',leasing:kr?val('ml'):'',dp,tenor:t,status:'Baru',tgl:P.today(),sumber:segVal('msrc'),otr:s.otr,ang:kr?P.ang(s.otr,dp,t):0,fresh:1};
  O.unshift(o);dlg.close();refresh();toast(`Pesanan ${o.id} dibuat`)}};

/* ===================== TRADE-IN ===================== */
let fT={s:'Semua',q:''};
R['trade-in']=()=>{
 view.innerHTML=`<div class="ph"><div><h1>Trade-In <span class="proto" style="background:#fee2e2;color:#b91c1c">KHUSUS HONDA</span></h1><p>Taksir motor Honda bekas pelanggan untuk dijadikan DP unit baru.</p></div><div class="acts"><button class="btn line" data-a="exp">${ic('download')}Export</button><button class="btn red" data-a="add">${ic('plus')}Tambah Trade-In</button></div></div>
 <div class="pulse">${TS.slice(0,4).map((s,i)=>`<button data-s="${s}" class="${i===0?'hot':''}"><span class="n">${TI.filter(t=>t.status===s).length}</span>${ic(['clock','search','msg','check'][i])}<span class="l">${s}</span></button>`).join('')}</div>
 <section class="card"><div class="bar"><label class="srch">${ic('search')}<input id="tq" placeholder="Cari nama, plat, motor" value="${esc(fT.q)}"></label><div class="chips" id="tcs"></div></div>
 <div class="tw"><table><thead><tr><th>No.</th><th>Pemilik</th><th>Motor Honda lama</th><th>KM · Kondisi</th><th>Taksiran</th><th>Unit incaran</th><th>Status</th><th>Masuk</th></tr></thead><tbody id="tb"></tbody></table></div></section>`;
 const rows=()=>{const q=fT.q.toLowerCase();const L=TI.filter(t=>(fT.s==='Semua'||t.status===fT.s)&&(!q||[t.nama,t.plat,t.motor,t.id].join(' ').toLowerCase().includes(q)));
  $('#tcs').innerHTML=['Semua',...TS].map(s=>`<button class="${s===fT.s?'on':''}" data-s="${s}">${s}<span>${s==='Semua'?TI.length:TI.filter(t=>t.status===s).length}</span></button>`).join('');
  $('#tb').innerHTML=L.map(t=>`<tr data-t="${t.id}" class="${t.fresh?'fresh':''}"><td class="mono">${t.id}</td><td><b>${esc(t.nama)}</b><span class="sub">${esc(t.hp)}</span></td><td>${esc(t.motor)} ${t.tahun}<span class="sub mono">${esc(t.plat)}</span></td><td>${(+t.km).toLocaleString('id-ID')} km<span class="sub">${esc(t.kondisi)}</span></td><td><b>${t.taksiran?rp(t.taksiran):'<span style="color:var(--red)">Belum ditaksir</span>'}</b></td><td>${esc(t.incar.replace('NEW ',''))}</td><td>${pill(t.status,tc(t.status))}</td><td>${esc(t.tgl)}</td></tr>`).join('')||`<tr><td colspan="8" class="empty">Tidak ada data.</td></tr>`};
 rows();$('#tq').oninput=e=>{fT.q=e.target.value;rows()};
 $('#tcs').onclick=e=>{const b=e.target.closest('[data-s]');if(b){fT.s=b.dataset.s;rows()}};
 view.querySelectorAll('.pulse [data-s]').forEach(b=>b.onclick=()=>{fT.s=b.dataset.s;rows()});
 $('#tb').onclick=e=>{const r=e.target.closest('[data-t]');if(r)openTrade(r.dataset.t)};
 view.querySelector('[data-a=add]').onclick=popTrade;view.querySelector('[data-a=exp]').onclick=()=>popExport('Trade-In');
};
const openTrade=id=>{const t=TI.find(x=>x.id===id);if(!t)return;const s=STK.find(x=>x.name===t.incar),otr=s?s.otr:0;
 openDw(dwHead(t.id,`${t.motor} ${t.tahun}`,`<div style="margin-top:8px">${pill(t.status,tc(t.status))} <span class="hn">· ${esc(t.nama)}</span></div>`)+`<div class="bd">
  ${kv([['Pemilik',esc(t.nama)],['WhatsApp',esc(t.hp)],['Merek','Honda'],['No. polisi',`<span class="mono">${esc(t.plat)}</span>`],['Kilometer',(+t.km).toLocaleString('id-ID')+' km'],['Kondisi',esc(t.kondisi)],t.jadwal&&['Jadwal cek fisik',esc(t.jadwal)],t.foto!=null&&['Foto diunggah',t.foto+' foto']])}
  <div class="sec">Taksiran</div>
  <div class="fld"><label for="tx">Nilai taksiran (Rp)</label><input id="tx" inputmode="numeric" value="${t.taksiran?t.taksiran.toLocaleString('id-ID'):''}" placeholder="Contoh: 12.500.000"></div>
  <div class="sec">Status</div>${seg('tst',TS,t.status)}
  <div class="sec">Unit incaran</div>
  <div style="padding:12px;border-radius:14px;background:var(--soft);border:1px solid var(--line)"><b>${esc(t.incar)}</b><div class="hn" id="tcal"></div></div>
 </div><footer><button class="btn red" id="tsv">Simpan</button><a class="btn wa" id="twa" target="_blank" rel="noopener" href="#">${ic('msg')}Kirim penawaran</a><button class="btn line" id="tor" ${t.status==='Diterima'?'':'disabled'} title="Aktif bila status Diterima">${ic('plus')}Buat pesanan</button></footer>`);
 const num=()=>+dwp.querySelector('#tx').value.replace(/\D/g,'')||0;
 const cal=()=>{const n=num();dwp.querySelector('#tcal').innerHTML=n?`OTR ${rp(otr)} − taksiran ${rp(n)} = <b style="color:var(--ink)">sisa ${rp(Math.max(otr-n,0))}</b>`:`OTR ${rp(otr)} · isi taksiran untuk melihat sisa pembayaran`;
  dwp.querySelector('#twa').href=waTo(t.hp,`Halo ${t.nama}, taksiran motor ${t.motor} ${t.tahun} (${t.plat}) Anda di Pacific Motor 3: ${n?rp(n):'(menunggu cek fisik)'}. Nilai ini dapat menjadi DP untuk ${t.incar}. Taksiran final setelah cek fisik di showroom.`)};
 dwp.querySelector('#tx').oninput=e=>{const n=num();e.target.value=n?n.toLocaleString('id-ID'):'';cal()};cal();
 dwp.querySelector('#tst').onclick=e=>{const b=e.target.closest('button');if(!b)return;[...b.parentElement.children].forEach(x=>x.classList.toggle('on',x===b))};
 dwp.querySelector('#tsv').onclick=()=>{t.taksiran=num()||null;t.status=dwp.querySelector('#tst .on').dataset.v;if(t.taksiran&&t.status==='Menunggu Taksiran')t.status='Penawaran';delete t.fresh;refresh();openTrade(t.id);toast(`${t.id} disimpan · ${t.status}`)};
 dwp.querySelector('#tor').onclick=()=>{if(!s)return;const o={id:'PM3-'+P.stamp()+'-'+String(Math.floor(Math.random()*900)+100).padStart(4,'0'),nama:t.nama,hp:t.hp,kec:'—',motor:s.name,warna:s.cols[0].n,bayar:'Tunai',leasing:'',dp:0,tenor:0,status:'Baru',tgl:P.today(),sumber:'Trade-In',otr:s.otr,ang:0,catatan:`Trade-in ${t.id}: ${t.motor} ${t.tahun}, taksiran ${rp(t.taksiran||0)}`,fresh:1};O.unshift(o);refresh();closeDw();toast(`Pesanan ${o.id} dibuat dari trade-in`)};
 if(t.fresh){delete t.fresh;persist()}};
const popTrade=()=>{modal('Tambah trade-in','Catat motor Honda bekas dari pelanggan walk-in atau WhatsApp.',`<div class="note" style="display:flex;gap:10px;padding:10px 12px;border-radius:12px;background:#fef2f2;color:#991b1b;font-size:12px;font-weight:600">${ic('shield')}Program trade-in hanya menerima motor merek Honda.</div>
 <div class="g2">${fld('Merek','<input value="Honda" disabled>')}${fld('Model Honda *',`<select id="am"><option value="">Pilih model</option>${P.HONDA_TRADE.map(x=>`<option>${x}</option>`).join('')}</select>`)}
 ${fld('Tahun *',`<select id="ay">${Array.from({length:17},(_, i)=>2026-i).map(y=>`<option>${y}</option>`).join('')}</select>`)}${fld('No. polisi *','<input id="ap" placeholder="B 1234 ABC">')}
 ${fld('Kilometer','<input id="ak" inputmode="numeric" placeholder="18500">')}${fld('Kondisi',seg('ac',['Baik','Cukup','Perlu Perbaikan'],'Baik'))}
 ${fld('Nama pemilik *','<input id="an">')}${fld('No. WhatsApp *','<input id="ah" inputmode="tel">')}
 ${fld('Unit incaran',`<select id="ai">${STK.filter(s=>s.cat!=='Under Year').map(s=>`<option>${esc(s.name)}</option>`).join('')}</select>`,'full')}
 ${fld('Taksiran awal (opsional)','<input id="ax" inputmode="numeric" placeholder="Rp">','full')}</div>`,`<button class="btn ghost" data-mx>Batal</button><button class="btn red" id="ok">Simpan Trade-In</button>`);
 dlg.querySelector('#ok').onclick=()=>{if(!req(['am','ap','an','ah']))return;const x=+val('ax').replace(/\D/g,'')||null;
  const t={id:'TI-'+P.stamp()+'-'+String(Math.floor(Math.random()*900)+100),nama:val('an'),hp:val('ah'),motor:val('am'),tahun:+val('ay'),plat:val('ap').toUpperCase(),km:+val('ak').replace(/\D/g,'')||0,kondisi:segVal('ac'),taksiran:x,incar:val('ai'),status:x?'Penawaran':'Menunggu Taksiran',tgl:P.today(),fresh:1};
  TI.unshift(t);dlg.close();refresh();toast(`Trade-in ${t.id} ditambahkan`)}};

/* ===================== STOK ===================== */
let fS={c:'Semua',q:''};
const CATS=['AT & Cub 2026','AT High & Sport 2026','Electric Vehicle','Under Year'];
R.stok=()=>{const tot=STK.reduce((a,s)=>a+qty(s),0);
 view.innerHTML=`<div class="ph"><div><h1>Stok Unit</h1><p>${tot} unit di showroom · ${STK.length} tipe · ${STK.filter(s=>qty(s)<=2).length} tipe stok menipis</p></div><div class="acts"><button class="btn line" data-a="exp">${ic('download')}Export</button><button class="btn red" data-a="unit">${ic('plus')}Tambah Unit</button></div></div>
 <section class="card"><div class="bar"><label class="srch">${ic('search')}<input id="sq" placeholder="Cari tipe atau kode" value="${esc(fS.q)}"></label><div class="chips" id="scs"></div></div><div id="sg"></div></section>`;
 const rows=()=>{const q=fS.q.toLowerCase();
  $('#scs').innerHTML=['Semua',...CATS].map(c=>`<button class="${c===fS.c?'on':''}" data-c="${c}">${c}<span>${c==='Semua'?STK.length:STK.filter(s=>s.cat===c).length}</span></button>`).join('');
  $('#sg').innerHTML=CATS.filter(c=>fS.c==='Semua'||c===fS.c).map(c=>{const L=STK.filter(s=>s.cat===c&&(!q||(s.name+' '+s.code).toLowerCase().includes(q)));return L.length?`<div class="grp">${c} · ${L.reduce((a,s)=>a+qty(s),0)} unit</div><div class="sgrid">${L.map(s=>`<button class="sc${qty(s)<=2?' low':''}" data-n="${esc(s.name)}"><div class="si">${s.img?`<img src="${s.img}" alt="">`:ic('bike')}</div><div><b>${esc(s.name)}</b><div class="meta mono">${esc(s.code)} · ${s.year}</div></div><div class="qr"><div class="cdots">${s.cols.map(cl=>`<i title="${esc(cl.n)} (${cl.q})" style="background:${P.swatch(cl.n)}"></i>`).join('')}</div><span class="hn">${rpj(s.otr)}</span><span class="qq">${qty(s)}</span></div></button>`).join('')}</div>`:''}).join('')||'<div class="empty">Tidak ada tipe yang cocok.</div>'};
 rows();$('#sq').oninput=e=>{fS.q=e.target.value;rows()};$('#scs').onclick=e=>{const b=e.target.closest('[data-c]');if(b){fS.c=b.dataset.c;rows()}};
 $('#sg').onclick=e=>{const b=e.target.closest('[data-n]');if(b)openStock(b.dataset.n)};
 view.querySelector('[data-a=unit]').onclick=popUnit;view.querySelector('[data-a=exp]').onclick=()=>popExport('Stok Unit');
};
const openStock=name=>{const s=STK.find(x=>x.name===name);if(!s)return;const cols=clone(s.cols);
 const draw=()=>{openDw(dwHead(s.code,s.name,`<div class="hn" style="margin-top:4px">${esc(s.cat)} · Th. ${s.year}</div>`)+`<div class="bd">
  ${s.img?`<div style="background:var(--soft);border-radius:14px;display:grid;place-items:center;padding:10px"><img src="${s.img}" style="width:70%;mix-blend-mode:multiply" alt=""></div>`:''}
  <div class="sec">Harga</div><div class="fld"><label for="so">Harga OTR (Rp)</label><input id="so" inputmode="numeric" value="${s.otr.toLocaleString('id-ID')}"></div>
  <div class="sec">Warna & jumlah unit</div><div style="display:grid;gap:8px" id="scl">${cols.map((c,i)=>`<div class="colrow"><div style="display:flex;gap:8px;align-items:center"><i style="width:16px;height:16px;border-radius:50%;flex:none;border:1px solid rgba(0,0,0,.15);background:${P.swatch(c.n)}"></i><input value="${esc(c.n)}" data-cn="${i}" style="border:1px solid var(--line2);border-radius:9px;padding:7px 10px;font:inherit;width:100%"></div><div class="step"><button data-d="-1" data-i="${i}" aria-label="Kurangi">${ic('minus')}</button><input value="${c.q}" data-cq="${i}" inputmode="numeric"><button data-d="1" data-i="${i}" aria-label="Tambah">${ic('plus')}</button></div><button class="x" data-rm="${i}" aria-label="Hapus warna">${ic('trash')}</button></div>`).join('')}</div>
  <button class="btn ghost sm" id="sadd" style="margin-top:8px">${ic('plus')}Tambah warna</button>
  <div style="margin-top:16px;padding:12px;border-radius:12px;background:var(--soft);display:flex;justify-content:space-between"><span>Total unit</span><b id="stot">${cols.reduce((a,c)=>a+(+c.q||0),0)}</b></div>
 </div><footer><button class="btn red" id="ssv">Simpan Stok</button><a class="btn line" href="#konten" id="skn">${ic('image')}Edit konten</a></footer>`);
 const tot=()=>dwp.querySelector('#stot').textContent=cols.reduce((a,c)=>a+(+c.q||0),0);
 dwp.querySelector('#scl').onclick=e=>{const b=e.target.closest('[data-d]'),r=e.target.closest('[data-rm]');if(b){const i=+b.dataset.i;cols[i].q=Math.max(0,(+cols[i].q||0)+(+b.dataset.d));dwp.querySelector(`[data-cq="${i}"]`).value=cols[i].q;tot()}if(r){cols.splice(+r.dataset.rm,1);draw()}};
 dwp.querySelector('#scl').oninput=e=>{if(e.target.dataset.cq!=null){cols[+e.target.dataset.cq].q=+e.target.value.replace(/\D/g,'')||0;tot()}if(e.target.dataset.cn!=null)cols[+e.target.dataset.cn].n=e.target.value};
 dwp.querySelector('#sadd').onclick=()=>{cols.push({n:'Warna baru',q:0});draw()};
 dwp.querySelector('#skn').onclick=()=>{kSel=s.name};
 dwp.querySelector('#ssv').onclick=()=>{s.otr=+dwp.querySelector('#so').value.replace(/\D/g,'')||s.otr;s.cols=cols.filter(c=>c.n.trim());refresh();closeDw();toast(`Stok ${s.name} diperbarui · ${qty(s)} unit`)}};
 draw()};

/* ----- Tambah Unit (3 langkah) ----- */
const popUnit=()=>{let step=0;const U={name:'',cat:CATS[0],code:'',year:2026,otr:'',cols:[{n:'Black',q:1}],img:null,spec:{'Mesin':[['Tipe Mesin',''],['Volume Langkah',''],['Daya Maksimum',''],['Torsi Maksimum',''],['Tipe Transmisi','']],'Rangka & Kaki-kaki':[['Rem Depan',''],['Rem Belakang',''],['Ukuran Ban Depan',''],['Ukuran Ban Belakang','']],'Dimensi & Berat':[['P x L x T',''],['Berat Kosong',''],['Kapasitas Tangki','']]},feats:'',hdr:null,btm:null,desc:'',pub:true};
 const L=['Info unit','Spesifikasi','Banner'];
 const body=()=>{if(step===0)return `<div class="g2">${fld('Nama tipe *',`<input id="un" value="${esc(U.name)}" placeholder="NEW STYLO 160 ABS">`,'full')}${fld('Kategori',`<select id="uc">${CATS.map(c=>`<option ${c===U.cat?'selected':''}>${c}</option>`).join('')}</select>`)}${fld('Kode tipe',`<input id="ucd" value="${esc(U.code)}" placeholder="K2J02Q..." class="mono">`)}${fld('Tahun',`<input id="uy" value="${U.year}" inputmode="numeric">`)}${fld('Harga OTR (Rp) *',`<input id="uo" value="${U.otr?(+U.otr).toLocaleString('id-ID'):''}" inputmode="numeric" placeholder="32.000.000">`)}
   <div class="fld full"><label>Warna & stok awal</label><div style="display:grid;gap:8px" id="ucl">${U.cols.map((c,i)=>`<div class="colrow"><input value="${esc(c.n)}" data-cn="${i}" style="border:1px solid var(--line2);border-radius:9px;padding:9px 10px;font:inherit"><div class="step"><button data-d="-1" data-i="${i}">${ic('minus')}</button><input value="${c.q}" data-cq="${i}"><button data-d="1" data-i="${i}">${ic('plus')}</button></div><button class="x" data-rm="${i}">${ic('trash')}</button></div>`).join('')}</div><button class="btn ghost sm" id="uadd" style="justify-self:start">${ic('plus')}Tambah warna</button></div>
   <div class="fld full"><label>Foto unit (latar putih)</label><label class="up ${U.img?'has':''}" style="height:120px;${U.img?`background-image:url(${U.img});background-size:contain`:''}"><input type="file" accept="image/*" data-up="img">${ic('upload')}<span>Unggah foto PNG/JPG</span></label></div></div>`;
  if(step===1)return Object.entries(U.spec).map(([g,rows])=>`<div><div class="sec" style="margin-top:0">${g}</div><table class="spt"><tbody>${rows.map((r,i)=>`<tr><td style="width:42%"><input value="${esc(r[0])}" data-g="${g}" data-i="${i}" data-k="0"></td><td><input value="${esc(r[1])}" data-g="${g}" data-i="${i}" data-k="1" placeholder="Isi nilai"></td></tr>`).join('')}</tbody></table></div>`).join('')+fld('Fitur unggulan (satu per baris)',`<textarea id="uf" placeholder="Smart Key System&#10;USB Charger">${esc(U.feats)}</textarea>`);
  return `<div class="note" style="font-size:12px;color:var(--mut)">Banner tampil di halaman detail motor: <b>banner header</b> di atas, <b>banner bawah</b> sebelum rekomendasi. Ukuran disarankan 2400 × 1000 px.</div>
   <div class="bnr"><div class="fld"><label>Banner header</label><label class="up ${U.hdr?'has':''}" style="aspect-ratio:12/5;${U.hdr?`background-image:url(${U.hdr})`:''}"><input type="file" accept="image/*" data-up="hdr">${ic('upload')}<span>Unggah banner header</span>${U.hdr?'<span class="cap">HEADER</span>':''}</label></div>
   <div class="fld"><label>Banner bawah</label><label class="up ${U.btm?'has':''}" style="aspect-ratio:12/5;${U.btm?`background-image:url(${U.btm})`:''}"><input type="file" accept="image/*" data-up="btm">${ic('upload')}<span>Unggah banner bawah</span>${U.btm?'<span class="cap">BAWAH</span>':''}</label></div></div>
   ${fld('Deskripsi singkat',`<textarea id="ud" placeholder="Kalimat pembuka di halaman detail">${esc(U.desc)}</textarea>`)}
   <label class="sw" style="font-weight:600"><input type="checkbox" id="upub" ${U.pub?'checked':''}>Tampilkan di website setelah disimpan</label>`};
 const grab=()=>{const q=id=>dlg.querySelector('#'+id);if(step===0){U.name=q('un').value.trim();U.cat=q('uc').value;U.code=q('ucd').value.trim();U.year=+q('uy').value||2026;U.otr=q('uo').value.replace(/\D/g,'')}
  if(step===1){dlg.querySelectorAll('.spt input').forEach(i=>U.spec[i.dataset.g][+i.dataset.i][+i.dataset.k]=i.value);U.feats=q('uf').value}
  if(step===2){U.desc=q('ud').value;U.pub=q('upub').checked}};
 const draw=()=>{modal('Tambah unit baru',`<div class="stp">${L.map((_,i)=>`<span class="${i<=step?'on':''}"></span>`).join('')}</div><div class="stl">${L.map((l,i)=>i===step?`<b>${i+1}. ${l}</b>`:`<span>${i+1}. ${l}</span>`).join('')}</div>`,body(),`<button class="btn ghost" id="ub">${step?'Kembali':'Batal'}</button><button class="btn red" id="un2">${step<2?'Lanjut':'Simpan Unit'} ${step<2?ic('r'):''}</button>`,'680px');
  dlg.querySelector('#ub').onclick=()=>{grab();if(step){step--;draw()}else dlg.close()};
  dlg.querySelector('#un2').onclick=()=>{if(step===0&&!req(['un','uo']))return;grab();if(step<2){step++;draw();return}
   const s={name:U.name.toUpperCase(),cat:U.cat,code:U.code||'—',year:U.year,otr:+U.otr,desc:'',cols:U.cols.filter(c=>c.n.trim()),img:U.img};STK.unshift(s);
   KON[s.name]={pub:U.pub,desc:U.desc,hdr:U.hdr,btm:U.btm,spec:U.spec,feats:U.feats.split('\n').map(x=>x.trim()).filter(Boolean)};
   dlg.close();fS={c:'Semua',q:''};if(cur()!=='stok')location.hash='stok';else refresh();toast(`${s.name} ditambahkan · ${qty(s)} unit`)};
  const cl=dlg.querySelector('#ucl');if(cl){cl.onclick=e=>{const b=e.target.closest('[data-d]'),r=e.target.closest('[data-rm]');if(b){const i=+b.dataset.i;U.cols[i].q=Math.max(0,U.cols[i].q+(+b.dataset.d));cl.querySelector(`[data-cq="${i}"]`).value=U.cols[i].q}if(r&&U.cols.length>1){grab();U.cols.splice(+r.dataset.rm,1);draw()}};
   cl.oninput=e=>{if(e.target.dataset.cn!=null)U.cols[+e.target.dataset.cn].n=e.target.value;if(e.target.dataset.cq!=null)U.cols[+e.target.dataset.cq].q=+e.target.value||0};
   dlg.querySelector('#uadd').onclick=()=>{grab();U.cols.push({n:'',q:1});draw()}}
  dlg.querySelectorAll('[data-up]').forEach(inp=>inp.onchange=()=>{const f=inp.files[0];if(!f)return;grab();U[inp.dataset.up]=URL.createObjectURL(f);draw()});
 };draw()};

/* ===================== KONTEN MOTOR ===================== */
let kSel='NEW PCX 160 ABS',kG=0,kq='',kDraft=null;
const kon=s=>{if(!KON[s.name]){const pcx=s.name==='NEW PCX 160 ABS',[mesin,trans]=(s.desc||'').split(' • ');
 KON[s.name]=pcx?{pub:true,desc:'Skutik premium dengan mesin 160cc eSP+ 4-katup, bagasi 30 liter, dan fitur keselamatan HSTC.',hdr:'assets/banner-header.jpg',btm:'assets/banner-roadsync.jpg',spec:clone(P.PCX.spec),feats:P.PCX.feats.map(f=>f[0])}
 :{pub:!!s.img,desc:'',hdr:null,btm:null,spec:{'Mesin':[['Tipe Mesin',mesin||''],['Tipe Transmisi',trans||''],['Daya Maksimum',''],['Torsi Maksimum','']],'Rangka & Kaki-kaki':[['Rem Depan',''],['Rem Belakang','']],'Dimensi & Berat':[['P x L x T',''],['Kapasitas Tangki','']]},feats:[]}}return KON[s.name]};
R.konten=()=>{
 view.innerHTML=`<div class="ph"><div><h1>Konten Motor</h1><p>Atur banner, spesifikasi dan fitur yang tampil di halaman detail motor.</p></div><div class="acts"><button class="btn red" data-a="unit">${ic('plus')}Tambah Unit</button></div></div>
 <div class="kgrid"><section class="card" style="overflow:hidden"><div class="bar"><label class="srch" style="flex:1">${ic('search')}<input id="kq" placeholder="Cari tipe" value="${esc(kq)}"></label></div><div class="klist" id="kl"></div></section><section class="card ked" id="ke"></section></div>`;
 view.querySelector('[data-a=unit]').onclick=popUnit;
 const list=()=>{$('#kl').innerHTML=STK.filter(s=>!kq||s.name.toLowerCase().includes(kq.toLowerCase())).map(s=>{const k=kon(s);return `<button class="${s.name===kSel?'on':''}" data-n="${esc(s.name)}"><span style="width:40px;height:30px;border-radius:6px;background:var(--soft);display:grid;place-items:center;overflow:hidden;flex:none">${s.img?`<img src="${s.img}" style="width:100%;mix-blend-mode:multiply" alt="">`:ic('bike')}</span><span style="font-size:12px;font-weight:700;line-height:1.3">${esc(s.name.replace('NEW ',''))}</span><span class="st ${k.pub?'pub':'dr'}">${k.pub?'TAYANG':'DRAF'}</span></button>`}).join('')};
 $('#kq').oninput=e=>{kq=e.target.value;list()};
 $('#kl').onclick=e=>{const b=e.target.closest('[data-n]');if(b){kSel=b.dataset.n;kG=0;kDraft=null;list();ed()}};
 const ed=()=>{const s=STK.find(x=>x.name===kSel)||STK[0];kSel=s.name;if(!kDraft||kDraft._n!==s.name){kDraft=clone(kon(s));kDraft._n=s.name}const k=kDraft,G=Object.keys(k.spec);if(kG>=G.length)kG=0;
  const up=(key,lbl)=>`<div class="fld"><label>${lbl}</label><label class="up ${k[key]?'has':''}" style="aspect-ratio:12/5;${k[key]?`background-image:url(${k[key]})`:''}"><input type="file" accept="image/*" data-up="${key}">${ic('upload')}<span>Unggah ${lbl.toLowerCase()}</span>${k[key]?`<span class="cap">${lbl.toUpperCase()} · klik untuk ganti</span>`:''}</label></div>`;
  $('#ke').innerHTML=`<div style="display:flex;justify-content:space-between;gap:12px;align-items:flex-start;flex-wrap:wrap"><div><span class="mono" style="color:var(--mut)">${esc(s.code)}</span><h2 style="margin:2px 0 0;font-size:20px">${esc(s.name)}</h2></div><div class="acts"><label class="sw" style="font-weight:700;font-size:13px"><input type="checkbox" id="kp" ${k.pub?'checked':''}>Tayang di website</label>${s.name==='NEW PCX 160 ABS'?`<a class="btn line sm" href="motor-pcx.html" target="_blank">${ic('ext')}Lihat halaman</a>`:''}</div></div>
   <div class="sec">Banner halaman detail</div><div class="bnr" style="margin-top:0">${up('hdr','Banner header')}${up('btm','Banner bawah')}</div>
   <div class="sec">Deskripsi singkat</div><div class="fld"><textarea id="kd" placeholder="Kalimat pembuka di bawah nama motor">${esc(k.desc)}</textarea></div>
   <div class="sec">Spesifikasi</div><div class="chips sgt" id="kgt">${G.map((g,i)=>`<button class="${i===kG?'on':''}" data-g="${i}">${g}</button>`).join('')}</div>
   <table class="spt"><tbody id="ksp">${k.spec[G[kG]].map((r,i)=>`<tr><td style="width:40%"><input value="${esc(r[0])}" data-i="${i}" data-k="0"></td><td><input value="${esc(r[1])}" data-i="${i}" data-k="1" placeholder="Isi nilai"></td><td style="width:40px"><button class="x" data-rm="${i}" aria-label="Hapus baris">${ic('trash')}</button></td></tr>`).join('')}</tbody></table>
   <button class="btn ghost sm" id="kadd" style="margin-top:8px">${ic('plus')}Tambah baris</button>
   <div class="sec">Fitur unggulan</div><div class="fld"><textarea id="kf" style="min-height:120px" placeholder="Satu fitur per baris">${esc(k.feats.join('\n'))}</textarea><span class="hn">Satu fitur per baris · tampil sebagai kartu fitur di halaman detail.</span></div>
   <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:20px;padding-top:16px;border-top:1px solid var(--line)"><button class="btn ghost" id="krs">Batalkan perubahan</button><button class="btn red" id="ksv">Simpan Konten</button></div>`;
  const grab=()=>{k.pub=$('#kp').checked;k.desc=$('#kd').value;k.feats=$('#kf').value.split('\n').map(x=>x.trim()).filter(Boolean);$('#ksp').querySelectorAll('input').forEach(i=>k.spec[G[kG]][+i.dataset.i][+i.dataset.k]=i.value)};
  $('#kgt').onclick=e=>{const b=e.target.closest('[data-g]');if(!b)return;grab();kG=+b.dataset.g;ed()};
  $('#ksp').onclick=e=>{const r=e.target.closest('[data-rm]');if(r){grab();k.spec[G[kG]].splice(+r.dataset.rm,1);ed()}};
  $('#kadd').onclick=()=>{grab();k.spec[G[kG]].push(['','']);ed()};
  $('#ke').querySelectorAll('[data-up]').forEach(inp=>inp.onchange=()=>{const f=inp.files[0];if(!f)return;grab();k[inp.dataset.up]=URL.createObjectURL(f);ed();toast('Banner diunggah — klik Simpan Konten')});
  $('#krs').onclick=()=>{kDraft=null;ed();toast('Perubahan dibatalkan')};
  $('#ksv').onclick=()=>{grab();KON[s.name]=clone(k);kDraft=null;persist();list();toast(`Konten ${s.name} disimpan`)};
 };
 list();ed();
};

/* ===================== PELANGGAN ===================== */
let fC='';
const customers=()=>{const map=new Map();const add=(hp,nama,kec,type,ref,tgl)=>{const k=String(hp).replace(/\D/g,'');if(!map.has(k))map.set(k,{nama,hp,kec:kec||'—',orders:[],trades:[],tgl,tag:new Set(),src:''});const c=map.get(k);if(kec&&kec!=='—')c.kec=kec;if(type==='o'){c.orders.push(ref);c.tag.add(ref.status==='Selesai'?'Pembeli':'Prospek')}if(type==='t'){c.trades.push(ref);c.tag.add('Trade-In')}if(type==='c'){c.tag.add('Prospek');c.src=ref.src;c.minat=ref.minat;c.catatan=ref.catatan}};
 CU.forEach(c=>add(c.hp,c.nama,c.kec,'c',c,c.tgl));O.forEach(o=>add(o.hp,o.nama,o.kec,'o',o,o.tgl));TI.forEach(t=>add(t.hp,t.nama,'','t',t,t.tgl));
 return [...map.values()]};
R.pelanggan=()=>{const C=customers();
 view.innerHTML=`<div class="ph"><div><h1>Pelanggan</h1><p>${C.length} kontak dari pesanan, trade-in dan input manual.</p></div><div class="acts"><button class="btn line" data-a="exp">${ic('download')}Export</button><button class="btn red" data-a="add">${ic('plus')}Tambah Pelanggan</button></div></div>
 <section class="card"><div class="bar"><label class="srch">${ic('search')}<input id="cq" placeholder="Cari nama atau nomor" value="${esc(fC)}"></label></div>
 <div class="tw"><table><thead><tr><th>Nama</th><th>WhatsApp</th><th>Kecamatan</th><th>Pesanan</th><th>Trade-In</th><th>Label</th><th></th></tr></thead><tbody id="cb"></tbody></table></div></section>`;
 const rows=()=>{const q=fC.toLowerCase();$('#cb').innerHTML=C.filter(c=>!q||(c.nama+' '+c.hp).toLowerCase().includes(q)).map((c,i)=>`<tr data-c="${C.indexOf(c)}"><td><b>${esc(c.nama)}</b></td><td class="mono">${esc(c.hp)}</td><td>${esc(c.kec)}</td><td>${c.orders.length}</td><td>${c.trades.length}</td><td>${[...c.tag].map(t=>`<span class="pill ${t==='Pembeli'?'s-selesai':t==='Trade-In'?'s-verifikasi':'s-disetujui'}" style="margin-right:4px">${t}</span>`).join('')}</td><td><a class="btn wa sm" target="_blank" rel="noopener" href="${waTo(c.hp,`Halo ${c.nama}, salam dari Pacific Motor 3.`)}" onclick="event.stopPropagation()">${ic('msg')}</a></td></tr>`).join('')||`<tr><td colspan="7" class="empty">Tidak ditemukan.</td></tr>`};
 rows();$('#cq').oninput=e=>{fC=e.target.value;rows()};
 $('#cb').onclick=e=>{const r=e.target.closest('[data-c]');if(!r)return;const c=C[+r.dataset.c];
  openDw(dwHead(c.hp,c.nama,`<div style="margin-top:8px">${[...c.tag].map(t=>`<span class="pill s-disetujui" style="margin-right:4px">${t}</span>`).join('')}</div>`)+`<div class="bd">${kv([['Kecamatan',esc(c.kec)],c.src&&['Sumber',esc(c.src)],c.minat&&['Minat unit',esc(c.minat)],c.catatan&&['Catatan',esc(c.catatan)]])}
   <div class="sec">Riwayat pesanan</div>${c.orders.map(o=>`<button class="tk" style="cursor:pointer" data-oo="${o.id}"><div class="top"><span class="mono">${o.id}</span>${pill(o.status,sc(o.status))}</div><b>${esc(o.motor)}</b><div class="m">${o.bayar} · ${esc(o.tgl)}</div></button>`).join('')||'<p class="hn">Belum ada pesanan.</p>'}
   <div class="sec">Riwayat trade-in</div>${c.trades.map(t=>`<button class="tk" style="cursor:pointer" data-tt="${t.id}"><div class="top"><span class="mono">${t.id}</span>${pill(t.status,tc(t.status))}</div><b>${esc(t.motor)} ${t.tahun}</b><div class="m">${t.taksiran?rp(t.taksiran):'Belum ditaksir'}</div></button>`).join('')||'<p class="hn">Belum ada trade-in.</p>'}
  </div><footer><a class="btn wa" target="_blank" rel="noopener" href="${waTo(c.hp,`Halo ${c.nama}, salam dari Pacific Motor 3.`)}">${ic('msg')}Chat WhatsApp</a></footer>`);
  dwp.querySelectorAll('[data-oo]').forEach(b=>b.onclick=()=>openOrder(b.dataset.oo));dwp.querySelectorAll('[data-tt]').forEach(b=>b.onclick=()=>openTrade(b.dataset.tt))};
 view.querySelector('[data-a=add]').onclick=popCust;view.querySelector('[data-a=exp]').onclick=()=>popExport('Pelanggan');
};
const popCust=()=>{modal('Tambah pelanggan','Simpan kontak prospek dari showroom atau telepon.',`<div class="g2">${fld('Nama *','<input id="cn">')}${fld('No. WhatsApp *','<input id="ch" inputmode="tel" placeholder="08xx">')}${fld('Kecamatan','<input id="ck">')}${fld('Sumber',seg('cs',['Walk-in','WhatsApp','Telepon','Pameran'],'Walk-in'))}${fld('Minat unit',`<select id="cm"><option value="">—</option>${STK.map(s=>`<option>${esc(s.name)}</option>`).join('')}</select>`,'full')}${fld('Catatan','<textarea id="cc" placeholder="Contoh: ingin kredit, cek lagi awal bulan"></textarea>','full')}</div>`,`<button class="btn ghost" data-mx>Batal</button><button class="btn red" id="ok">Simpan Pelanggan</button>`);
 dlg.querySelector('#ok').onclick=()=>{if(!req(['cn','ch']))return;CU.unshift({nama:val('cn'),hp:val('ch'),kec:val('ck'),src:segVal('cs'),minat:val('cm'),catatan:val('cc'),tgl:P.today()});dlg.close();refresh();toast(`${val('cn')||'Pelanggan'} disimpan`)}};

/* ===================== LAPORAN ===================== */
R.laporan=()=>{
 const W=[['1–7 Nov',17],['8–14 Nov',21],['15–21 Nov',19],['22–30 Nov',26],['1–2 Des',4]];
 const sold=W.slice(0,4).reduce((a,w)=>a+w[1],0);
 const top=[['BEAT CBS',24],['VARIO 125 CBS ISS',15],['SCOOPY FASHION',11],['VARIO EVO 160 CBS',9],['PCX 160 ABS',7]];
 const pay=[['MUF',28,'#0f172a'],['FIF',19,'#334155'],['Adira',12,'#64748b'],['WOM',7,'#94a3b8'],['BAF',5,'#cbd5e1'],['Tunai',12,'#e60012']];
 const src=['Website','Walk-in','WhatsApp'].map(s=>[s,O.filter(o=>o.sumber===s).length]);
 const pt=pay.reduce((a,p)=>a+p[1],0),mx=Math.max(...W.map(w=>w[1]));
 const bw=64,gap=36,H=200,cw=W.length*(bw+gap);
 const bars=W.map(([l,v],i)=>{const h=v/mx*(H-40),x=i*(bw+gap)+gap/2,y=H-h;const last=i===W.length-1;return `<rect x="${x}" y="${y}" width="${bw}" height="${h}" rx="6" fill="${last?'none':i===3?'#e60012':'#0f172a'}" ${last?'stroke="#a8a29e" stroke-dasharray="4 3" stroke-width="1.5"':''}/><text x="${x+bw/2}" y="${y-8}" text-anchor="middle" font-size="13" font-weight="800" fill="#1c1917">${v}</text><text x="${x+bw/2}" y="${H+20}" text-anchor="middle" font-size="11" fill="#78716c">${l}</text>`}).join('');
 view.innerHTML=`<div class="ph"><div><h1>Laporan Penjualan</h1><p>Periode November 2026 <span class="proto">DATA CONTOH</span></p></div><div class="acts"><select class="btn line"><option>November 2026</option><option>Oktober 2026</option><option>September 2026</option></select><button class="btn red" data-a="exp">${ic('download')}Export Laporan</button></div></div>
 <div class="kpi"><div class="card"><small>Unit terjual</small><b>${sold}</b><span>▲ 12% vs Okt</span></div><div class="card"><small>Estimasi omzet OTR</small><b>Rp 2,1 M</b><span>▲ 9% vs Okt</span></div><div class="card"><small>Porsi kredit</small><b>${Math.round((pt-12)/pt*100)}%</b><span style="color:var(--mut)">${pt-12} dari ${pt} unit</span></div><div class="card"><small>Trade-in diterima</small><b>${TI.filter(t=>t.status==='Diterima').length+5}</b><span style="color:var(--mut)">dari ${TI.length+11} pengajuan</span></div></div>
 <div class="rg">
  <div class="card"><h3>Unit terjual per minggu</h3><p>Minggu terakhir November tertinggi bulan ini; Desember masih berjalan.</p><svg viewBox="0 0 ${cw} ${H+30}" style="width:100%;height:auto;max-height:280px" role="img" aria-label="Grafik batang unit terjual per minggu"><line x1="0" x2="${cw}" y1="${H}" y2="${H}" stroke="#d6d3d1"/>${bars}</svg></div>
  <div class="card"><h3>Tipe terlaris</h3><p>BeAT CBS menyumbang hampir sepertiga penjualan.</p><div class="hb">${top.map(([n,v])=>`<div><span>${n}</span><span class="tr"><i style="width:${v/top[0][1]*100}%"></i></span><b>${v}</b></div>`).join('')}</div></div>
  <div class="card"><h3>Metode pembayaran</h3><p>MUF dan FIF memproses lebih dari separuh pengajuan kredit.</p><div class="stack">${pay.map(p=>`<i style="flex:${p[1]};background:${p[2]}" title="${p[0]} ${p[1]}"></i>`).join('')}</div><div class="lg">${pay.map(p=>`<div><i style="background:${p[2]}"></i>${p[0]}<b>${p[1]} unit · ${Math.round(p[1]/pt*100)}%</b></div>`).join('')}</div></div>
  <div class="card"><h3>Sumber pesanan</h3><p>Dari ${O.length} pesanan yang tercatat di dashboard.</p><div class="hb">${src.sort((a,b)=>b[1]-a[1]).map(([n,v],i,a)=>`<div><span>${n}</span><span class="tr"><i style="width:${v/Math.max(1,a[0][1])*100}%"></i></span><b>${v}</b></div>`).join('')}</div></div>
 </div>`;
 view.querySelector('[data-a=exp]').onclick=()=>popExport('Laporan Penjualan');
};

/* ----- Export ----- */
const popExport=what=>{modal('Export data',what,`${fld('Format',seg('ef',['Excel (.xlsx)','CSV','PDF'],'CSV'))}<div class="g2">${fld('Dari tanggal','<input type="date" id="e1" value="2026-11-01">')}${fld('Sampai','<input type="date" id="e2" value="2026-12-02">')}</div>${fld('Isi data',`<div style="display:grid;gap:8px">${['Data utama','Kontak pelanggan','Catatan internal'].map((x,i)=>`<label style="display:flex;gap:8px;align-items:center;font-weight:600"><input type="checkbox" ${i<2?'checked':''} style="accent-color:var(--red)">${x}</label>`).join('')}</div>`)}`,`<button class="btn ghost" data-mx>Batal</button><button class="btn red" id="ok">${ic('download')}Unduh</button>`,'520px');
 dlg.querySelector('#ok').onclick=()=>{const f=segVal('ef');dlg.close();
  if(f==='CSV'){const map={'Pemesanan':[['No','Nama','HP','Unit','Warna','Bayar','Leasing','DP','Tenor','Status','Tanggal','Sumber'],O.map(o=>[o.id,o.nama,o.hp,o.motor,o.warna,o.bayar,short(o.leasing),o.dp,o.tenor,o.status,o.tgl,o.sumber])],'Trade-In':[['No','Nama','HP','Motor','Tahun','Plat','KM','Kondisi','Taksiran','Incaran','Status'],TI.map(t=>[t.id,t.nama,t.hp,t.motor,t.tahun,t.plat,t.km,t.kondisi,t.taksiran||'',t.incar,t.status])],'Stok Unit':[['Tipe','Kode','Kategori','OTR','Unit','Warna'],STK.map(s=>[s.name,s.code,s.cat,s.otr,qty(s),s.cols.map(c=>c.n+':'+c.q).join(' / ')])],'Pelanggan':[['Nama','HP','Kecamatan','Pesanan','Trade-In'],customers().map(c=>[c.nama,c.hp,c.kec,c.orders.length,c.trades.length])]};
   const d=map[what]||map['Pemesanan'];const csv=[d[0],...d[1]].map(r=>r.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(',')).join('\n');
   try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['﻿'+csv],{type:'text/csv'}));a.download=`pm3-${what.toLowerCase().replace(/\s+/g,'-')}.csv`;document.body.appendChild(a);a.click();a.remove()}catch(e){}
   toast(`${what} diunduh sebagai CSV`)}else toast(`${what} disiapkan sebagai ${f} (prototipe)`)}};

render();
})();
