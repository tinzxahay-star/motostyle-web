const WA_ADMIN = "6281234567890";
const rupiah = n => "Rp" + n.toLocaleString("id-ID");

const PRODUCTS = [
 {id:1,name:"Desain Stiker & Decal Motor Only",cat:"desain",price:120000,old:180000,unit:"/ decal",emoji:"🎨",theme:"v-purple",rating:4.9,sold:"320+",badge:"DESAIN ONLY",desc:"Jasa desain/editing stiker & decal custom. Tema, warna & ukuran bebas — file digital siap cetak.",features:["Desain custom sesuai tema & warna pilihanmu","Revisi konsep via WhatsApp sampai cocok","File digital siap cetak (cetak sendiri / di tempat lain)","Cocok untuk semua jenis motor"]},
 {id:2,name:"Decal Full Body Custom + Pemasangan",cat:"decal",price:150000,old:250000,unit:"/ decal",emoji:"🏍️",theme:"v-gold",rating:5.0,sold:"567RB*",badge:"TERLARIS",desc:"Desain + cetak vinyl premium + pemasangan rapi. Presisi tiap panel, kendaraan makin elegan & sporty.",features:["Vinyl premium tebal, tahan lama, anti air & sinar UV","Warna tajam, tidak pudar, finishing kilap/matte","Pemasangan presisi tiap panel oleh tim kami","Tidak merusak cat asli motor"]},
 {id:3,name:"Decal Full Body NMAX — Hitam Emas Custom",cat:"decal",price:150000,old:280000,unit:"/ paket",emoji:"🖤",theme:"v-gold",rating:4.9,sold:"1rb+",badge:"NMAX",desc:"Konsep bebas / katalog desain. Warna hitam-emas elegan & sporty khusus NMAX, bisa custom nama & warna.",features:["Konsep bebas atau pilih dari katalog desain kami","Bisa tambah nama / nomor / logo komunitas","Perlindungan total, tampilan makin mewah","Vinyl premium tahan lama"]},
 {id:4,name:"Decal Aerox / PCX / ADV Custom",cat:"decal",price:150000,old:250000,unit:"/ paket",emoji:"💨",theme:"v-blue",rating:4.8,sold:"850+",badge:"CUSTOM",desc:"Livery custom untuk Aerox, PCX, ADV & matic premium lainnya. Racing, minimalist, atau full graphic.",features:["Sesuai bentuk panel Aerox/PCX/ADV","Pilihan tema racing / minimalist / full graphic","Konsultasi konsep gratis sebelum cetak","Pemasangan rapi & presisi"]},
 {id:5,name:"Cutting Sticker Aksen Premium",cat:"cutting",price:75000,old:120000,unit:"/ set",emoji:"✂️",theme:"v-silver",rating:4.8,sold:"2rb+",badge:"AKSEN",desc:"Detail halus & tajam, kombinasi warna mewah. Finishing kilap/matte, pasang mudah.",features:["Detail halus & tajam","Kombinasi warna mewah","Finishing kilap atau matte","Mudah dipasang, tidak merusak cat"]},
 {id:6,name:"Pemasangan Aksesoris Motor (Holder HP, Spion, Lampu)",cat:"aksesoris",price:35000,old:60000,unit:"/ pemasangan",emoji:"🔧",theme:"v-silver",rating:4.9,sold:"3rb+",badge:"MULAI Rp35RB",desc:"Jasa pemasangan holder HP, spion, lampu & aksesoris lainnya oleh teknisi MotoStyle. Cepat & aman.",features:["Holder HP, spion, lampu, dan aksesoris lainnya","Termasuk bahan pendukung (kabel ties, isolasi, konektor)","Harga barang aksesoris dibeli terpisah / bawa sendiri","Pengerjaan cepat sesuai jadwal"]},
 {id:7,name:"Stiker Velg & Visor Custom",cat:"cutting",price:50000,old:85000,unit:"/ set",emoji:"🛞",theme:"v-red",rating:4.7,sold:"1,2rb+",badge:"VELG & VISOR",desc:"Stiker velg presisi dan stiker visor helm — bikin motor & helm makin standout.",features:["Presisi mengikuti lingkar velg","Warna reflektif tersedia","Tahan air & tidak mudah mengelupas","Bisa custom tulisan / brand"]},
 {id:8,name:"Konsultasi Gaya Modifikasi Motor",cat:"desain",price:0,old:0,unit:"",emoji:"💬",theme:"v-green",rating:5.0,sold:"5rb+",badge:"GRATIS",desc:"Konsultasi tema, warna & konsep modifikasi via WhatsApp. GRATIS, tanpa kewajiban memesan.",features:["Diskusi tema & warna motor","Rekomendasi konsep livery kekinian","Respon cepat, ramah & profesional","Langsung chat admin WhatsApp"]},
 {id:9,name:"Decal Sport Fairing R15 / Ninja Custom",cat:"decal",price:150000,old:260000,unit:"/ paket",emoji:"🏍️",theme:"v-green",rating:4.9,sold:"640+",badge:"SPORT",desc:"Full graphic agresif untuk R15, Ninja & sport fairing lainnya. Garis balap tajam, makin sangar.",features:["Desain full graphic agresif & sporty","Bisa custom warna + nama/tim balap","Vinyl premium tahan UV & air","Pemasangan presisi tiap fairing"]},
 {id:10,name:"Desain Livery & Tema Motor Custom (UMKM/Komunitas)",cat:"desain",price:120000,old:200000,unit:"/ desain",emoji:"🏷️",theme:"v-blue",rating:4.9,sold:"210+",badge:"UMKM & KOMUNITAS",desc:"Livery custom untuk identitas UMKM, komunitas & organisasi sekolah/kampus. Diskon untuk pemesanan tim.",features:["Identitas visual usaha/komunitas makin profesional","Seragam untuk seluruh anggota/fleet","Harga efisien untuk UMKM & komunitas","Desain bisa dipakai ulang untuk cetak berikutnya"]},
];

