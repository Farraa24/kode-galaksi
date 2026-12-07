const $ = id => document.getElementById(id), kurang = matchMedia("(prefers-reduced-motion: reduce)").matches;
/* kartu */
const data = {
 r1:[["🚀","Urutan Roket","Algoritma","#5b3df5","#2a1b8f"],["🪐","Loop Planet","Perulangan","#e0457b","#7a1fa2"],["👽","Pola Alien","Pola","#19b36b","#0b6b7a"],["🐞","Cari Si Bug","Debugging","#ff8a3d","#c2255c"],["🧩","Blok Ajaib","Logika","#2f80ed","#5b3df5"],["💡","Biner Ajaib","Biner","#8b5cf6","#1e1b4b"],["🃏","Memori Kartu","Ingatan","#0ea5a4","#1e3a8a"],["🌈","Simon Galaksi","Urutan","#ec4899","#4c1d95"],["🎯","Tebak Angka","Pencarian","#f97316","#7c2d12"],["⚙️","Mesin Fungsi","Fungsi","#22c55e","#14532d"]],
 r2:[["🧭","Apa itu Algoritma?","5 menit","#1f6feb","#12307a"],["📦","Variabel: Kotak Harta","6 menit","#c026d3","#4c1d95"],["🔁","Perulangan Tanpa Capek","7 menit","#0ea5a4","#134e8a"],["🔀","Jika-Maka: Pilih Jalan","6 menit","#f43f5e","#7c2d92"],["🧰","Fungsi: Jurus Andalan","8 menit","#f59e0b","#b91c1c"],["🔢","Biner: Bahasa Komputer","6 menit","#7c3aed","#1e1b4b"],["🎒","Daftar: Tas Ajaib","7 menit","#0891b2","#1e3a8a"],["🔍","Debugging: Detektif Bug","6 menit","#e11d48","#4c1d95"],["⚖️","Logika DAN & ATAU","7 menit","#65a30d","#134e4a"],["🔎","Mencari dengan Cepat","7 menit","#ea580c","#7c2d12"]],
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
const level = [[".....", "..*..", "..#..", ".....", "..R.."], ["..#.*", "..#..", "..#..", ".....", "R...."], ["R.#.*", ".##..", ".....", ".#.#.", "....."], ["R....", ".....", ".....", "#.#..", "##..*"], ["..#*.", "##.#.", ".....", "R....", "...#."], [".#...", "....#", "..#..", "..##.", "R.#.*"], ["#....", "*.#..", ".##..", "#.#.#", ".R..."], [".#..R", "*.#..", "#.#..", "#.#.#", "....#"], ["....#", ".##..", "...#*", "...##", ".#R##"], ["##...", "##.#.", "...#.", ".###.", "*#.R."]];
let maxRobot = 0; try{ maxRobot = +localStorage.getItem("kg_robot") || 0; }catch(e){}
function pickerRobot(){
  let w = $("lvbtn"); if(!w){ w = document.createElement("div"); w.id = "lvbtn"; w.className = "lvbtn"; $("lv").parentElement.after(w); }
  w.innerHTML = level.map((_, i) => `<button class="lvb ${i === lv ? "on" : ""}" type="button" data-l="${i}" ${i > maxRobot ? "disabled" : ""} aria-label="Level ${i+1}">${i < maxRobot ? "⭐" : i > maxRobot ? "🔒" : i+1}</button>`).join("");
  w.querySelectorAll(".lvb").forEach(b => b.onclick = () => { if(!jalanAktif){ lv = +b.dataset.l; muat(); } });
}
let lv = 0, peta, pos, awal, q = [], jalanAktif = false, selesai = [];
const arah = {U:[-1,0,"⬆️"],D:[1,0,"⬇️"],L:[0,-1,"⬅️"],R:[0,1,"➡️"]};
function muat(){
  peta = level[lv].map(r => r.split("")); q = []; jalanAktif = false;
  for(let r = 0; r < 5; r++) for(let c = 0; c < 5; c++) if(peta[r][c] === "R"){ awal = [r,c]; peta[r][c] = "."; }
  pos = awal.slice(); $("lv").textContent = "Level " + (lv+1) + " dari " + level.length; $("pesan").textContent = ""; $("lanjut").hidden = true; gambar(); pickerRobot();
}
function gambar(){
  $("grid").innerHTML = peta.map((row,r) => row.map((s,c) => `<div class="${pos[0]===r&&pos[1]===c?"ada":""}">${pos[0]===r&&pos[1]===c?"🤖":s==="#"?"🪨":s==="*"?"⭐":""}</div>`).join("")).join("");
  $("antrian").innerHTML = q.map(tampilToken).join("");
}
document.querySelectorAll(".arah button").forEach(b => b.onclick = () => { if(jalanAktif || q.length >= 20) return; q.push(b.dataset.d); gambar(); });
$("hapus").onclick = () => { if(!jalanAktif){ q = []; pos = awal.slice(); $("pesan").textContent = ""; gambar(); } };
$("lanjut").onclick = () => { lv = (lv + 1) % level.length; muat(); };
$("jalan").onclick = async () => {
  if(jalanAktif || !q.length) return; jalanAktif = true; pos = awal.slice(); gambar(); const daftar = ratakan(q);
  for(const d of daftar){
    await new Promise(r => setTimeout(r, kurang ? 50 : 420));
    const n = [pos[0] + arah[d][0], pos[1] + arah[d][1]];
    if(n[0] < 0 || n[0] > 4 || n[1] < 0 || n[1] > 4 || peta[n[0]][n[1]] === "#"){ Suara.tabrak(); $("pesan").textContent = "💥 Ups, robot menabrak! Perbaiki urutannya (cari bug-nya) lalu coba lagi."; pos = awal.slice(); jalanAktif = false; gambar(); return; }
    pos = n; gambar(); Suara.blip();
    if(peta[n[0]][n[1]] === "*"){ selesai[lv] = true; if(lv + 1 > maxRobot) tambahXP(20 + (q.some(t => t[0] === "[") ? 10 : 0)); maxRobot = Math.max(maxRobot, lv + 1); try{ localStorage.setItem("kg_robot", maxRobot); }catch(e){} pickerRobot(); $("pesan").textContent = "🎉 Berhasil! Robot sampai di bintang dengan " + daftar.length + " langkah." + (q.some(t => t[0] === "[") ? " Kamu memakai perulangan 🔁, keren!" : ""); $("lanjut").hidden = false; jalanAktif = false; konfeti(); Suara.fanfare();
      if(lv >= 4) beri("robot"); return; }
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
  if(lenc.includes(id)) return; lenc.push(id); tambahXP(id === "ujian" ? 100 : 50);
  try{ localStorage.setItem("kg_lenc", JSON.stringify(lenc)); }catch(e){}
  tampilLenc(); konfeti(); Suara.fanfare(); toast(lenc.length === 5 ? "🏆 Tantangan mingguan selesai!" : "🏅 Lencana baru: " + semua.find(x => x[0] === id)[2]);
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
 {c:"Luna sering membuat ramuan yang sama, jadi dia memberi nama pada jurusnya.", i:"Fungsi adalah kumpulan perintah yang diberi nama dan bisa dipakai berkali-kali.", k:"fungsi lompat():\n  tekuk lutut\n  melompat\n\nlompat()\nlompat()", q:["Berapa kali Luna melompat?",["1","2","3"],1]},
 {c:"Ziggy bilang komputer cuma punya dua lampu: mati dan nyala.", i:"Komputer memakai angka biner: hanya 0 (mati) dan 1 (nyala). Dengan banyak lampu, komputer bisa menyimpan angka, huruf, bahkan gambar.", k:"💡 = 1, 🌑 = 0\n🌑💡💡 = 011 = 3\n💡🌑💡 = 101 = 5", q:["Berapa nilai 💡🌑🌑 (biner 100)?",["1","2","4"],2]},
 {c:"Nova punya tas dengan kantong bernomor. Nomor kantongnya dimulai dari 0!", i:"Daftar (array) menyimpan banyak nilai dalam satu nama. Setiap isi punya nomor urut yang dimulai dari 0.", k:"buah = [\"apel\", \"jeruk\", \"mangga\"]\nbuah[0] -> apel\nbuah[2] -> mangga", q:["Apa isi buah[1]?",["apel","mangga","jeruk"],2]},
 {c:"Luna sang detektif menemukan program yang hasilnya aneh. Pasti ada bug!", i:"Debugging adalah mencari dan memperbaiki kesalahan (bug). Baca kode pelan-pelan, uji bagian kecil, lalu perbaiki satu per satu.", k:"ulangi 3 kali:\n  tepuk\n# Maunya 5 tepukan!\n# Perbaikan: ulangi 5 kali", q:["Apa langkah yang bagus saat menemukan bug?",["Hapus semua kode","Marah ke komputer","Baca kode dan cari bagian yang salah"],2]},
 {c:"Orbit sedang memilih pakaian. Kadang syaratnya harus lengkap, kadang cukup salah satu.", i:"DAN berarti semua syarat harus benar. ATAU berarti cukup salah satu syarat yang benar.", k:"jika cerah DAN libur:\n  ke taman\njika hujan ATAU dingin:\n  pakai jaket", q:["Hari cerah tapi tidak libur. Apakah ke taman?",["Ya","Tidak","Mungkin"],1]},
 {c:"Comet menebak angka 1 sampai 100. Daripada mulai dari 1, dia mulai dari tengah!", i:"Mencari dengan membagi dua: tebak angka di tengah, lalu buang separuh yang pasti salah. Cara ini jauh lebih cepat.", k:"tebak 50 -> terlalu besar\n(sisa 1 sampai 49)\ntebak 25 -> terlalu kecil\n(sisa 26 sampai 49)", q:["Angka 1 sampai 100, tebakan pertama terbaik?",["1","100","50"],2]}];
function materiBuka(i){
  const m = materi[i], c = data.r2[i];
  buka(`<h2>${c[0]} ${c[1]}</h2><p class="cer">${m.c}</p><p>${m.i}</p><pre>${m.k}</pre><h3>Kuis kilat</h3><p>${m.q[0]}</p><div class="opsi">${m.q[1].map((o,j) => `<button class="op" type="button" data-j="${j}">${o}</button>`).join("")}</div><p id="hasil" aria-live="polite"></p>`);
  mb.querySelectorAll(".op").forEach(b => b.onclick = () => {
    if(+b.dataset.j === m.q[2]){ b.classList.add("benar"); Suara.benar(); $("hasil").textContent = "🎉 Benar! Kamu dapat lencana."; beri("m"+i); }
    else { b.classList.add("salah"); Suara.salah(); $("hasil").textContent = "Hampir! Baca lagi, lalu pilih jawaban lain."; }
  });
}
/* ===== Game ===== */
const game = [
 {u:1, r:[["Urutkan peluncuran roket 🚀",["Isi bahan bakar","Pasang sabuk pengaman","Hitung mundur","Meluncur!"]],["Urutkan cara cuci tangan 🧼",["Basahi tangan","Beri sabun","Gosok 20 detik","Bilas dan keringkan"]],["Urutkan cara menanam bunga 🌱",["Siapkan tanah","Tanam biji","Siram air","Bunga tumbuh"]]]},
 {r:[["Robot harus maju 4 kali. Kode mana yang paling ringkas?",["ulangi 4 kali: maju","maju, maju, maju, maju","ulangi 2 kali: maju"]],["Kita mau menggambar ⭐⭐⭐. Kode terbaik?",["ulangi 3 kali: gambar ⭐","gambar ⭐ sekali","ulangi 3 kali: gambar 🌙"]],["ulangi 3 kali: tepuk. Berapa tepukan?",["3","1","6"]],["ulangi 2 kali: (lompat, putar). Berapa gerakan semuanya?",["4","2","3"]]]},
 {r:[["👽🤖👽🤖👽 ... apa selanjutnya?",["🤖","👽","🚀"]],["🔴🔴🔵🔴🔴🔵🔴🔴 ... apa selanjutnya?",["🔵","🔴","🟢"]],["1, 2, 3, 4, ... apa selanjutnya?",["5","6","3"]],["⭐🌙🌙⭐🌙🌙⭐ ... apa selanjutnya?",["🌙","⭐","🪐"]]]},
 {r:[["Menyikat gigi: 1) Bilas mulut 2) Pakai pasta gigi 3) Sikat gigi. Mana bug-nya?",["Langkah 1 harusnya di akhir","Langkah 2","Tidak ada bug"]],["ulangi 3 kali: tepuk. Kita mau 5 tepukan. Bug-nya?",["Angka 3 harusnya 5","Kata tepuk","Tidak ada bug"]],["jika hujan: bawa kipas. Seharusnya?",["bawa payung","bawa sepeda","Tidak ada bug"]],["umur = 10; umur = umur - 1 (maksudnya bertambah setahun). Bug-nya?",["Harusnya umur + 1","Harusnya umur * 0","Tidak ada bug"]]]},
 {r:[["jika hujan → bawa payung. Hari ini hujan. Bawa apa?",["Payung","Topi pantai","Kacamata renang"]],["jika lapar → makan. Orbit tidak lapar. Apa yang terjadi?",["Orbit tidak makan","Orbit makan","Orbit tidur"]],["jika angka > 5 → ⭐, jika tidak → 🌙. Angkanya 8. Hasilnya?",["⭐","🌙","🚀"]],["jika cerah DAN libur → ke taman. Hari ini cerah tapi tidak libur. Hasilnya?",["Tidak ke taman","Ke taman","Belajar di taman"]]]}];
const rnd = (a, b) => a + Math.floor(Math.random()*(b - a + 1)), pil = a => a[Math.floor(Math.random()*a.length)];
function opsiAngka(n){ const s = [String(n)]; let d = 1; while(s.length < 3){ const x = n + (Math.random() < .5 ? -d : d); if(x >= 0 && !s.includes(String(x))) s.push(String(x)); d++; } return s; }
const POLA = ["👽","🤖","🚀","⭐","🌙","🪐","☄️"];
game[1] = {lv:5, gen: L => Array.from({length:4}, () => {
  if(L <= 2){ const n = rnd(2, 3 + L), a = rnd(1, 2 + L); return [`ulangi ${n} kali: (${a} langkah). Berapa total langkah?`, opsiAngka(n*a)]; }
  const n = rnd(2, 3 + (L > 3 ? 1 : 0)), m = rnd(2, 4), x = L >= 4 ? 1 : 0;
  return [`ulangi ${n} kali: (ulangi ${m} kali: tepuk${x ? ", lalu lompat 1 kali" : ""}). Berapa total gerakan?`, opsiAngka(n*(m + x))]; })};
game[2] = {lv:5, gen: L => Array.from({length:4}, () => {
  if(L >= 4){ const a = rnd(1, 5), k = rnd(2, 5), k2 = L === 5 ? rnd(1, 4) : k; const s = [a]; for(let i = 1; i < 6; i++) s.push(s[i-1] + (i % 2 ? k : k2));
    return [s.slice(0, 5).join(", ") + ", ... apa selanjutnya?", opsiAngka(s[5])]; }
  const e = acak(POLA.slice()), unit = L === 1 ? [e[0], e[1]] : L === 2 ? [e[0], e[0], e[1]] : [e[0], e[1], e[2]], seq = []; for(let i = 0; i < 7; i++) seq.push(unit[i % unit.length]);
  const jwb = seq.pop(); return [seq.join(" ") + " ... apa selanjutnya?", [jwb, ...e.filter(x => x !== jwb).slice(0, 2)]]; })};
game[5] = {lv:5, gen: L => Array.from({length:4}, () => { const bits = L + 1, n = rnd(1, 2**bits - 1), bin = n.toString(2).padStart(bits, "0");
  return [`Nilai tiap lampu: ${Array.from({length:bits}, (_, i) => 2**(bits-1-i)).join(", ")}. Lampu menyala (💡) dihitung, yang mati (🌑) tidak. Lampu: ${bin.split("").map(c => c === "1" ? "💡" : "🌑").join(" ")}. Berapa jumlahnya?`, opsiAngka(n)]; })};
game[9] = {lv:5, gen: L => Array.from({length:4}, () => { const a = L === 1 ? 1 : L === 2 ? rnd(2, 3) : L === 3 ? 2 : L === 4 ? 3 : rnd(2, 4), b = L === 2 ? 0 : L === 5 ? -rnd(1, 3) : rnd(1, 4), f = x => a*x + b, x1 = rnd(2, 3), x2 = x1 + rnd(1, 3), x3 = x2 + rnd(2, 5);
  return [`🤖 Mesin ajaib! Masuk ${x1} → keluar ${f(x1)}. Masuk ${x2} → keluar ${f(x2)}. Kalau masuk ${x3}, keluar berapa?`, opsiAngka(f(x3))]; })};
game[6] = {lv:5, tipe: (g, L) => memori(g, L)}; game[7] = {lv:5, tipe: (g, L) => simon(g, L)}; game[8] = {lv:5, tipe: (g, L) => tebak(g, L)};
let kemajuan = {}; try{ kemajuan = JSON.parse(localStorage.getItem("kg_lv") || "{}"); }catch(e){}
function pilihLevel(g, jumlah, mulai){
  const m = kemajuan[g] || 0;
  buka(`<h2>${data.r1[g][0]} ${data.r1[g][1]}</h2><p>Pilih levelmu. Lulus satu level untuk membuka level berikutnya!</p><div class="lvgrid">${Array.from({length:jumlah}, (_, i) => `<button class="lvb" type="button" data-l="${i+1}" ${i > m ? "disabled" : ""} aria-label="Level ${i+1}">${i < m ? "⭐" : i > m ? "🔒" : ""}<b>${i+1}</b></button>`).join("")}</div>`);
  mb.querySelectorAll(".lvb").forEach(b => b.onclick = () => mulai(+b.dataset.l));
}
function lulusLevel(g, l){ if(l > (kemajuan[g] || 0)) tambahXP(30); kemajuan[g] = Math.max(kemajuan[g] || 0, l); try{ localStorage.setItem("kg_lv", JSON.stringify(kemajuan)); }catch(e){} if(l >= 3) beri("g" + g); }
const tunggu = ms => new Promise(r => setTimeout(r, ms));
function lanjutBtn(g, L, fn){ return L < 5 ? '<button class="btn kuning" id="nxt" type="button">Level berikutnya ➜</button>' : ""; }
function memori(g, L){
  const n = [2,3,4,6,8][L-1], kartu = acak(acak(["🚀","🪐","👽","🤖","⭐","🌙","☄️","🛸"]).slice(0, n).flatMap(x => [x, x])); let satu = null, kunci = false, ketemu = 0, langkah = 0;
  buka(`<h2>🃏 Memori Kartu · Level ${L}</h2><p class="cer">Temukan semua pasangan! Langkah: <b id="lg">0</b></p><div class="memo">${kartu.map((k, i) => `<button class="mk" type="button" data-i="${i}" aria-label="Kartu ${i+1}">❓</button>`).join("")}</div><p id="hasil" aria-live="polite"></p>`);
  mb.querySelectorAll(".mk").forEach(b => b.onclick = () => {
    if(kunci || b.classList.contains("buka")) return; b.textContent = kartu[b.dataset.i]; b.classList.add("buka"); Suara.ding();
    if(!satu){ satu = b; return; } langkah++; $("lg").textContent = langkah;
    if(satu.textContent === b.textContent){ satu.classList.add("cocok"); b.classList.add("cocok"); satu = null; ketemu++;
      if(ketemu === n){ lulusLevel(g, L); Suara.fanfare(); $("hasil").innerHTML = `🎉 Selesai dalam ${langkah} langkah! ${lanjutBtn(g, L)}`; if($("nxt")) $("nxt").onclick = () => memori(g, L + 1); } }
    else { kunci = true; const p = satu; satu = null; setTimeout(() => { p.textContent = b.textContent = "❓"; p.classList.remove("buka"); b.classList.remove("buka"); kunci = false; }, 800); }
  });
}
function simon(g, L){
  const warna = ["#ff4d6d","#35e0ff","#ffd23f","#6ee7b7"], nt = [60,64,67,72], len = 2 + L; let urut = [], idx = 0, kunci = true;
  buka(`<h2>🌈 Simon Galaksi · Level ${L}</h2><p class="cer">Lihat urutan lampu, lalu ulangi persis sama! (${len} lampu)</p><div class="simon">${warna.map((w, i) => `<button class="sm" type="button" style="--w:${w}" aria-label="Warna ${i+1}"></button>`).join("")}</div><p id="hasil" aria-live="polite">Tekan Mulai.</p><button class="btn kuning" id="mulai" type="button">Mulai ▶</button>`);
  const pads = [...mb.querySelectorAll(".sm")];
  const kedip = async i => { pads[i].classList.add("on"); Suara.bunyiNada(nt[i]); await tunggu(kurang ? 120 : 380); pads[i].classList.remove("on"); await tunggu(120); };
  $("mulai").onclick = async () => { urut = Array.from({length:len}, () => rnd(0, 3)); idx = 0; kunci = true; $("hasil").textContent = "Perhatikan..."; await tunggu(500); for(const i of urut){ if(mod.hidden) return; await kedip(i); } kunci = false; $("hasil").textContent = "Giliranmu!"; };
  pads.forEach((p, i) => p.onclick = () => { if(kunci) return; kedip(i);
    if(i !== urut[idx]){ kunci = true; Suara.salah(); $("hasil").textContent = "Ups, urutannya salah! Tekan Mulai untuk coba lagi."; return; }
    if(++idx === len){ kunci = true; lulusLevel(g, L); Suara.fanfare(); $("hasil").innerHTML = `🎉 Hebat! ${lanjutBtn(g, L)}`; if($("nxt")) $("nxt").onclick = () => simon(g, L + 1); } });
}
function tebak(g, L){
  const N = [10,30,100,500,1000][L-1], maks = Math.ceil(Math.log2(N)) + 1, rahasia = rnd(1, N); let sisa = maks, lo = 1, hi = N;
  buka(`<h2>🎯 Tebak Angka · Level ${L}</h2><p>Aku memikirkan angka dari 1 sampai <b>${N}</b>. Kamu punya <b id="sisa">${maks}</b> tebakan. Tips: tebak angka di tengah!</p><div class="form"><input id="tb" type="number" min="1" max="${N}" aria-label="Tebakanmu"><button class="btn kuning" id="ok" type="button">Tebak</button></div><p id="hasil" class="cer" aria-live="polite"></p>`);
  $("tb").onkeydown = e => { if(e.key === "Enter") $("ok").click(); };
  $("ok").onclick = () => {
    const x = +$("tb").value; if(!x || sisa <= 0 || $("nxt")) return; sisa--; $("sisa").textContent = sisa;
    if(x === rahasia){ lulusLevel(g, L); Suara.fanfare(); $("hasil").innerHTML = `🎉 Benar! Angkanya ${rahasia}. ${lanjutBtn(g, L)}`; if($("nxt")) $("nxt").onclick = () => tebak(g, L + 1); return; }
    Suara.salah(); if(x < rahasia) lo = Math.max(lo, x + 1); else hi = Math.min(hi, x - 1);
    $("hasil").textContent = (x < rahasia ? "⬆️ Terlalu kecil. " : "⬇️ Terlalu besar. ") + "Angkanya antara " + lo + " dan " + hi + "." + (sisa === 0 ? " Kesempatan habis, angkanya " + rahasia + ". Tutup lalu coba lagi!" : "");
  };
}
function gameBuka(g, L){
  const G0 = game[g];
  if(G0.lv && !L) return pilihLevel(g, G0.lv, l => gameBuka(g, l));
  if(G0.tipe) return G0.tipe(g, L);
  const G = G0.gen ? {u:0, r:G0.gen(L)} : G0, n = G.r.length; let r = 0, benar = 0, salah = false;
  function ronde(){
    const [p, o] = G.r[r], opsi = acak(o.slice()); salah = false;
    buka(`<h2>${data.r1[g][0]} ${data.r1[g][1]}</h2><p class="cer">${L ? "Level " + L + " · " : ""}Ronde ${r+1} dari ${n}</p><p>${p}</p>${G.u ? '<div class="slot" id="slot" aria-live="polite"></div>' : ""}<div class="opsi">${opsi.map(x => `<button class="op" type="button">${x}</button>`).join("")}</div><p id="hasil" aria-live="polite"></p>`);
    let idx = 0;
    mb.querySelectorAll(".op").forEach(b => b.onclick = () => {
      const ok = G.u ? b.textContent === o[idx] : b.textContent === o[0];
      if(!ok){ salah = true; b.classList.add("salah"); Suara.salah(); if(G.u) setTimeout(() => b.classList.remove("salah"), 600); $("hasil").textContent = G.u ? "Bukan itu dulu, coba lagi!" : "Hampir! Coba pilihan lain."; return; }
      b.classList.add("benar"); b.disabled = true; (G.u && idx + 1 < o.length) ? Suara.ding() : Suara.benar();
      if(G.u){ $("slot").insertAdjacentHTML("beforeend", `<span>${idx+1}. ${b.textContent}</span>`); idx++; if(idx < o.length) return; }
      else mb.querySelectorAll(".op").forEach(x => x.disabled = true);
      if(!salah) benar++; $("hasil").textContent = "✅ Tepat!"; setTimeout(() => { r++; r < n ? ronde() : akhir(); }, 800);
    });
  }
  function akhir(){
    const lulus = benar * 5 >= n * 3; if(lulus){ if(G0.lv) lulusLevel(g, L); else beri("g"+g); }
    buka(`<h2>${data.r1[g][0]} Selesai!</h2><p class="cer">Skor: ${benar} dari ${n} benar di percobaan pertama.</p><p>${lulus ? "🎉 Hebat! Lencana game ini jadi milikmu." : "Sedikit lagi! Coba main sekali lagi untuk dapat lencana."}</p>${G0.lv && lulus && L < G0.lv ? '<button class="btn kuning" id="nxt" type="button">Level berikutnya ➜</button> ' : ""}<button class="btn garis" id="ulang" type="button">Main lagi 🔄</button>`);
    $("ulang").onclick = () => gameBuka(g, L); if($("nxt")) $("nxt").onclick = () => gameBuka(g, L + 1);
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
      for(let i = 0; i < u; i++) for(const m of q){ if(mod.hidden) return; const e = $("panggung"); e.textContent = "🤖" + m; Suara.ding(); e.classList.remove("joget"); void e.offsetWidth; e.classList.add("joget"); await new Promise(r => setTimeout(r, kurang ? 80 : 550)); }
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
document.querySelectorAll(".krew div").forEach((d,i) => { d.tabIndex = 0; d.onclick = () => { Suara.ding(); gerakKrew(d, tips[i]); }; d.onkeydown = e => { if(e.key === "Enter") gerakKrew(d, tips[i]); }; });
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



/* ===== Suara & musik latar (Web Audio, tanpa file) ===== */
function efek(k){
  const el = !mod.hidden ? document.querySelector(".mbox") : document.querySelector(".misi"); if(!el) return;
  el.classList.remove("fx-benar","fx-salah"); void el.offsetWidth; el.classList.add("fx-" + k); setTimeout(() => el.classList.remove("fx-" + k), 700);
}
function naikEmoji(set){
  if(kurang) return;
  for(let n = 0; n < 8; n++){ const e = document.createElement("i"); e.className = "emo"; e.textContent = set[n % set.length]; e.style.left = (10 + Math.random()*80) + "vw"; e.style.animationDelay = Math.random()*.4 + "s"; document.body.appendChild(e); setTimeout(() => e.remove(), 2400); }
}
const Suara = (() => {
  let ac, fx, mus, nyala = true, timer = null, langkah = 0, nextT = 0;
  try{ nyala = localStorage.getItem("kg_suara") !== "off"; }catch(e){}
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  function ctx(){
    if(!ac){ ac = new (window.AudioContext || window.webkitAudioContext)(); const m = ac.createGain(); m.connect(ac.destination);
      fx = ac.createGain(); fx.gain.value = .6; fx.connect(m); mus = ac.createGain(); mus.gain.value = 0; mus.connect(m); }
    if(ac.state === "suspended") ac.resume(); return ac;
  }
  function nada(f, t, d, o = {}){
    const osc = ac.createOscillator(), g = ac.createGain(); osc.type = o.tipe || "triangle"; osc.frequency.setValueAtTime(f, t);
    if(o.geser) osc.frequency.exponentialRampToValueAtTime(o.geser, t + d);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(o.v || .3, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    osc.connect(g); g.connect(o.ke || fx); osc.start(t); osc.stop(t + d + .05);
  }
  const AK = [[48,[60,64,67,72]],[45,[57,60,64,69]],[41,[53,57,60,65]],[43,[55,59,62,67]]];
  const MA = [[76,0,72,0,79,0,76,0],[76,0,72,0,69,0,72,0],[72,0,69,0,72,0,76,0],[74,0,79,0,74,0,67,0]];
  const MB = [[79,0,76,0,72,0,76,0],[69,0,72,0,76,0,72,0],[77,0,76,0,72,0,69,0],[74,0,76,0,79,0,0,0]], AP = [0,1,2,3,2,1,2,3];
  function bunyi(s, t){
    const b = Math.floor(s / 8), p = s % 8, [bas, ak] = AK[b % 4], mel = (b < 4 ? MA : MB)[b % 4][p];
    if(p % 4 === 0) nada(hz(bas), t, .6, {tipe:"sine", v:.55, ke:mus});
    nada(hz(ak[AP[p]]), t, .3, {tipe:"sine", v:.22, ke:mus});
    if(mel) nada(hz(mel), t, .5, {v:.3, ke:mus});
  }
  function jadwal(){ while(nextT < ac.currentTime + .4){ bunyi(langkah, nextT); nextT += .3; langkah = (langkah + 1) % 64; } }
  function musikMulai(){ if(!nyala) return; ctx(); if(timer) return; langkah = 0; nextT = ac.currentTime + .1; mus.gain.setTargetAtTime(.13, ac.currentTime, .3); timer = setInterval(jadwal, 100); jadwal(); }
  function musikBerhenti(){ if(!timer) return; clearInterval(timer); timer = null; mus.gain.setTargetAtTime(0, ac.currentTime, .15); }
  function hore(t){ if("speechSynthesis" in window){ try{ speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = "id-ID"; u.pitch = 1.6; u.rate = 1.05; speechSynthesis.speak(u); }catch(e){} } }
  const S = {
    benar(){ efek("benar"); naikEmoji(["⭐","🎉","✨","💖"]); if(!nyala) return; ctx(); const t = ac.currentTime; [72,76,79,84].forEach((m,i) => nada(hz(m), t + i*.09, .25, {v:.32})); nada(hz(96), t + .4, .4, {tipe:"sine", v:.15}); hore("Horeee!"); },
    salah(){ efek("salah"); if(!nyala) return; ctx(); const t = ac.currentTime; nada(220, t, .28, {tipe:"sawtooth", v:.2, geser:150}); nada(150, t + .25, .4, {tipe:"sawtooth", v:.2, geser:80}); },
    tabrak(){ efek("salah"); if(!nyala) return; ctx(); nada(130, ac.currentTime, .35, {tipe:"sawtooth", v:.22, geser:45}); },
    fanfare(){ naikEmoji(["🏆","🎉","⭐","🚀"]); if(!nyala) return; ctx(); const t = ac.currentTime; [72,72,72,76,79,84].forEach((m,i) => nada(hz(m), t + i*.12, i === 5 ? .6 : .15, {v:.3})); hore("Hore! Hebat!"); },
    ding(){ if(!nyala) return; ctx(); nada(hz(84), ac.currentTime, .15, {tipe:"sine", v:.2}); },
    blip(){ if(!nyala) return; ctx(); nada(hz(67), ac.currentTime, .06, {tipe:"square", v:.07}); },
    klik(){ if(!nyala) return; ctx(); nada(hz(79), ac.currentTime, .07, {tipe:"square", v:.05}); },
    bunyiNada(m){ if(!nyala) return; ctx(); nada(hz(m), ac.currentTime, .35, {v:.35}); }
  };
  /* tombol suara + ajakan */
  const tb = document.createElement("button"); tb.id = "suara"; tb.type = "button"; tb.innerHTML = '<span class="eq" aria-hidden="true"><i></i><i></i><i></i></span><b></b>'; document.body.appendChild(tb);
  const sp = document.createElement("div"); sp.id = "spanduk"; sp.textContent = "🎵 Klik di mana saja untuk menyalakan musik"; sp.hidden = !nyala; document.body.appendChild(sp);
  function ui(){ tb.classList.toggle("diam", !nyala); tb.querySelector("b").textContent = nyala ? "🔊" : "🔇"; tb.setAttribute("aria-pressed", nyala); tb.setAttribute("aria-label", nyala ? "Matikan musik dan suara" : "Nyalakan musik dan suara"); }
  ui();
  tb.onclick = () => { nyala = !nyala; try{ localStorage.setItem("kg_suara", nyala ? "on" : "off"); }catch(e){} sp.hidden = true; ui(); if(nyala){ musikMulai(); S.ding(); } else { musikBerhenti(); if("speechSynthesis" in window) speechSynthesis.cancel(); } };
  const awal = e => { if(e.target.closest && e.target.closest("#suara")) return; sp.hidden = true; removeEventListener("pointerdown", awal); removeEventListener("keydown", awal); musikMulai(); };
  addEventListener("pointerdown", awal); addEventListener("keydown", awal);
  document.addEventListener("visibilitychange", () => { if(!ac) return; if(document.hidden) ac.suspend(); else if(nyala) ac.resume(); });
  document.addEventListener("click", e => { if(e.target.closest && e.target.closest("a.btn,button.btn,.kartu,.pnl,nav a,.arah button,#tutup")) S.klik(); });
  return S;
})();
/* ledakan kilau saat disentuh */
addEventListener("pointerdown", e => {
  if(kurang) return;
  for(let n = 0; n < 6; n++){ const p = document.createElement("i"), a = Math.PI*2*n/6 + Math.random(); p.className = "burst"; p.textContent = "✦"; p.style.left = e.clientX + "px"; p.style.top = e.clientY + "px";
    p.style.setProperty("--dx", Math.cos(a)*42 + "px"); p.style.setProperty("--dy", Math.sin(a)*42 + "px"); p.style.color = ["#35e0ff","#ff4d9d","#ffd23f"][n % 3]; document.body.appendChild(p); setTimeout(() => p.remove(), 600); }
});


/* ===== Teman bergerak ===== */
function gerakKrew(d, teks){
  const ik = d.querySelector("i"); ik.classList.remove("lompat"); void ik.offsetWidth; ik.classList.add("lompat"); setTimeout(() => ik.classList.remove("lompat"), 750);
  d.querySelectorAll(".gelembung").forEach(x => x.remove());
  const g = document.createElement("span"); g.className = "gelembung"; g.textContent = teks; d.appendChild(g); setTimeout(() => g.remove(), 3400);
}
(function(){
  const kub = document.querySelector(".kubah"); if(kub) kub.innerHTML = "<span>👧</span><span>🧑‍🚀</span><span>👦</span>";
  if(kurang) return;
  /* teman menatap kursor */
  const krew = document.querySelector(".krew");
  if(krew) addEventListener("pointermove", e => {
    const r = krew.getBoundingClientRect(); if(r.bottom < 0 || r.top > innerHeight) return;
    krew.querySelectorAll("i").forEach(ik => { const b = ik.getBoundingClientRect(), dx = e.clientX - (b.left + b.width/2), dy = e.clientY - (b.top + b.height/2), j = Math.hypot(dx, dy) || 1, k = Math.min(1, 260 / j);
      ik.style.translate = (dx / j * 7 * k) + "px " + (dy / j * 7 * k) + "px"; });
  }, {passive:true});
  /* teman melintas, bisa ditangkap */
  let tangkap = 0;
  function lewat(){
    if(document.hidden) return; const e = document.createElement("button"); e.className = "lewat"; e.type = "button"; e.textContent = pil(["👩‍🚀","🤖","👽","🛸","☄️","🚀"]);
    e.setAttribute("aria-label", "Tangkap teman galaksi"); e.style.top = rnd(14, 60) + "vh"; document.body.appendChild(e);
    e.onclick = () => { tangkap++; e.remove(); Suara.ding(); naikEmoji(["✨","⭐"]); toast("✨ Kamu menangkap temanmu! Total: " + tangkap); };
    setTimeout(() => e.remove(), 9500);
  }
  setTimeout(lewat, 4000); setInterval(lewat, 14000);
})();


/* ===== Perulangan di Misi Robot ===== */
function tampilToken(t){ return arah[t] ? arah[t][2] : t === "]" ? "⏹" : "🔁" + t[1] + "×("; }
function ratakan(tok){
  const st = [[]], kal = [], tutup = () => { const b = st.pop(), k = kal.pop(); for(let i = 0; i < k; i++) st[st.length-1].push(...b); };
  for(const t of tok){ if(t[0] === "["){ st.push([]); kal.push(+t[1]); } else if(t === "]"){ if(st.length > 1) tutup(); } else st[st.length-1].push(t); }
  while(st.length > 1) tutup(); return st[0].slice(0, 80);
}
(function(){
  const a = document.querySelector(".misi .arah"); if(!a) return;
  a.insertAdjacentHTML("beforeend", '<button class="lp" type="button" data-d="[2" aria-label="Mulai ulangi 2 kali">🔁2×</button><button class="lp" type="button" data-d="[3" aria-label="Mulai ulangi 3 kali">🔁3×</button><button class="lp" type="button" data-d="]" aria-label="Akhiri perulangan">⏹</button>');
  a.insertAdjacentHTML("afterend", '<p class="petunjuk">🔁 Tekan Ulangi 2× atau 3×, susun perintah yang mau diulang, lalu tekan ⏹ untuk mengakhiri. Lebih hemat perintah!</p>');
  a.querySelectorAll(".lp").forEach(b => b.onclick = () => { if(jalanAktif || q.length >= 20) return; q.push(b.dataset.d); gambar(); });
})();

/* ===== Profil, XP, pangkat ===== */
const PANGKAT = [["Kadet",0,"🥉"],["Letnan",100,"🥈"],["Kapten",300,"🥇"],["Mayor",600,"🎖️"],["Komandan",1000,"👑"]];
let profil = {nama:"", avatar:"👩‍🚀", xp:0, streak:0, hari:""};
try{ Object.assign(profil, JSON.parse(localStorage.getItem("kg_profil") || "{}")); }catch(e){}
const tgl = d => (d || new Date()).toLocaleDateString("en-CA"), esc = t => t.replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function pangkat(){ let i = 0; PANGKAT.forEach((p, k) => { if(profil.xp >= p[1]) i = k; }); return i; }
function simpanProfil(){ try{ localStorage.setItem("kg_profil", JSON.stringify(profil)); }catch(e){} chip(); ringkas(); }
function tambahXP(n){
  const lama = pangkat(), h = tgl();
  if(profil.hari !== h){ profil.streak = profil.hari === tgl(new Date(Date.now() - 864e5)) ? profil.streak + 1 : 1; profil.hari = h; }
  profil.xp += n; simpanProfil(); toast("⚡ +" + n + " XP");
  if(pangkat() > lama) setTimeout(() => { toast("🎖️ Naik pangkat: " + PANGKAT[pangkat()][0] + "!"); Suara.fanfare(); }, 1300);
}
function chip(){
  let c = $("chip"); if(!c){ c = document.createElement("button"); c.id = "chip"; c.type = "button"; c.onclick = bukaProfil; document.querySelector("header .wrap").insertBefore(c, document.querySelector("header .wrap > .btn")); }
  c.textContent = profil.avatar + " " + (profil.nama || "Buat profil") + " · " + PANGKAT[pangkat()][0] + " · " + profil.xp + " XP" + (profil.streak > 1 ? " 🔥" + profil.streak : "");
  c.classList.toggle("baru", !profil.nama);
}
function bukaProfil(){
  const p = pangkat(), nx = PANGKAT[p+1], dari = PANGKAT[p][1], pct = nx ? Math.round((profil.xp - dari) / (nx[1] - dari) * 100) : 100;
  buka(`<h2>${profil.avatar} Profil Astronot</h2><div class="form"><input id="pn" maxlength="14" placeholder="Nama panggilanmu" value="${esc(profil.nama)}" aria-label="Nama panggilan"></div><div class="ava">${["👩‍🚀","🤖","👩‍🔬","👽","🧑‍✈️"].map(a => `<button type="button" class="${a === profil.avatar ? "on" : ""}" data-a="${a}" aria-label="Avatar ${a}">${a}</button>`).join("")}</div><p class="cer">${PANGKAT[p][2]} Pangkat ${PANGKAT[p][0]} · ${profil.xp} XP · 🔥 ${profil.streak} hari berturut-turut</p><div class="progres"><i style="width:${pct}%"></i></div><p>${nx ? (nx[1] - profil.xp) + " XP lagi menuju pangkat " + nx[0] : "Pangkat tertinggi! 👑"}</p><p>🏅 ${lenc.length} dari ${semua.length} lencana</p><div class="aksi"><button class="btn kuning" id="sk" type="button">🎓 Sertifikat</button><button class="btn garis" id="uj" type="button">📝 Ujian Astronot</button></div>`);
  $("pn").oninput = () => { profil.nama = $("pn").value.trim().slice(0, 14); simpanProfil(); };
  mb.querySelectorAll(".ava button").forEach(b => b.onclick = () => { profil.avatar = b.dataset.a; simpanProfil(); bukaProfil(); });
  $("sk").onclick = sertifikat; $("uj").onclick = ujian;
}
function sertifikat(){
  if(lenc.length < 10){ buka(`<h2>🎓 Sertifikat</h2><p>Kumpulkan minimal <b>10 lencana</b> untuk membuka sertifikat. Kamu baru punya ${lenc.length}. Semangat! 🚀</p><button class="btn kuning" id="kb" type="button">Kembali</button>`); $("kb").onclick = bukaProfil; return; }
  buka(`<h2>🎓 Sertifikat Astronot Koding</h2><canvas id="sert" width="900" height="620"></canvas><p style="text-align:center;margin-top:10px"><button class="btn kuning" id="unduh" type="button">⬇ Unduh gambar</button></p><p style="color:var(--abu);font-size:.85rem">Kalau tombol unduh tidak jalan, tekan lama atau klik kanan pada gambar lalu simpan.</p>`);
  const c = $("sert"), x = c.getContext("2d"), g = x.createLinearGradient(0, 0, 900, 620);
  g.addColorStop(0, "#1b1160"); g.addColorStop(.5, "#3b1a8f"); g.addColorStop(1, "#7a1f8f"); x.fillStyle = g; x.fillRect(0, 0, 900, 620);
  x.strokeStyle = "#ffd23f"; x.lineWidth = 8; x.strokeRect(24, 24, 852, 572); x.lineWidth = 2; x.strokeRect(40, 40, 820, 540); x.textAlign = "center";
  const t = (s, f, w, y) => { x.fillStyle = w; x.font = f; x.fillText(s, 450, y); };
  t("🪐 KODE GALAKSI", "600 24px Fredoka, sans-serif", "#fff", 100); t("Sertifikat Astronot Koding", "600 52px Fredoka, sans-serif", "#ffd23f", 175); t("diberikan kepada", "400 22px Nunito, sans-serif", "#fff", 240);
  t(profil.avatar + " " + (profil.nama || "Astronot Cilik"), "600 64px Fredoka, sans-serif", "#35e0ff", 330);
  t("karena telah mengumpulkan " + lenc.length + " lencana dan mencapai", "400 22px Nunito, sans-serif", "#fff", 400); t("pangkat " + PANGKAT[pangkat()][0] + " dengan " + profil.xp + " XP.", "400 22px Nunito, sans-serif", "#fff", 435);
  t(new Date().toLocaleDateString("id-ID", {day:"numeric", month:"long", year:"numeric"}), "400 18px Nunito, sans-serif", "#b9b6ea", 520); t("⭐ 🚀 ⭐", "600 32px Fredoka, sans-serif", "#fff", 575);
  $("unduh").onclick = () => c.toBlob(b => { const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "sertifikat-kode-galaksi.png"; a.click(); });
}
function ujian(){
  const so = acak(materi.map((m, i) => ({t:m.q[0], o:m.q[1], b:m.q[2], j:data.r2[i][1]}))).slice(0, 10); let k = 0, ben = 0;
  function tanya(){
    const s = so[k], op = acak(s.o.map((x, i) => [x, i === s.b]));
    buka(`<h2>📝 Ujian Astronot</h2><p class="cer">Soal ${k+1} dari ${so.length} · Topik: ${s.j}</p><p>${s.t}</p><div class="opsi">${op.map(x => `<button class="op" type="button" data-b="${x[1]}">${x[0]}</button>`).join("")}</div>`);
    mb.querySelectorAll(".op").forEach(b => b.onclick = () => {
      if(b.dataset.b === "true"){ ben++; b.classList.add("benar"); Suara.benar(); } else { b.classList.add("salah"); Suara.salah(); mb.querySelectorAll(".op").forEach(x => { if(x.dataset.b === "true") x.classList.add("benar"); }); }
      mb.querySelectorAll(".op").forEach(x => x.disabled = true); setTimeout(() => { k++; k < so.length ? tanya() : hasil(); }, 1100); });
  }
  function hasil(){ const lulus = ben >= 7; if(lulus) beri("ujian");
    buka(`<h2>📝 Hasil Ujian</h2><p class="cer">Skor: ${ben} dari ${so.length}</p><p>${lulus ? "🎉 Lulus! Kamu resmi jadi Astronot Koding. Lencana dan XP bonus untukmu." : "Belum lulus (butuh minimal 7 benar). Baca lagi materinya, lalu coba lagi!"}</p><button class="btn kuning" id="lagi" type="button">${lulus ? "Kembali ke profil" : "Coba lagi 🔄"}</button>`); $("lagi").onclick = lulus ? bukaProfil : ujian; }
  tanya();
}
semua.push(["ujian", "🎓", "Lulus Ujian Astronot"]);
$("rakLenc").insertAdjacentHTML("afterend", '<p style="margin-top:14px;display:flex;gap:10px;flex-wrap:wrap"><button class="btn kuning" id="btnUjian" type="button">📝 Ikut Ujian Astronot</button><button class="btn garis" id="btnSert" type="button">🎓 Sertifikat</button></p>');
$("btnUjian").onclick = ujian; $("btnSert").onclick = sertifikat;

/* ===== Ringkasan orang tua & FAQ ===== */
$("ortu").insertAdjacentHTML("beforebegin", `<section id="faq"><div class="wrap dua">
 <div class="panel rev in"><h2>📊 Ringkasan Belajar</h2><div id="ringkas"></div></div>
 <div class="panel rev in"><h2>❓ Pertanyaan Umum</h2>
  <details><summary>Usia berapa yang cocok?</summary><p>Dirancang untuk usia 7 sampai 12 tahun. Anak yang lebih kecil bisa belajar dengan ditemani orang dewasa.</p></details>
  <details><summary>Perlu daftar akun?</summary><p>Tidak perlu. Cukup buka web di browser dan mulai belajar.</p></details>
  <details><summary>Di mana kemajuan anak disimpan?</summary><p>Hanya di browser perangkat ini dan tidak dikirim ke server. Kalau data browser dihapus, kemajuan ikut hilang.</p></details>
  <details><summary>Berapa lama belajar sehari?</summary><p>Sekitar 20 sampai 30 menit sudah cukup, dengan jeda istirahat untuk mata.</p></details>
  <details><summary>Bagaimana kalau anak kesulitan?</summary><p>Tanyakan, “Kenapa kamu memilih langkah itu?” Lalu coba level yang lebih mudah atau baca ulang materinya bersama.</p></details>
 </div></div></section>`);
function ringkas(){ const e = $("ringkas"); if(!e) return;
  e.innerHTML = `<p>${profil.avatar} <b>${esc(profil.nama || "Astronot")}</b>, pangkat ${PANGKAT[pangkat()][0]}</p><ul><li>⚡ ${profil.xp} XP · 🔥 ${profil.streak} hari berturut-turut</li><li>🏅 ${lenc.length} dari ${semua.length} lencana</li><li>🤖 Misi Robot: ${Math.min(maxRobot, level.length)} dari ${level.length} level lulus</li></ul><p style="color:var(--abu)">Saran: ajak anak mengulang level yang belum bintang, dan minta ia menjelaskan caranya.</p>`; }
{ const asli = tampilLenc; tampilLenc = function(){ asli(); ringkas(); }; }
tampilLenc(); chip();
