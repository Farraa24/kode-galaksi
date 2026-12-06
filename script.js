const $ = id => document.getElementById(id), kurang = matchMedia("(prefers-reduced-motion: reduce)").matches;
/* kartu */
const data = {
 r1:[["🚀","Urutan Roket","Algoritma","#5b3df5","#2a1b8f"],["🪐","Loop Planet","Perulangan","#e0457b","#7a1fa2"],["👽","Pola Alien","Pola","#19b36b","#0b6b7a"],["🐞","Cari Si Bug","Debugging","#ff8a3d","#c2255c"],["🧩","Blok Ajaib","Logika","#2f80ed","#5b3df5"]],
 r2:[["🧭","Apa itu Algoritma?","5 menit","#1f6feb","#12307a"],["📦","Variabel: Kotak Harta","6 menit","#c026d3","#4c1d95"],["🔁","Perulangan Tanpa Capek","7 menit","#0ea5a4","#134e8a"],["🔀","Jika-Maka: Pilih Jalan","6 menit","#f43f5e","#7c2d92"],["🧰","Fungsi: Jurus Andalan","8 menit","#f59e0b","#b91c1c"]],
 r3:[["🎨","Gambar Bintang","Perulangan","#8b5cf6","#312e81"],["🧮","Kalkulator Mini","Variabel","#10b981","#065f46"],["🌐","Web Pertamaku","HTML","#3b82f6","#1e3a8a"],["🤖","Robot Menari","Urutan","#ec4899","#6d28d9"],["🎵","Piano Digital","Suara","#f97316","#9d174d"]]};
for(const k in data) $(k).innerHTML = data[k].map((c,i) => `<button class="kartu" type="button" data-i="${i}" style="--a:${c[3]};--b:${c[4]}"><em aria-hidden="true">${c[0]}</em><b>${c[1]}</b><small>${c[2]}</small></button>`).join("");
document.querySelectorAll(".pnl").forEach(b => {
  const r = $(b.dataset.r), k = b.cloneNode(true);
  k.textContent = "‹"; k.setAttribute("aria-label", "Geser ke kiri"); k.style.left = "-4px"; k.style.right = "auto"; r.after(k);
  const cek = () => { k.hidden = r.scrollLeft < 8; b.hidden = r.scrollLeft + r.clientWidth >= r.scrollWidth - 8; };
  k.onclick = () => r.scrollBy({left:-330, behavior:"smooth"}); b.onclick = () => r.scrollBy({left:330, behavior:"smooth"});
  r.addEventListener("scroll", cek, {passive:true}); addEventListener("resize", cek); cek(); setTimeout(cek, 400);
});
let tt; function toast(t){ const e = $("toast"); e.textContent = t; e.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => e.classList.remove("on"), 2200); }
document.querySelectorAll(".kartu").forEach(k => k.onclick = () => bukaItem(k.parentElement.id, +k.dataset.i));
/* konfeti */
function konfeti(){ if(kurang) return; const w = ["#35e0ff","#ff4d9d","#ffd23f","#7c5cff","#6ee7b7"]; for(let n = 0; n < 50; n++){ const e = document.createElement("i"); e.className = "konfeti"; e.style.left = Math.random()*100 + "vw"; e.style.background = w[n % 5]; e.style.animationDelay = Math.random()*.6 + "s"; e.style.animationDuration = 2 + Math.random()*1.5 + "s"; document.body.appendChild(e); setTimeout(() => e.remove(), 4500); } }
/* Misi Robot */
const level = [
 [".....","..*..","..#..",".....","..R.."],
 ["..#.*","..#..","..#..",".....","R...."],
 ["R.#.*",".##..",".....",".#.#.","....."]];