let cart = JSON.parse(localStorage.getItem("motostyle_cart")||"[]");
let activeCat = "semua";

function saveCart(){ localStorage.setItem("motostyle_cart", JSON.stringify(cart)); }
function toast(msg){ const t=document.getElementById("toast"); t.textContent=msg; t.classList.add("show"); setTimeout(()=>t.classList.remove("show"),2600); }

function renderProducts(){
  const q = document.getElementById("searchInput").value.toLowerCase();
  const sort = document.getElementById("sortSelect").value;
  let list = PRODUCTS.filter(p => (activeCat==="semua"||p.cat===activeCat) && p.name.toLowerCase().includes(q));
  if(sort==="murah") list.sort((a,b)=>a.price-b.price);
  if(sort==="mahal") list.sort((a,b)=>b.price-a.price);
  if(sort==="nama") list.sort((a,b)=>a.name.localeCompare(b.name));
  const grid = document.getElementById("productGrid");
  grid.innerHTML = list.length ? list.map(p=>`
    <article class="card">
      <div class="card-visual ${p.theme}" onclick="showDetail(${p.id})"><span class="chip ${p.badge.includes('TERLARIS')?'gold':''}">${p.badge}</span>${p.emoji}</div>
      <div class="card-body">
        <h3 onclick="showDetail(${p.id})">${p.name}</h3>
        <div class="rating">★ ${p.rating} <span>• Terjual ${p.sold}</span></div>
        <p class="desc">${p.desc}</p>
        <div class="card-price">${p.old?`<span class="old">${rupiah(p.old)}</span>`:""}<span class="now">${p.price===0?"GRATIS":rupiah(p.price)}</span><small>${p.unit}</small></div>
        <small class="unit">${p.cat==="aksesoris"?"*Jasa pemasangan; harga barang terpisah":"Klik gambar untuk detail"}</small>
        ${p.price===0
          ? `<a class="btn btn-green w100" target="_blank" href="https://wa.me/${WA_ADMIN}?text=${encodeURIComponent("Halo MotoStyle, saya mau konsultasi gratis gaya modifikasi motor.")}">💬 Chat Konsultasi Gratis</a>`
          : `<button class="btn btn-gold w100" onclick="addToCart(${p.id})">+ Keranjang</button>`}
      </div>
    </article>`).join("")
  : `<p style="grid-column:1/-1;text-align:center;color:#888;padding:30px">Produk tidak ditemukan. Coba kata kunci lain ya 🔍</p>`;
}
document.getElementById("filters").addEventListener("click",e=>{
  const b=e.target.closest(".filter"); if(!b) return;
  document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active")); b.classList.add("active");
  activeCat=b.dataset.cat; renderProducts();
});
document.getElementById("searchInput").addEventListener("input",renderProducts);
document.getElementById("sortSelect").addEventListener("change",renderProducts);

