import{A as e,S as t,x as n}from"./index-HdXz3VzD.js";import{t as r}from"./back-GheeRFnO.js";import{n as i,r as a,t as o}from"./frame-TOCy6qMI.js";import{n as s,r as c}from"./standards-Bj7DfxaF.js";var l=[{head:[`Sebagai`,`tamu`],body:`Penilai Bakul 9 datang sebagai tamu biasa. Mereka memesan dari menu yang sama, menunggu di antrean yang sama, dan membayar sendiri setiap hidangan.`},{head:[`Lebih dari`,`sekali`],body:`Setiap tempat kami datangi tiga kali, pada hari dan jam yang berbeda. Di setiap kunjungan, penilai menulis catatan untuk 9 kriteria.`},{head:[`Diputuskan`,`bersama`],body:`Dewan penilai membaca catatan itu bersama, lalu memberi tingkat dalam sidang. Seleksi diperbarui setiap tahun, jadi tempat bisa naik, turun, atau dilepas dari daftar.`}],u=[{head:[`Di dalam`,`rasa`],ids:[`rasa`,`bumbu`,`keunikan`,`kesegaran`]},{head:[`Di atas`,`meja`],ids:[`tampilan`,`porsi`,`harga`]},{head:[`Di ruang`,`makan`],ids:[`pelayanan`,`kebersihan`]}],d=t=>{let n=t.name.split(` `),r=n.pop();return e`${n.length?n.join(` `)+` `:``}<em class="accent">${r}</em>`},f=(t,n)=>e`<section class="sk-leaf sk-leaf--${n}" aria-labelledby="sk-${t.ids[0]}">
  ${o(`sk-${n}-l`,`sk-corner sk-corner--l`)}${o(`sk-${n}-r`,`sk-corner sk-corner--r`)}
  <div class="sk-top" aria-hidden="true">
    <span class="sk-count">${t.ids.length}</span>
    ${i(`sk-${n}-c`,`sk-sun`)}
  </div>
  <h3 id="sk-${t.ids[0]}" class="sk-title">${t.head[0]} <em class="accent">${t.head[1]}</em></h3>
  <span class="sk-rule" aria-hidden="true"><i></i><b></b><i></i></span>
  <ol class="sk-list" role="list">
    ${t.ids.map(e=>s.find(t=>t.id===e)).map(t=>e`<li class="sk-item">
      <span class="sk-num" aria-hidden="true">${t.n}</span>
      <h4 class="sk-name">${d(t)}</h4>
      <p class="sk-text">${t.short}</p>
    </li>`)}
  </ol>
</section>`;async function p(s){return{title:`Tentang`,html:e`
      <section class="ab-hero" aria-labelledby="about-title">
        <div class="wrap ab-hero-top">
          ${r(s,`/`)}
          <div class="ab-hero-copy">
            <h1 id="about-title" class="ab-title" data-reveal="lines">Datang tanpa kabar,<br /><em class="accent">bayar sendiri</em></h1>
            <p class="ab-lead" data-reveal="rise" data-delay="200">Bakul 9 adalah lembaga penilai tempat makan di Indonesia. Kami menetapkan standar, mendatangi tempatnya tanpa pemberitahuan, lalu mengumumkan hasilnya.</p>
          </div>
        </div>
        <figure class="ab-band" data-reveal="unveil" data-delay="250">
          ${t(`aboutHero`,{alt:`Nasi dalam bakul anyaman di tengah meja, dikelilingi ayam bakar, rendang, sayur, sambal, tempe, dan kerupuk`,sizes:`100vw`,eager:!0})}
        </figure>
      </section>

      <section class="wrap arti" aria-labelledby="arti-title">
        ${a({id:`fr-arti`})}
        <div class="arti-head" data-reveal="rise">
          <h2 id="arti-title" class="arti-statement">Di banyak rumah di Jawa, nasi datang ke meja dalam <em class="term">bakul</em>, lalu dibagi untuk <em>semua yang duduk.</em> Kami membagi penilaian dengan cara yang sama.</h2>
        </div>
        <ol class="arti-rings" role="list">
          ${[[`2`,`Di ruang makan`],[`3`,`Di atas meja`],[`4`,`Di dalam rasa`]].map(([t,n],r)=>e`<li class="arti-ring" data-reveal="fade" data-delay="${150+r*150}">
            <span class="arti-n">${t}</span>
            <span class="arti-where">${n}</span>
          </li>`)}
        </ol>
        <div class="arti-sum" data-reveal="rise" data-delay="300">
          <p class="arti-eq" aria-label="2 tambah 3 tambah 4 sama dengan 9"><span>2</span><i>+</i><span>3</span><i>+</i><span>4</span><i>=</i><b>9</b></p>
          <p class="arti-close">9 kriteria di setiap kunjungan. Satu bakul <em>penuh.</em></p>
        </div>
      </section>

      <section class="tiers" aria-labelledby="levels-title">
        <div class="wrap">
          <div class="tiers-head">
            <h2 id="levels-title" class="tiers-title" data-reveal="lines">Tiga <em class="accent">tingkat</em></h2>
            <p class="tiers-copy" data-reveal="rise" data-delay="150">Setiap tempat dalam seleksi mendapat satu dari tiga tingkat. Makin tinggi tingkatnya, makin jauh perjalanan yang pantas ditempuh.</p>
          </div>
          <ol class="tiers-steps" role="list">
            ${c.map((t,r)=>e`<li class="tier tier--${r+1}" data-reveal="rise" data-delay="${r*140}">
                <span class="tier-stars" role="img" aria-label="${t.stars} bintang">${Array.from({length:t.stars},()=>n())}</span>
                <h3 class="tier-name">Layak <em class="accent">${t.name.replace(`Layak `,``)}</em></h3>
                <p class="tier-line">${t.line}</p>
                <p class="tier-body">${t.body}</p>
              </li>`)}
          </ol>
        </div>
      </section>

      <section class="crit" id="kriteria" aria-labelledby="kriteria-title">
        <div class="wrap tiers-head">
          <h2 id="kriteria-title" class="tiers-title" data-reveal="lines">9 <em class="accent">kriteria</em></h2>
          <p class="tiers-copy" data-reveal="rise" data-delay="150">Kami mencatat tanpa angka. Setiap hidangan punya ukuran tepatnya sendiri.</p>
        </div>
        <div class="wrap sk" data-reveal="fold">
          ${u.map(f)}
        </div>
      </section>

      <section class="rev" id="proses" aria-labelledby="proses-title">
        <div class="rev-media media graded" data-reveal="fade">
          ${t(`warungMalam`,{alt:`Warung sederhana pada malam hari, seorang tamu duduk sendiri di meja`,sizes:`100vw`,position:`30% 45%`})}
        </div>
        <div class="wrap rev-in">
          <div class="rev-head">
            <h2 id="proses-title" class="rev-title" data-reveal="lines">Proses <em class="accent">ulasan</em></h2>
            <blockquote class="rev-quote" data-reveal="rise" data-delay="150"><p>Yang kami cari adalah rasa yang <em class="accent">tidak berubah.</em></p></blockquote>
          </div>
          <div class="rev-card" data-reveal="rise" data-delay="250">
            ${o(`rev-tl`,`rev-corner rev-corner--tl`)}${o(`rev-tr`,`rev-corner rev-corner--tr`)}${o(`rev-bl`,`rev-corner rev-corner--bl`)}${o(`rev-br`,`rev-corner rev-corner--br`)}
            ${i(`rev-c`,`rev-crest`)}
            ${l.map(t=>e`<div class="rev-part">
              <h3 class="rev-part-head">${t.head[0]} <em class="accent">${t.head[1]}</em></h3>
              <p class="rev-part-body">${t.body}</p>
            </div>`)}
          </div>
        </div>
      </section>`}}export{p as render};