let lv = 0, peta, pos, awal, q = [], jalanAktif = false, selesai = [false,false,false];
const arah = {U:[-1,0,"⬆️"],D:[1,0,"⬇️"],L:[0,-1,"⬅️"],R:[0,1,"➡️"]};
function muat(){
  peta = level[lv].map(r => r.split("")); q = []; jalanAktif = false;
  for(let r = 0; r < 5; r++) for(let c = 0; c < 5; c++) if(peta[r][c] === "R"){ awal = [r,c]; peta[r][c] = "."; }
  pos = awal.slice(); $("lv").textContent = "Level " + (lv+1) + " dari 3"; $("pesan").textContent = ""; $("lanjut").hidden = true; gambar();
}
function gambar(){
  $("grid").innerHTML = peta.map((row,r) => row.map((s,c) => `<div class="${pos[0]===r&&pos[1]===c?"ada":""}">${pos[0]===r&&pos[1]===c?"🤖":s==="#"?"🪨":s==="*"?"⭐":""}</div>`).join("")).join("");
  $("antrian").innerHTML = q.map(d => arah[d][2]).join("");
}
document.querySelectorAll(".arah button").forEach(b => b.onclick = () => { if(jalanAktif || q.length >= 20) return; q.push(b.dataset.d); gambar(); });
$("hapus").onclick = () => { if(!jalanAktif){ q = []; pos = awal.slice(); $("pesan").textContent = ""; gambar(); } };
$("lanjut").onclick = () => { lv = (lv + 1) % 3; muat(); };
$("jalan").onclick = async () => {
  if(jalanAktif || !q.length) return; jalanAktif = true; pos = awal.slice(); gambar(); const daftar = q.slice();
  for(const d of daftar){
    await new Promise(r => setTimeout(r, kurang ? 50 : 420));
    const n = [pos[0] + arah[d][0], pos[1] + arah[d][1]];
    if(n[0] < 0 || n[0] > 4 || n[1] < 0 || n[1] > 4 || peta[n[0]][n[1]] === "#"){ $("pesan").textContent = "💥 Ups, robot menabrak! Perbaiki urutannya (cari bug-nya) lalu coba lagi."; pos = awal.slice(); jalanAktif = false; gambar(); return; }
    pos = n; gambar();
    if(peta[n[0]][n[1]] === "*"){ selesai[lv] = true; $("pesan").textContent = "🎉 Berhasil! Robot sampai di bintang dengan " + daftar.length + " perintah."; $("lanjut").hidden = false; jalanAktif = false; konfeti();
      if(selesai.every(Boolean)) beri("robot"); return; }
  }
  $("pesan").textContent = "Robot belum sampai ke bintang. Tambah perintah atau ubah urutannya!"; jalanAktif = false;
};
muat();

function acak(a){ for(let k = a.length - 1; k > 0; k--){ const j = Math.floor(Math.random()*(k+1)); [a[k], a[j]] = [a[j], a[k]]; } return a; }
/* ===== Lencana ===== */
const semua = [].concat(data.r2.map((c,i) => ["m"+i, c[0], "Materi: "+c[1]]), data.r1.map((c,i) => ["g"+i, c[0], "Game: "+c[1]]), data.r3.map((c,i) => ["p"+i, c[0], "Proyek: "+c[1]]), [["robot","🤖","Misi Robot tuntas"]]);
let lenc = []; try{ lenc = JSON.parse(localStorage.getItem("kg_lenc") || "[]"); }catch(e){}
function tampilLenc(){
  $("rakLenc").innerHTML = semua.map(l => `<div class="lenc ${lenc.includes(l[0]) ? "dapat" : ""}" title="${l[2]}" aria-label="${l[2]}">${l[1]}</div>`).join("");
  $("infoLenc").textContent = lenc.length + " dari " + semua.length + " lencana terkumpul";
  const n = Math.min(lenc.length, 5); $("bintang").textContent = "⭐".repeat(n) + "☆".repeat(5 - n);
}
function beri(id){
  if(lenc.includes(id)) return; lenc.push(id);
  try{ localStorage.setItem("kg_lenc", JSON.stringify(lenc)); }catch(e){}
  tampilLenc(); konfeti(); toast(lenc.length === 5 ? "🏆 Tantangan mingguan selesai!" : "🏅 Lencana baru: " + semua.find(x => x[0] === id)[2]);
}
tampilLenc();
/* ===== Jendela ===== */
const mod = $("modal"), mb = $("mbody"); let kb = null;
function buka(h){ mb.innerHTML = h; mod.hidden = false; $("tutup").focus(); document.body.style.overflow = "hidden"; }
function tutup(){ mod.hidden = true; kb = null; mb.innerHTML = ""; document.body.style.overflow = ""; }
$("tutup").onclick = tutup; mod.onclick = e => { if(e.target === mod) tutup(); };
addEventListener("keydown", e => { if(e.key === "Escape") tutup(); else if(kb && !mod.hidden) kb(e); });
function bukaItem(r, i){ ({r2:materiBuka, r1:gameBuka, r3:proyekBuka})[r](i); }
/* ===== Materi ===== */
const materi = [
 {c:"Ziggy si robot lapar. Dia butuh langkah-langkah untuk membuat roti selai.", i:"Algoritma adalah urutan langkah yang jelas untuk menyelesaikan tugas. Kalau urutannya salah, hasilnya juga salah.", k:"1. Ambil roti\n2. Oleskan selai\n3. Tutup dengan roti", q:["Apa langkah pertama membuat roti selai?",["Tutup dengan roti","Oleskan selai","Ambil roti"],2]},
 {c:"Nova punya kotak harta yang diberi nama. Isinya bisa diganti kapan saja.", i:"Variabel adalah kotak bernama untuk menyimpan nilai, misalnya angka atau nama.", k:"nama = \"Nova\"\numur = 10\numur = umur + 1", q:["Setelah baris terakhir, berapa nilai umur?",["10","1","11"],2]},
 {c:"Comet harus mengepak sayap 5 kali. Capek kalau menulis 5 baris!", i:"Perulangan (loop) mengulang perintah beberapa kali, jadi kode lebih singkat.", k:"ulangi 5 kali:\n  kepak sayap", q:["Berapa kali sayap dikepak pada kode di atas?",["5","1","10"],0]},
 {c:"Orbit sampai di pertigaan. Kalau ada batu, dia berbelok.", i:"Kondisi (jika-maka) membuat program memilih jalan sesuai keadaan.", k:"jika ada batu:\n  belok kiri\nlainnya:\n  maju", q:["Kalau tidak ada batu, apa yang dilakukan Orbit?",["Belok kiri","Berhenti","Maju"],2]},
 {c:"Luna sering membuat ramuan yang sama, jadi dia memberi nama pada jurusnya.", i:"Fungsi adalah kumpulan perintah yang diberi nama dan bisa dipakai berkali-kali.", k:"fungsi lompat():\n  tekuk lutut\n  melompat\n\nlompat()\nlompat()", q:["Berapa kali Luna melompat?",["1","2","3"],1]}];
