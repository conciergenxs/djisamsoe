import{A as e,O as t,S as n,_ as r,b as i,d as a,g as o,i as s,k as c,p as l,s as u,u as d,y as f}from"./index-HdXz3VzD.js";import{t as p}from"./back-GheeRFnO.js";import{r as m}from"./frame-TOCy6qMI.js";import{t as h}from"./deck-CRJWYKBj.js";import{t as g}from"./rise-CGyyNYlz.js";import{t as _}from"./standards-Bj7DfxaF.js";import{render as v}from"./not-found-BTt3MonD.js";var y=[`tr`,`br`,`tc`],b=t=>{let n=t.verdictEm?t.verdict.indexOf(t.verdictEm):-1;return n<0?t.verdict:e`${t.verdict.slice(0,n)}<em class="accent">${t.verdictEm}</em>${t.verdict.slice(n+t.verdictEm.length)}`},x={keluarga:`pilarKeluarga`,berdua:`pilarBerdua`,sendiri:`pilarSendiri`},S=`bakul9:notes`,C=500,w=()=>{try{return JSON.parse(localStorage.getItem(S))||{}}catch{return{}}},T=(e,t)=>{let n=w();t?n[e]={text:t,at:Date.now()}:delete n[e];try{localStorage.setItem(S,JSON.stringify(n))}catch{}},E=e=>e?`Catatan saya`:`Tulis catatan`,D=e=>{let t=new Date(e);return o(`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,`0`)}-${String(t.getDate()).padStart(2,`0`)}`)},O=t=>{let[n,...r]=t.split(` `);return e`<em class="accent">${n}</em>${r.length?` `+r.join(` `):``}`};async function k(t){let o=await s(t.params.slug);if(!o)return v(t);let c=await u({}),S=c.findIndex(e=>e.slug===o.slug),w=[...c.slice(S+1),...c.slice(0,S)].slice(0,4),T=_.filter(e=>o.occasions[e.id]),E=o.gallery||[],D=E.length>1?E:[...E,{key:o.hero,alt:o.heroAlt,position:o.heroPosition}];return{title:o.name,theme:`over-hero`,html:e`
      <article class="rp" aria-labelledby="place-title">
        <div class="rp-stage">
        <header class="rp-hero p-hero" data-rp-hero>
          <div class="p-hero-media">
            <div class="media graded" style="view-transition-name: place-media">${n(o.hero,{alt:o.heroAlt,sizes:`100vw`,eager:!0,position:o.heroPosition})}</div>
          </div>
          <div class="rp-shade" aria-hidden="true"></div>
          <div class="wrap rp-top">
            ${p(t,`/panduan`)}
          </div>
          <div class="wrap rp-hero-in">
            <p class="rp-level" data-reveal="fade">${i(o.stars,`rp-stars`)}</p>
            <h1 id="place-title" class="rp-title" data-reveal="lines" data-delay="80">${O(o.name)}</h1>
            <div class="rp-facts-row" data-reveal="rise" data-delay="160">
              <dl class="rp-facts">
                <div><dt>Lokasi</dt><dd>${o.area}, ${o.city}</dd></div>
                <div><dt>Masakan</dt><dd>${o.cuisine}</dd></div>
                <div><dt>Harga per orang</dt><dd>${a(o.price)} ${r(o.price[0])} <span class="nw">sampai ${r(o.price[1])}</span></dd></div>
                <div><dt>Jam buka</dt><dd>${o.hours}</dd></div>
              </dl>
            </div>
          </div>
        </header>

        <section class="rp-ed" aria-labelledby="review-title">
          <div class="rp-ed-stage">
          ${m({id:`fr-rp`})}
          <div class="wrap rp-ed-in">
            <p class="rp-ed-level" data-reveal="fade">${i(o.stars,`rp-ed-stars`)}</p>
            <div class="rp-ed-acts" data-reveal="rise">
              ${l(o)}
              <button type="button" class="rp-act" data-map>${f(`pin`)}<span>Lihat lokasi</span></button>
              <button type="button" class="rp-act" data-share>${f(`share`)}<span data-share-label>Bagikan</span></button>
              <button type="button" class="rp-act" data-note-open aria-haspopup="dialog">${f(`pencil`)}<span data-note-label>Tulis catatan</span></button>
            </div>
            <h2 id="review-title" class="rp-ed-title" data-reveal="fade">Ulasan <em class="accent">editor</em></h2>
            <p class="rp-ed-head" data-reveal="rise"><span class="rp-ed-q" aria-hidden="true">&ldquo;</span>${b(o)}<span class="rp-ed-q" aria-hidden="true">&rdquo;</span></p>
            <p class="rp-ed-body" data-reveal="rise">${o.note} ${o.review.rasa} ${o.review.suasana}</p>
          </div>
          </div>
          <dialog data-lenis-prevent class="note-dlg" aria-labelledby="note-title" data-note-dialog>
            <form method="dialog" class="note-in" data-note-form>
              <button type="button" class="tool note-close" data-note-close aria-label="Tutup">${f(`close`)}</button>
              <h2 id="note-title" class="note-title">Catatan <em class="accent">pribadi</em></h2>
              <p class="note-lead">Simpan hal yang ingin kamu ingat tentang ${o.name}: menu untuk kunjungan berikutnya, jam yang pas, atau dengan siapa datang.</p>
              <p class="note-private">${f(`lock`)}Hanya kamu yang bisa membaca catatan ini.</p>
              <label class="visually-hidden" for="note-text">Catatan pribadi tentang ${o.name}</label>
              <textarea id="note-text" name="note" rows="5" maxlength="${C}" placeholder="Contoh: lain kali coba ${(o.menu[1]||o.menu[0]).name.toLowerCase()}." data-note-text></textarea>
              <p class="note-last" data-note-last hidden></p>
              <div class="note-foot">
                <span class="note-count" data-note-count aria-live="polite">0 / ${C}</span>
                <button type="button" class="note-del" data-note-del hidden>Hapus</button>
                <button type="submit" class="btn btn-gold note-save">Simpan catatan</button>
              </div>
            </form>
          </dialog>
        </section>
        </div>

        ${D.length>1?e`<section class="rp-gal" aria-label="Foto ${o.name}" aria-roledescription="carousel" data-gal>
          <div class="rp-gal-track" data-track>
            ${j(D[D.length-1],!0)}
            ${D.map((e,t)=>j(e,!1,t,D.length))}
            ${j(D[0],!0)}
          </div>
          <button type="button" class="rp-gal-btn rp-gal-btn--prev" data-gal-prev aria-label="Foto sebelumnya">${f(`chevronLeft`)}</button>
          <button type="button" class="rp-gal-btn rp-gal-btn--next" data-gal-next aria-label="Foto berikutnya">${f(`chevronLeft`)}</button>
        </section>`:``}

        <section class="rp-block rp-dish" aria-labelledby="menu-title">
          <div class="wrap rp-dish-head">
            <h2 id="menu-title" class="rp-h2" data-reveal="lines">Rekomendasi <em class="accent">menu</em></h2>
          </div>
          <ul class="deck" data-reveal="deal" data-deck role="list" aria-label="Rekomendasi menu">
            ${o.menu.map((t,i)=>{let a=t.name.split(` `),o=a.length>1?e`${a.slice(0,-1).join(` `)} <em class="poster-em">${a[a.length-1]}</em>`:t.name;return e`<li class="poster poster--${y[i%3]}" style="--k:${i}">
                <article class="poster-link" tabindex="0" aria-label="${t.name}, ${r(t.price)}. ${t.why}">
                  <span class="poster-media media">${n(t.image,{alt:``,sizes:`(min-width: 760px) 26vw, 78vw`})}</span>
                  <span class="poster-shade" aria-hidden="true"></span>
                  <span class="poster-glare" aria-hidden="true"></span>
                  <h3 class="poster-head">${o}</h3>
                  <span class="dish-foot" aria-hidden="true">
                    <span class="dish-price">${r(t.price)}</span>
                    <span class="dish-why">${t.why}</span>
                  </span>
                </article>
              </li>`})}
          </ul>
        </section>

        ${T.length?e`<section class="rp-block rp-fit" aria-labelledby="suits-title">
          <div class="wrap rp-dish-head">
            <h2 id="suits-title" class="rp-h2" data-reveal="lines">Cocok <em class="accent">untuk</em></h2>
          </div>
          <ul class="wrap fits" role="list" style="--n:${T.length}">
            ${T.map((t,r)=>e`<li class="fit" data-reveal="rise" data-delay="${r*120}">
                <a href="/panduan?momen=${t.id}" class="fit-link">
                  <span class="fit-media media graded">${n(x[t.id],{alt:``,sizes:`(min-width: 760px) 32rem, 92vw`,position:`50% 40%`})}</span>
                  <span class="fit-shade" aria-hidden="true"></span>
                  <span class="fit-name">${t.name}</span>
                </a>
              </li>`)}
          </ul>
        </section>`:``}

        <section class="rp-block rp-loc" id="lokasi" aria-labelledby="loc-title">
          <div class="wrap rp-dish-head">
            <h2 id="loc-title" class="rp-h2" data-reveal="lines">Lokasi <em class="accent">tempat</em></h2>
          </div>
          <div class="wrap">
            <div class="loc" data-reveal="rise">
              <iframe class="loc-map" src="https://www.google.com/maps?q=${encodeURIComponent(`${o.area}, ${o.city}`)}&z=14&output=embed" title="Peta ${o.area}, ${o.city}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
              <div class="loc-card">
                <p class="loc-name">${o.name}</p>
                <p class="loc-place">${f(`pin`)}${o.area}, ${o.city}</p>
                <a class="btn-gold loc-go" href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${o.area}, ${o.city}`)}" target="_blank" rel="noopener" data-external>Petunjuk arah</a>
              </div>
            </div>
          </div>
        </section>

        <section class="rp-more" aria-labelledby="more-title">
          <div class="wrap">
            <div class="rp-more-head">
              <h2 id="more-title" class="rp-h2" data-reveal="lines">Tempat <em class="accent">lainnya</em></h2>
            </div>
            <div class="pc-grid pc-grid--rail">${w.map((e,t)=>d(e,{index:t}))}</div>
            <div class="rp-more-foot" data-reveal="rise"><a href="/panduan" class="btn-gold">Lihat semua tempat ${f(`arrow`)}</a></div>
          </div>
          ${m({id:`fr-rp-close`,className:`frame--foot`})}
        </section>
      </article>`,mount:e=>{let t=[g(e.querySelector(`[data-rp-hero]`),e.querySelector(`.rp-ed`),[{prop:`--lift-back`,depth:.5,ease:.12},{prop:`--lift-level`,depth:.8,ease:.12,easeBack:.065},{prop:`--lift-title`,depth:.8,ease:.09,easeBack:.09},{prop:`--lift-facts`,depth:.8,ease:.065,easeBack:.12}]),A(e,o),M(e),h(e)];return()=>t.forEach(e=>e&&e())}}}function A(e,n){let r=e.querySelector(`[data-note-dialog]`),i=e.querySelector(`[data-note-text]`),a=e.querySelector(`[data-note-count]`),o=e.querySelector(`[data-note-last]`),s=e.querySelector(`[data-note-open]`),l=e.querySelector(`[data-share-label]`),u=()=>{let t=!!w()[n.slug];e.querySelector(`[data-note-label]`).textContent=E(t),s.classList.toggle(`is-on`,t)},d=()=>{a.textContent=`${i.value.length} / ${C}`},f=e.querySelector(`[data-note-del]`),p=()=>{let e=w()[n.slug];i.value=e?.text||``,o.hidden=!e,f.hidden=!e,e&&(o.textContent=`Terakhir diubah ${D(e.at)}.`),d(),u(),r.showModal(),document.documentElement.classList.add(`has-dialog`),requestAnimationFrame(()=>r.classList.add(`is-open`)),i.focus()},m=()=>{r.open&&(r.classList.remove(`is-open`),document.documentElement.classList.remove(`has-dialog`),r.close(),s.focus())},h=async()=>{let e={title:`${n.name} di Bakul 9`,text:n.verdict,url:location.href};if(navigator.share)try{await navigator.share(e)}catch{}else try{await navigator.clipboard.writeText(location.href),l.textContent=`Tautan disalin`,l.parentElement.classList.add(`is-on`),c(`Tautan disalin`),setTimeout(()=>{l.textContent=`Bagikan`,l.parentElement.classList.remove(`is-on`)},2200)}catch{c(`Tautan tidak bisa disalin`)}},g=n=>{n.target.closest(`[data-note-open]`)&&p(),n.target.closest(`[data-share]`)&&h(),n.target.closest(`[data-map]`)&&t(e.querySelector(`#lokasi`))};return e.addEventListener(`click`,g),i.addEventListener(`input`,d),r.addEventListener(`cancel`,e=>{e.preventDefault(),m()}),r.addEventListener(`click`,e=>{(e.target===r||e.target.closest(`[data-note-close]`))&&m()}),e.querySelector(`[data-note-form]`).addEventListener(`submit`,e=>{e.preventDefault();let t=i.value.trim();T(n.slug,t),u(),m(),c(t?`Catatan disimpan`:`Catatan dihapus`)}),f.addEventListener(`click`,()=>{T(n.slug,``),u(),m(),c(`Catatan dihapus`)}),u(),()=>{e.removeEventListener(`click`,g),r.open&&(r.close(),document.documentElement.classList.remove(`has-dialog`))}}var j=(t,r,i,a)=>e`<figure class="rp-gal-slide" data-slide ${r?e`aria-hidden="true" data-clone`:e`role="group" aria-roledescription="slide" aria-label="${i+1} dari ${a}"`}>
  <div class="media graded">${n(t.key,{alt:r?``:t.alt,sizes:`(min-width: 900px) 76vw, 88vw`,position:t.position})}</div>