/* CART */
function addToCart(id){
  const item = cart.find(c=>c.id===id);
  if(item) item.qty++; else cart.push({id,qty:1});
  saveCart(); updateCartUI();
  const p=PRODUCTS.find(x=>x.id===id);
  toast(`✅ ${p.name} ditambahkan ke keranjang!`);
  openCart();
}
function changeQty(id,delta){
  const item=cart.find(c=>c.id===id); if(!item) return;
  item.qty+=delta; if(item.qty<=0) cart=cart.filter(c=>c.id!==id);
  saveCart(); updateCartUI();
}
function removeItem(id){ cart=cart.filter(c=>c.id!==id); saveCart(); updateCartUI(); }
function cartTotal(){ return cart.reduce((s,c)=>s+PRODUCTS.find(p=>p.id===c.id).price*c.qty,0); }
function updateCartUI(){
  const count=cart.reduce((s,c)=>s+c.qty,0);
  document.getElementById("cartCount").textContent=count;
  const box=document.getElementById("cartItems");
  if(!cart.length){ box.innerHTML=`<div class="empty"><span>🛒</span>Keranjang masih kosong.<br>Yuk, pilih decal favoritmu!</div>`; }
  else box.innerHTML=cart.map(c=>{ const p=PRODUCTS.find(x=>x.id===c.id); return `
    <div class="cart-item"><h4>${p.emoji} ${p.name}</h4>
      <div class="ci-price">${p.price===0?"GRATIS":rupiah(p.price)} <small style="color:#888">${p.unit} × ${c.qty} = ${rupiah(p.price*c.qty)}</small></div>
      <div class="qty"><button onclick="changeQty(${c.id},-1)">−</button><b>${c.qty}</b><button onclick="changeQty(${c.id},1)">+</button>
      <button class="remove" onclick="removeItem(${c.id})">Hapus</button></div></div>`;}).join("");
  document.getElementById("cartSubtotal").textContent=rupiah(cartTotal());
}
function openCart(){ document.getElementById("overlay").classList.add("show"); document.getElementById("cartDrawer").classList.add("open"); }
function closeAll(){
  document.getElementById("overlay").classList.remove("show");
  document.getElementById("cartDrawer").classList.remove("open");
  document.querySelectorAll(".modal").forEach(m=>m.classList.remove("open"));
}
function toggleMenu(){ document.getElementById("navLinks").classList.toggle("open"); }