function materiBuka(i){
  const m = materi[i], c = data.r2[i];
  buka(`<h2>${c[0]} ${c[1]}</h2><p class="cer">${m.c}</p><p>${m.i}</p><pre>${m.k}</pre><h3>Kuis kilat</h3><p>${m.q[0]}</p><div class="opsi">${m.q[1].map((o,j) => `<button class="op" type="button" data-j="${j}">${o}</button>`).join("")}</div><p id="hasil" aria-live="polite"></p>`);
  mb.querySelectorAll(".op").forEach(b => b.onclick = () => {
    if(+b.dataset.j === m.q[2]){ b.classList.add("benar"); $("hasil").textContent = "🎉 Benar! Kamu dapat lencana."; beri("m"+i); }
    else { b.classList.add("salah"); $("hasil").textContent = "Hampir! Baca lagi, lalu pilih jawaban lain."; }
  });
}
/* ===== Game ===== */
const game = [
 {u:1, r:[["Urutkan peluncuran roket 🚀",["Isi bahan bakar","Pasang sabuk pengaman","Hitung mundur","Meluncur!"]],["Urutkan cara cuci tangan 🧼",["Basahi tangan","Beri sabun","Gosok 20 detik","Bilas dan keringkan"]],["Urutkan cara menanam bunga 🌱",["Siapkan tanah","Tanam biji","Siram air","Bunga tumbuh"]]]},
 {r:[["Robot harus maju 4 kali. Kode mana yang paling ringkas?",["ulangi 4 kali: maju","maju, maju, maju, maju","ulangi 2 kali: maju"]],["Kita mau menggambar ⭐⭐⭐. Kode terbaik?",["ulangi 3 kali: gambar ⭐","gambar ⭐ sekali","ulangi 3 kali: gambar 🌙"]],["ulangi 3 kali: tepuk. Berapa tepukan?",["3","1","6"]],["ulangi 2 kali: (lompat, putar). Berapa gerakan semuanya?",["4","2","3"]]]},
 {r:[["👽🤖👽🤖👽 ... apa selanjutnya?",["🤖","👽","🚀"]],["🔴🔴🔵🔴🔴🔵🔴🔴 ... apa selanjutnya?",["🔵","🔴","🟢"]],["1, 2, 3, 4, ... apa selanjutnya?",["5","6","3"]],["⭐🌙🌙⭐🌙🌙⭐ ... apa selanjutnya?",["🌙","⭐","🪐"]]]},
 {r:[["Menyikat gigi: 1) Bilas mulut 2) Pakai pasta gigi 3) Sikat gigi. Mana bug-nya?",["Langkah 1 harusnya di akhir","Langkah 2","Tidak ada bug"]],["ulangi 3 kali: tepuk. Kita mau 5 tepukan. Bug-nya?",["Angka 3 harusnya 5","Kata tepuk","Tidak ada bug"]],["jika hujan: bawa kipas. Seharusnya?",["bawa payung","bawa sepeda","Tidak ada bug"]],["umur = 10; umur = umur - 1 (maksudnya bertambah setahun). Bug-nya?",["Harusnya umur + 1","Harusnya umur * 0","Tidak ada bug"]]]},
 {r:[["jika hujan → bawa payung. Hari ini hujan. Bawa apa?",["Payung","Topi pantai","Kacamata renang"]],["jika lapar → makan. Orbit tidak lapar. Apa yang terjadi?",["Orbit tidak makan","Orbit makan","Orbit tidur"]],["jika angka > 5 → ⭐, jika tidak → 🌙. Angkanya 8. Hasilnya?",["⭐","🌙","🚀"]],["jika cerah DAN libur → ke taman. Hari ini cerah tapi tidak libur. Hasilnya?",["Tidak ke taman","Ke taman","Belajar di taman"]]]}];
