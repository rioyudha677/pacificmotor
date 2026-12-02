/* Pacific Motor 3 — shared prototype data (data contoh untuk prototipe) */
window.PM=(()=>{
const WA='6281288997766';
const waUrl=m=>'https://wa.me/'+WA+'?text='+encodeURIComponent(m);
const rp=n=>'Rp '+Math.round(n).toLocaleString('id-ID');
const rpj=n=>{const j=n/1e6;return 'Rp '+(j>=10?j.toFixed(1):j.toFixed(2)).replace('.',',').replace(/,0+$/,'')+' jt'};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const IMG={'NEW PCX 160 ABS':'assets/pcx.jpg','NEW ADV 160 CBS':'assets/adv.jpg','NEW VARIO EVO 160 ABS':'assets/vario.jpg','NEW VARIO EVO 160 CBS':'assets/vario2.jpg','NEW BEAT CBS':'assets/beat.jpg','NEW VARIO 125 CBS ISS':'assets/vario125.jpg','NEW SCOOPY FASHION':'assets/scoopy.jpg'};
const COL={black:'#111827',hitam:'#111827',blue:'#1d4ed8',biru:'#1d4ed8',white:'#f8fafc',putih:'#f8fafc',red:'#dc2626',merah:'#dc2626',purple:'#4c1d95',brown:'#7c4a2d',cream:'#f1e4c3',green:'#3f6b4a',silver:'#c0c4ca',orange:'#f97316',kuning:'#eab308',violet:'#6d28d9'};
const raw=`Ready 3 Unit|AT High & Sport 2026|V1J02Q50S4 A/T|2026|NEW PCX 160 ABS|160cc eSP+ 4-Katup • Otomatis V-Matic|Black:1,Blue:2|37925000
Ready 2 Unit|AT High & Sport 2026|N1N02Q43L2 A/T|2026|NEW ADV 160 CBS|160cc eSP+ 4-Katup • Otomatis V-Matic|Black:1,White:1|37450000
Ready 7 Unit|AT High & Sport 2026|X1H02Q33L3 A/T|2026|NEW VARIO EVO 160 ABS|160cc eSP+ 4-Katup • Otomatis V-Matic|Black:3,Purple:1,White:3|31825000
Ready 15 Unit|AT High & Sport 2026|X1H02N32L3A A/T|2026|NEW VARIO EVO 160 CBS|160cc eSP+ 4-Katup • Otomatis V-Matic|Biru Kuning:2,Putih Merah:13|28800000
Ready 2 Unit|AT High & Sport 2026|X1H02N32L3 A/T|2026|NEW VARIO EVO 160 CBS NITRO|160cc eSP+ 4-Katup • Otomatis V-Matic|Hitam Merah:2|29050000
Ready 1 Unit|AT High & Sport 2026|A5C02R37L1A M/T|2026|NEW CB150R SE|150cc DOHC 4-Katup • Manual 6-Speed|Red:1|32580000
Ready 1 Unit|AT High & Sport 2026|G2E02R21M1A M/T|2026|NEW SUPRA GTR150 EXCLUSIVE|150cc DOHC 4-Katup • Manual 6-Speed|Hitam Silver:1|26315000
Ready 69 Unit|AT & Cub 2026|H1B02N41S4 A/T|2026|NEW BEAT CBS|110cc eSP SOHC • Otomatis V-Matic|Black:40,Merah Hitam:29|19675000
Ready 12 Unit|AT & Cub 2026|H1B02N42S4 A/T|2026|NEW BEAT CBS ISS|110cc eSP SOHC ISS • Otomatis V-Matic|Black:9,Merah Biru:3|20725000
Ready 13 Unit|AT & Cub 2026|H1B02N42S4A A/T|2026|NEW BEAT DELUXE - SMARTKEY|110cc eSP Smart Key • Otomatis V-Matic|Black:7,Brown:6|21300000
Ready 14 Unit|AT & Cub 2026|H1B02N53S4 A/T|2026|NEW BEAT STREET|110cc eSP SOHC • Otomatis V-Matic|Black:12,Brown:2|20850000
Ready 1 Unit|AT & Cub 2026|R2B02K01L2 M/T|2026|NEW REVO FIT|110cc SOHC PGM-FI • Semi-Otomatis 4-Speed|Black Red:1|16535000
Ready 10 Unit|AT & Cub 2026|F1C02N46S3 A/T|2026|NEW SCOOPY FASHION|110cc eSP SOHC • Otomatis V-Matic|Cream:2,Green:1,Red:7|23975000
Ready 1 Unit|AT & Cub 2026|L1F02N36L2 A/T|2026|NEW VARIO 125 CBS|125cc eSP Liquid Cooled • Otomatis V-Matic|Black:1|25150000
Ready 38 Unit|AT & Cub 2026|L1F02N37L2 A/T|2026|NEW VARIO 125 CBS ISS|125cc eSP ISS • Otomatis V-Matic|Black:18,Blue:19,Red:1|27025000
Ready 19 Unit|AT & Cub 2026|L1F02N53L2 A/T|2026|NEW VARIO 125 STREET|125cc eSP Liquid Cooled • Otomatis V-Matic|Black Red:7,Black White:9,Hitam Violet:3|27450000
EV 2025 • 4 Unit|Electric Vehicle|U1M08Q54L0 A/T|2025|NEW CUV e: (2025)|Motor Listrik 6 kW • Otomatis Elektrik|Black:1,Silver:2,White:1|54450000
EV 2025 • 2 Unit|Electric Vehicle|U1M08Q54L0A A/T|2025|NEW CUV e: ROADSYNC DUO (2025)|Motor Listrik 6 kW + RoadSync • Otomatis Elektrik|Black:1,Silver:1|59650000
EV 2025 • 4 Unit|Electric Vehicle|U1N08Q53L0 A/T|2025|NEW ICON e: (2025)|In-Wheel Brushless 1.8 kW • Otomatis Elektrik|Green:1,Orange:1,White:2|28000000
EV 2026 • 1 Unit|Electric Vehicle|U1N08Q53L0 A/T|2026|NEW ICON e: (2026)|In-Wheel Brushless 1.8 kW • Otomatis Elektrik|Black:1|28500000
Under Year • 1 Unit|Under Year|G2E02R21L0A M/T|2016|(2016) SUPRA GTR 150 EXCLUSIVE|150cc DOHC 4-Katup • Manual 6-Speed|Black:1|21500000
Under Year • 1 Unit|Under Year|G2E02R21L0 M/T|2016|(2016) SUPRA GTR 150 SPORTY|150cc DOHC 4-Katup • Manual 6-Speed|White:1|21000000
Under Year • 1 Unit|Under Year|P5E02R22M2 M/T|2019|(2019) CBR 150 STD|150cc DOHC 4-Katup • Manual 6-Speed|Black:1|31500000
Under Year • 1 Unit|Under Year|P5E02R49L0C M/T|2021|(2021) CBR 150 ABS|150cc DOHC ABS • Manual 6-Speed|Merah Putih:1|35500000
Under Year • 1 Unit|Under Year|A5C02R37L1A M/T|2023|(2023) CB 150R SE|150cc DOHC 4-Katup • Manual 6-Speed|Black:1|29900000
Under Year • 1 Unit|Under Year|P5E02R49S1 M/T|2023|(2023) CBR 150 ABS|150cc DOHC ABS • Manual 6-Speed|Hitam Silver:1|37500000`;
const M=raw.split('\n').map((l,i)=>{const [stock,cat,code,year,name,desc,cols,otr]=l.split('|');return {i,stock,cat,code,year:+year,name,desc,otr:+otr,cols:cols.split(',').map(c=>{const [n,q]=c.split(':');return {n,q:+q}})}});
M.forEach(m=>m.qty=m.cols.reduce((a,c)=>a+c.q,0));
const swatch=n=>{const w=n.toLowerCase().split(' ').map(x=>COL[x]).filter(Boolean);return w.length>1?`linear-gradient(135deg,${w[0]} 50%,${w[1]} 50%)`:(w[0]||'#cbd5e1')};
const byName=n=>M.find(m=>m.name===n);
const img=m=>IMG[m.name]||null;

/* kredit — faktor dari simulasi landing page (data contoh) */
const F={11:4027000,17:2874000,23:2300000,29:1984000,35:1744000},BASE=37925000-3800000;
const TEN=[11,17,23,29,35],PROMO=[23,29,35],DPP=[.10,.15,.20,.25,.30];
const dpVal=(otr,p)=>Math.ceil(otr*p/100000)*100000;
const ang=(otr,dp,t)=>Math.round((otr-dp)*F[t]/BASE/1000)*1000;
const LEASING=['MUF (Mandiri Utama Finance)','Adira Finance','FIF Group','WOM Finance','BAF (Bussan Auto Finance)'];

/* PCX 160 — spesifikasi resmi AHM */
const PCX={
 types:[
  {id:'cbs',name:'PCX 160 CBS',tag:'CBS',colors:[['Exceptional Matte White','#e7e5e4'],['Exceptional Red','#b91c1c'],['Exceptional Matte Silver','#9ca3af'],['Exceptional Black','#111827']],price:null,cat:null},
  {id:'abs',name:'PCX 160 ABS',tag:'ABS',colors:[['Phenomenal Blue','#1e3a8a'],['Phenomenal Green','#365314'],['Phenomenal Silver','#a8a29e'],['Phenomenal Matte White','#f5f5f4']],price:37925000,cat:'NEW PCX 160 ABS'},
  {id:'rs',name:'PCX 160 RoadSync',tag:'RoadSync',colors:[['Signature Burgundy','#7f1d1d'],['Signature Brown','#78350f']],price:null,cat:null}
 ],
 spec:{
  'Mesin':[['Tipe Mesin','4-Langkah, 4-Valve, eSP+, Pendingin Cairan'],['Sistem Suplai Bahan Bakar','PGM-FI'],['Volume Langkah','156,9 cc'],['Diameter x Langkah','60 x 55,5 mm'],['Perbandingan Kompresi','12 : 1'],['Daya Maksimum','11,8 kW (16 PS) / 8.500 rpm'],['Torsi Maksimum','14,7 Nm (1,5 kgf.m) / 6.500 rpm'],['Tipe Transmisi','Otomatis, V-Matic'],['Tipe Starter','Elektrik'],['Tipe Kopling','Otomatis, Sentrifugal, Tipe Kering'],['Kapasitas Oli Mesin','0,8 L']],
  'Rangka & Kaki-kaki':[['Tipe Rangka','Double Cradle'],['Ukuran Ban Depan','110/70 - 14'],['Ukuran Ban Belakang','130/70 - 13'],['Rem Depan','Cakram Hidrolik (CBS) / Cakram Hidrolik dengan ABS'],['Rem Belakang','Cakram Hidrolik'],['Suspensi Belakang','Ganda (RoadSync: tabung)']],
  'Dimensi & Berat':[['P x L x T','1.936 x 742 x 1.123 mm'],['Jarak Sumbu Roda','1.313 mm'],['Jarak Terendah ke Tanah','135 mm'],['Tinggi Tempat Duduk','764 mm'],['Berat Kosong','CBS & ABS 132 kg / RoadSync 133 kg'],['Kapasitas Tangki','8,1 L'],['Kapasitas Bagasi','30 L']],
  'Kelistrikan':[['Sistem Pengapian','Full Transisterized'],['Tipe Baterai','12V - 5Ah (MF)'],['Busi','NGK LMAR8L-9'],['Charger','USB Type-C 5V 3A']]
 },
 feats:[
  ['Mesin 160cc eSP+ 4-Katup','Tenaga 16 PS yang halus dan efisien untuk harian maupun touring.','bolt'],
  ['Honda RoadSync','Hubungkan smartphone untuk navigasi, panggilan, pesan dan musik (tipe RoadSync).','phone'],
  ['HSTC','Honda Selectable Torque Control menjaga traksi roda belakang di jalan licin.','shield'],
  ['ABS','Anti-lock Braking System pada tipe ABS & RoadSync untuk pengereman lebih stabil.','disc'],
  ['Bagasi 30 Liter','Muat helm full-face dan perlengkapan harian.','box'],
  ['USB Type-C Charger','Pengisian daya 5V 3A di laci depan.','plug'],
  ['Smart Key System','Nyalakan motor tanpa memasukkan kunci, lengkap dengan alarm & answer back.','key'],
  ['Full LED Lighting','Lampu depan, belakang dan sein LED dengan desain premium.','sun']
 ]
};

/* ===== data contoh dashboard ===== */
const ST=['Baru','Verifikasi','Disetujui','Siap Serah','Selesai'];
const orders=[
 ['PM3-261201-0142','Budi Santoso','0812-3344-5566','Cikarang Selatan','NEW PCX 160 ABS','Phenomenal Blue','Kredit','MUF (Mandiri Utama Finance)',3800000,35,'Baru','02 Des 2026','Website'],
 ['PM3-261201-0141','Siti Rahmawati','0813-7788-9900','Cibarusah','NEW BEAT CBS','Black','Kredit','FIF Group',2000000,29,'Baru','02 Des 2026','Website'],
 ['PM3-261130-0139','Andi Pratama','0857-1122-3344','Serang Baru','NEW VARIO 125 CBS ISS','Blue','Tunai','',0,0,'Verifikasi','30 Nov 2026','Walk-in'],
 ['PM3-261130-0138','Dewi Lestari','0821-4455-6677','Cikarang Utara','NEW SCOOPY FASHION','Cream','Kredit','Adira Finance',2400000,23,'Verifikasi','30 Nov 2026','WhatsApp'],
 ['PM3-261129-0135','Rizky Maulana','0812-9988-7766','Setu','NEW VARIO EVO 160 ABS','Black','Kredit','WOM Finance',3200000,35,'Disetujui','29 Nov 2026','Website'],
 ['PM3-261128-0131','Fajar Nugroho','0838-2233-4455','Cikarang Barat','NEW ADV 160 CBS','White','Tunai','',0,0,'Disetujui','28 Nov 2026','Walk-in'],
 ['PM3-261127-0128','Nur Aini','0815-6677-8899','Cibarusah','NEW BEAT DELUXE - SMARTKEY','Brown','Kredit','BAF (Bussan Auto Finance)',2200000,29,'Siap Serah','27 Nov 2026','Website'],
 ['PM3-261126-0124','Hendra Wijaya','0819-3344-1122','Bojongmangu','NEW CB150R SE','Red','Kredit','MUF (Mandiri Utama Finance)',3300000,23,'Siap Serah','26 Nov 2026','WhatsApp'],
 ['PM3-261125-0120','Maya Putri','0822-5566-7788','Cikarang Selatan','NEW SCOOPY FASHION','Red','Tunai','',0,0,'Selesai','25 Nov 2026','Website'],
 ['PM3-261124-0117','Agus Setiawan','0813-1212-3434','Serang Baru','NEW VARIO 125 STREET','Black White','Kredit','FIF Group',2800000,35,'Selesai','24 Nov 2026','Walk-in'],
 ['PM3-261123-0113','Lina Marlina','0856-7878-9090','Cikarang Timur','NEW BEAT STREET','Black','Kredit','Adira Finance',2100000,29,'Selesai','23 Nov 2026','Website'],
 ['PM3-261122-0110','Yusuf Hidayat','0877-4545-6767','Setu','NEW PCX 160 ABS','Phenomenal Silver','Tunai','',0,0,'Selesai','22 Nov 2026','WhatsApp']
].map(([id,nama,hp,kec,motor,warna,bayar,leasing,dp,tenor,status,tgl,sumber])=>({id,nama,hp,kec,motor,warna,bayar,leasing,dp,tenor,status,tgl,sumber}));
orders.forEach(o=>{const m=byName(o.motor);o.otr=m?m.otr:0;o.ang=o.bayar==='Kredit'&&m?ang(m.otr,o.dp,o.tenor):0});

const TS=['Menunggu Taksiran','Cek Fisik','Penawaran','Diterima','Ditolak'];
const tradeins=[
 ['TI-261201-031','Rina Kusuma','0812-6655-4433','Honda Vario 125',2021,'B 4521 FKA',18500,'Baik',13500000,'NEW VARIO EVO 160 ABS','Menunggu Taksiran','01 Des 2026'],
 ['TI-261201-030','Dimas Saputra','0813-9090-1212','Honda BeAT',2019,'B 3317 KJL',32000,'Cukup',null,'NEW BEAT DELUXE - SMARTKEY','Menunggu Taksiran','01 Des 2026'],
 ['TI-261130-029','Wulan Sari','0857-3434-5656','Honda Scoopy',2020,'B 6620 FFB',24000,'Baik',null,'NEW SCOOPY FASHION','Menunggu Taksiran','30 Nov 2026'],
 ['TI-261130-028','Bayu Firmansyah','0838-7171-8282','Honda PCX 150',2018,'B 5102 KTR',41000,'Cukup',null,'NEW PCX 160 ABS','Menunggu Taksiran','30 Nov 2026'],
 ['TI-261129-027','Eko Prasetyo','0821-2323-4545','Honda Supra X 125',2017,'B 2289 FDA',56000,'Perlu Perbaikan',null,'NEW REVO FIT','Menunggu Taksiran','29 Nov 2026'],
 ['TI-261129-026','Ratna Dewi','0815-1919-2828','Honda Vario 150',2019,'B 4411 KCE',29000,'Baik',null,'NEW VARIO EVO 160 CBS','Menunggu Taksiran','29 Nov 2026'],
 ['TI-261128-025','Taufik Hidayat','0812-5757-6868','Honda CB150R',2020,'B 3010 FGH',21000,'Baik',null,'NEW CB150R SE','Menunggu Taksiran','28 Nov 2026'],
 ['TI-261128-024','Sri Wahyuni','0819-4646-3737','Honda BeAT Street',2021,'B 6754 KLM',15000,'Baik',null,'NEW BEAT STREET','Menunggu Taksiran','28 Nov 2026'],
 ['TI-261127-023','Joko Susilo','0856-8989-1010','Honda ADV 150',2020,'B 5533 FPQ',27000,'Baik',null,'NEW ADV 160 CBS','Menunggu Taksiran','27 Nov 2026'],
 ['TI-261126-022','Ahmad Fauzi','0877-1313-2424','Honda Vario 125',2018,'B 2876 KRS',38000,'Cukup',9800000,'NEW VARIO 125 CBS ISS','Cek Fisik','26 Nov 2026'],
 ['TI-261125-021','Indah Permata','0822-6464-7575','Honda Scoopy',2019,'B 4190 FUV',30000,'Baik',10500000,'NEW SCOOPY FASHION','Penawaran','25 Nov 2026'],
 ['TI-261124-020','Rudi Hartono','0813-8585-9696','Honda PCX 160',2022,'B 3388 KWX',12000,'Baik',24500000,'NEW PCX 160 ABS','Diterima','24 Nov 2026'],
 ['TI-261122-019','Tono Sugiarto','0838-1414-2525','Honda Revo',2014,'B 6012 FYZ',72000,'Perlu Perbaikan',3200000,'NEW BEAT CBS','Ditolak','22 Nov 2026']
].map(([id,nama,hp,motor,tahun,plat,km,kondisi,taksiran,incar,status,tgl])=>({id,nama,hp,motor,tahun,plat,km,kondisi,taksiran,incar,status,tgl}));
const HONDA_TRADE=['Honda BeAT','Honda BeAT Street','Honda Vario 110','Honda Vario 125','Honda Vario 150','Honda Vario 160','Honda Scoopy','Honda Genio','Honda PCX 150','Honda PCX 160','Honda ADV 150','Honda ADV 160','Honda Supra X 125','Honda Revo','Honda Blade','Honda Sonic 150R','Honda CB150R','Honda CBR150R','Honda CRF150L','Honda Forza','Honda Lainnya'];

/* stok: snapshot dari data katalog */
/* store — localStorage bila tersedia */
const KEY='pm3-proto-v1';
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){return {}}};
const save=o=>{try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}};
const push=(k,v)=>{const s=load();(s[k]=s[k]||[]).unshift(v);save(s)};
const stamp=()=>{const d=new Date(),p=n=>String(n).padStart(2,'0');return String(d.getFullYear()).slice(2)+p(d.getMonth()+1)+p(d.getDate())};
const today=()=>new Date().toLocaleDateString('id-ID',{day:'2-digit',month:'short',year:'numeric'});

return {WA,waUrl,rp,rpj,esc,IMG,M,swatch,byName,img,F,TEN,PROMO,DPP,dpVal,ang,LEASING,PCX,ST,orders,TS,tradeins,HONDA_TRADE,load,save,push,stamp,today};
})();