/* DETAIL */
function showDetail(id){
  const p=PRODUCTS.find(x=>x.id===id);
  document.getElementById("dTitle").textContent=p.name;
  document.getElementById("dBody").innerHTML=`
    <div class="detail-visual card-visual ${p.theme}">${p.emoji}</div>
    <div class="detail-body">
      <div class="rating">★ ${p.rating} <span>• Terjual ${p.sold}</span></div>
      <p>${p.desc}</p>
      <ul>${p.features.map(f=>`<li>✓ ${f}</li>`).join("")}</ul>
      <div class="card-price">${p.old?`<span class="old">${rupiah(p.old)}</span>`:""}<span class="now" style="font-size:26px">${p.price===0?"GRATIS":rupiah(p.price)}</span><small>${p.unit}</small></div>
      ${p.price===0?`<a class="btn btn-green w100" target="_blank" href="https://wa.me/${WA_ADMIN}?text=${encodeURIComponent("Halo MotoStyle, saya mau konsultasi gratis.")}">💬 Konsultasi Gratis via WA</a>`
                   :`<button class="btn btn-gold w100" onclick="closeAll();addToCart(${p.id})">🛒 Tambah ke Keranjang</button>`}
    </div>`;
  document.getElementById("overlay").classList.add("show");
  document.getElementById("detailModal").classList.add("open");
}

/* CHECKOUT */
function summaryHTML(){
  const rows=cart.map(c=>{const p=PRODUCTS.find(x=>x.id===c.id);return `<div class="srow"><span>${p.name} × ${c.qty}</span><span>${rupiah(p.price*c.qty)}</span></div>`;}).join("");
  return `${rows}<div class="srow total"><span>Total Bayar</span><b>${rupiah(cartTotal())}</b></div><small style="color:#888">Belum termasuk ongkir (jika dikirim) — dikonfirmasi admin via WhatsApp.</small>`;
}
function openCheckout(){
  if(!cart.length){ toast("⚠️ Keranjang masih kosong!"); return; }
  closeAll();
  document.getElementById("checkoutSummary").innerHTML=summaryHTML();
  document.getElementById("overlay").classList.add("show");
  document.getElementById("checkoutModal").classList.add("open");
}
document.getElementById("checkoutForm").addEventListener("submit",e=>{
  e.preventDefault();
  const pay=document.querySelector('input[name="pay"]:checked').value;
  const nama=document.getElementById("fNama").value.trim();
  const wa=document.getElementById("fWa").value.trim();
  const motor=document.getElementById("fMotor").value.trim()||"-";
  const tema=document.getElementById("fTema").value.trim()||"-";
  const tgl=document.getElementById("fTanggal").value||"Menyesuaikan jadwal admin";
  const catatan=document.getElementById("fCatatan").value.trim()||"-";
  const orderId="MS-"+Date.now().toString().slice(-6);
  const lines=cart.map(c=>{const p=PRODUCTS.find(x=>x.id===c.id);return `• ${p.name} x${c.qty} = ${rupiah(p.price*c.qty)}`;}).join("\n");
  const msg=`Halo MotoStyle! Saya mau pesan:\n\nNo. Order: ${orderId}\nNama: ${nama}\nNo. WA: ${wa}\nJenis Motor: ${motor}\nTema/Warna: ${tema}\nJadwal Pemasangan: ${tgl}\nCatatan: ${catatan}\n\nPesanan:\n${lines}\n\nTOTAL: ${rupiah(cartTotal())}\nMetode Pembayaran: ${pay}\n\nMohon kirim instruksi pembayarannya ya. Terima kasih!`;
  const waLink=`https://wa.me/${WA_ADMIN}?text=${encodeURIComponent(msg)}`;
  document.getElementById("waSuccessBtn").href=waLink;
  document.getElementById("successText").innerHTML=`Terima kasih <b>${nama}</b>! Pesanan <b>${orderId}</b> siap dikirim ke admin MotoStyle. Klik tombol di bawah untuk konfirmasi & dapatkan instruksi pembayaran (${pay}).`;
  document.getElementById("successSummary").innerHTML=summaryHTML()+`<div class="srow"><span>Metode</span><b style="color:#fff">${pay}</b></div>`;
  closeAll();
  document.getElementById("overlay").classList.add("show");
  document.getElementById("successModal").classList.add("open");
  cart=[]; saveCart(); updateCartUI();
});

renderProducts(); updateCartUI();