function gameBuka(g){
  const G = game[g], n = G.r.length; let r = 0, benar = 0, salah = false;
  function ronde(){
    const [p, o] = G.r[r], opsi = acak(o.slice()); salah = false;
    buka(`<h2>${data.r1[g][0]} ${data.r1[g][1]}</h2><p class="cer">Ronde ${r+1} dari ${n}</p><p>${p}</p>${G.u ? '<div class="slot" id="slot" aria-live="polite"></div>' : ""}<div class="opsi">${opsi.map(x => `<button class="op" type="button">${x}</button>`).join("")}</div><p id="hasil" aria-live="polite"></p>`);
    let idx = 0;
    mb.querySelectorAll(".op").forEach(b => b.onclick = () => {
      const ok = G.u ? b.textContent === o[idx] : b.textContent === o[0];
      if(!ok){ salah = true; b.classList.add("salah"); if(G.u) setTimeout(() => b.classList.remove("salah"), 600); $("hasil").textContent = G.u ? "Bukan itu dulu, coba lagi!" : "Hampir! Coba pilihan lain."; return; }
      b.classList.add("benar"); b.disabled = true;
      if(G.u){ $("slot").insertAdjacentHTML("beforeend", `<span>${idx+1}. ${b.textContent}</span>`); idx++; if(idx < o.length) return; }
      else mb.querySelectorAll(".op").forEach(x => x.disabled = true);
      if(!salah) benar++; $("hasil").textContent = "✅ Tepat!"; setTimeout(() => { r++; r < n ? ronde() : akhir(); }, 800);
    });
  }
  function akhir(){
    const lulus = benar * 5 >= n * 3; if(lulus) beri("g"+g);
    buka(`<h2>${data.r1[g][0]} Selesai!</h2><p class="cer">Skor: ${benar} dari ${n} benar di percobaan pertama.</p><p>${lulus ? "🎉 Hebat! Lencana game ini jadi milikmu." : "Sedikit lagi! Coba main sekali lagi untuk dapat lencana."}</p><button class="btn kuning" id="ulang" type="button">Main lagi 🔄</button>`);
    $("ulang").onclick = () => gameBuka(g);
  }
  ronde();
}
/* ===== Proyek ===== */
function proyekBuka(p){
  const c = data.r3[p], h = `<h2>${c[0]} ${c[1]}</h2>`;
  if(p === 0){
    buka(h + `<p>Atur jumlah sudut dan warna. Komputer menggambar dengan perulangan!</p><canvas id="cv" width="280" height="280"></canvas><div class="form"><label>Sudut: <b id="nS">5</b> <input id="sd" type="range" min="3" max="12" value="5" aria-label="Jumlah sudut"></label><select id="wr" aria-label="Warna"><option value="#ffd23f">Kuning</option><option value="#ff4d9d">Pink</option><option value="#35e0ff">Biru</option></select><button class="btn kuning" id="gb" type="button">Gambar!</button></div><pre id="kd"></pre>`);
    $("sd").oninput = () => $("nS").textContent = $("sd").value;
    $("gb").onclick = () => {
      const n = +$("sd").value, k = n >= 5 ? 2 : 1, x = $("cv").getContext("2d"), t = i => [140 + 120*Math.sin(2*Math.PI*i/n), 140 - 120*Math.cos(2*Math.PI*i/n)];
      x.clearRect(0,0,280,280); x.strokeStyle = $("wr").value; x.lineWidth = 3; x.shadowColor = $("wr").value; x.shadowBlur = 12; x.beginPath(); x.moveTo(...t(0));
      for(let j = 1; j <= n; j++) x.lineTo(...t((j*k) % n)); x.stroke();
      $("kd").textContent = "ulangi " + n + " kali:\n  maju\n  belok " + Math.round(360*k/n) + " derajat"; beri("p0");
    }; $("gb").click();
  } else if(p === 1){
    buka(h + `<p>Variabel <b>a</b> dan <b>b</b> menyimpan angka. Komputer menghitung hasilnya!</p><div class="form"><input id="a" type="number" value="7" aria-label="Angka a"><select id="op" aria-label="Operasi"><option>+</option><option>−</option><option>×</option><option>÷</option></select><input id="b" type="number" value="3" aria-label="Angka b"><button class="btn kuning" id="hit" type="button">Hitung</button></div><pre id="kd"></pre><p id="hasil" class="cer" aria-live="polite"></p>`);
    $("hit").onclick = () => {
      const a = +$("a").value, b = +$("b").value, o = $("op").value; let r;
      r = o === "+" ? a + b : o === "−" ? a - b : o === "×" ? a * b : (b === 0 ? "tidak bisa dibagi nol" : a / b);
      $("kd").textContent = "a = " + a + "\nb = " + b + "\nhasil = a " + o + " b"; $("hasil").textContent = "Hasil: " + (typeof r === "number" ? Math.round(r*1000)/1000 : r); beri("p1");
    }; $("hit").click();
  } else if(p === 2){
    buka(h + `<p>Ubah kode HTML di bawah dan lihat hasilnya langsung!</p><textarea id="ta" aria-label="Kode HTML"><h1>Halo, dunia! 🌍</h1>\n<p>Namaku ... dan aku suka koding.</p>\n<button>Klik aku</button></textarea><iframe id="pv" sandbox="" title="Pratinjau"></iframe><p style="margin-top:10px"><button class="btn kuning" id="sv" type="button">Simpan karyaku 🏅</button></p>`);
    const up = () => $("pv").srcdoc = $("ta").value; $("ta").oninput = up; up(); $("sv").onclick = () => { beri("p2"); toast("✨ Karya webmu keren!"); };
  } else if(p === 3){
    buka(h + `<p>Pilih gerakan, atur berapa kali diulang, lalu lihat robot menari!</p><div id="panggung" aria-live="polite">🤖</div><div class="arah" id="gr">${["🙌","👏","💃","🕺","🤸"].map(m => `<button type="button">${m}</button>`).join("")}</div><div id="antrianM" class="slot" style="display:flex;gap:6px;font-size:1.6rem;flex-wrap:wrap"></div><div class="form"><label>Ulangi <select id="ul"><option>1</option><option>2</option><option>3</option></select> kali</label><button class="btn kuning" id="tr" type="button">Menari! 🎶</button><button class="btn garis" id="hp" type="button">Hapus</button></div>`);
    let q = [], jalan = false; const gambar = () => $("antrianM").textContent = q.join(" ");
    document.querySelectorAll("#gr button").forEach(b => b.onclick = () => { if(!jalan && q.length < 8){ q.push(b.textContent); gambar(); } });
    $("hp").onclick = () => { if(!jalan){ q = []; gambar(); } };
    $("tr").onclick = async () => {
      if(jalan || !q.length) return; jalan = true; const u = +$("ul").value;
      for(let i = 0; i < u; i++) for(const m of q){ if(mod.hidden) return; const e = $("panggung"); e.textContent = "🤖" + m; e.classList.remove("joget"); void e.offsetWidth; e.classList.add("joget"); await new Promise(r => setTimeout(r, kurang ? 80 : 550)); }
      jalan = false; $("panggung").textContent = "🤖🎉"; beri("p3");
    };
  } else {
    const nada = [["Do",261.63],["Re",293.66],["Mi",329.63],["Fa",349.23],["Sol",392],["La",440],["Si",493.88],["Do",523.25]]; let ac, tekan = 0;
    buka(h + `<p>Tekan tuts, atau pakai keyboard: A S D F G H J K.</p><div class="tuts">${nada.map((n,i) => `<button type="button" data-i="${i}">${n[0]}</button>`).join("")}</div><p id="hasil" class="cer" aria-live="polite"></p>`);
    const main = i => {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const o = ac.createOscillator(), g = ac.createGain();
      o.type = "triangle"; o.frequency.value = nada[i][1]; g.gain.setValueAtTime(.3, ac.currentTime); g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + .9);
      o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + .9);
      const b = mb.querySelectorAll(".tuts button")[i]; b.classList.add("on"); setTimeout(() => b.classList.remove("on"), 180);
      if(++tekan === 5) { $("hasil").textContent = "🎶 Merdu sekali!"; beri("p4"); }
    };
    mb.querySelectorAll(".tuts button").forEach(b => b.onclick = () => main(+b.dataset.i));
    kb = e => { const i = "asdfghjk".indexOf(e.key.toLowerCase()); if(i > -1 && !e.repeat) main(i); };
  }
}
/* ===== Teman ===== */
const tips = ["Nova: komputer menjalankan perintah satu per satu, berurutan!","Ziggy: algoritma itu resep langkah-langkah yang jelas.","Luna: bug adalah kesalahan di program. Mencarinya seru, lho!","Orbit: pola yang berulang membantu kita menulis kode lebih singkat.","Comet: perulangan membuat kode pendek tapi kerjanya banyak."];
document.querySelectorAll(".krew div").forEach((d,i) => { d.tabIndex = 0; d.onclick = () => toast(tips[i]); d.onkeydown = e => { if(e.key === "Enter") toast(tips[i]); }; });
/* muncul saat scroll */
const rev = document.querySelectorAll(".rev");
if(kurang || !("IntersectionObserver" in window)) rev.forEach(e => e.classList.add("in"));
else { const io = new IntersectionObserver(es => es.forEach(x => { if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target); } }), {threshold:.12}); rev.forEach(e => io.observe(e)); }