</figure>`;function M(e){let t=e.querySelector(`[data-gal]`);if(!t)return null;let n=t.querySelector(`[data-track]`),r=[...n.querySelectorAll(`[data-slide]`)],i=r.length-2,a=1,o=!1,s=e=>{n.style.transition=e?``:`none`,n.style.transform=`translate3d(${r[0].offsetLeft-r[a].offsetLeft}px,0,0)`,e||(n.offsetWidth,n.style.transition=``),r.forEach((e,t)=>e.classList.toggle(`is-on`,t===a))},c=e=>{if(o)return;a+=e,o=!0,s(!0);let t=()=>{o=!1,a===i+1&&(a=1,s(!1)),a===0&&(a=i,s(!1))};matchMedia(`(prefers-reduced-motion: reduce)`).matches?t():n.addEventListener(`transitionend`,t,{once:!0})},l=e=>{e.target.closest(`[data-gal-prev]`)?c(-1):(e.target.closest(`[data-gal-next]`)||e.target.closest(`[data-slide]`)&&r.indexOf(e.target.closest(`[data-slide]`))===a+1)&&c(1)},u=e=>{e.key===`ArrowRight`&&c(1),e.key===`ArrowLeft`&&c(-1)},d=()=>s(!1);return t.addEventListener(`click`,l),t.addEventListener(`keydown`,u),addEventListener(`resize`,d),s(!1),()=>{t.removeEventListener(`click`,l),t.removeEventListener(`keydown`,u),removeEventListener(`resize`,d)}}export{k as render};