/* ===== Animasi tambahan ===== */
(function(){
  const bar = document.createElement("div"); bar.id = "bar"; bar.setAttribute("aria-hidden", "true"); document.body.appendChild(bar);
  const atas = document.createElement("button"); atas.id = "atas"; atas.type = "button"; atas.textContent = "↑"; atas.setAttribute("aria-label", "Kembali ke atas"); document.body.appendChild(atas);
  atas.onclick = () => scrollTo({top:0, behavior:"smooth"});
  addEventListener("scroll", () => { const h = document.documentElement.scrollHeight - innerHeight; bar.style.width = (h > 0 ? scrollY/h*100 : 0) + "%"; atas.classList.toggle("tampil", scrollY > 500); }, {passive:true});
  /* teks mengetik */
  const kata = ["algoritma","perulangan","debugging","logika","membuat web","bikin game"], el = $("kata"); let ki = 0, ci = 0, hapus = false;
  function ketik(){
    const k = kata[ki]; ci += hapus ? -1 : 1; el.textContent = k.slice(0, ci); let jeda = hapus ? 40 : 90;
    if(!hapus && ci === k.length){ hapus = true; jeda = 1400; } else if(hapus && ci === 0){ hapus = false; ki = (ki+1) % kata.length; jeda = 350; }
    setTimeout(ketik, jeda);
  }
  if(kurang){ el.textContent = kata[0]; return; }
  ketik();
  /* meteor */
  for(let n = 0; n < 4; n++){ const m = document.createElement("i"); m.className = "meteor"; m.style.left = (30 + Math.random()*70) + "vw"; m.style.animationDelay = (n*2.3 + Math.random()*3) + "s"; m.style.animationDuration = (3 + Math.random()*2) + "s"; document.body.appendChild(m); }
  if(matchMedia("(pointer:fine)").matches){
    /* jejak kilau */
    let t = 0;
    document.addEventListener("mousemove", e => { const w = Date.now(); if(w - t < 70) return; t = w; const j = document.createElement("i"); j.className = "jejak"; j.textContent = "✦"; j.style.left = e.clientX + "px"; j.style.top = e.clientY + "px"; j.style.color = ["#35e0ff","#ff4d9d","#ffd23f"][Math.floor(Math.random()*3)]; document.body.appendChild(j); setTimeout(() => j.remove(), 800); });
    /* kartu miring 3D */
    document.querySelectorAll(".kartu,.krew div").forEach(k => {
      k.addEventListener("mousemove", e => { const b = k.getBoundingClientRect(), x = (e.clientX-b.left)/b.width - .5, y = (e.clientY-b.top)/b.height - .5; k.style.transform = `perspective(500px) rotateY(${x*14}deg) rotateX(${-y*14}deg) translateY(-6px)`; });
      k.addEventListener("mouseleave", () => k.style.transform = "");
    });
  }
})();

