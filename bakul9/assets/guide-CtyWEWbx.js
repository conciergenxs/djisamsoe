import{A as e,D as t,k as n,m as r,s as i,u as a,y as o}from"./index-HdXz3VzD.js";import{t as s}from"./back-GheeRFnO.js";import{t as c}from"./hydrate-B0cOvSBM.js";import{t as l}from"./standards-Bj7DfxaF.js";var u=[`q`,`momen`,`urut`],d=[{id:``,label:`Semua`},...l.map(e=>({id:e.id,label:e.short}))],f=[{id:``,label:`Rekomendasi`},{id:`bintang-tertinggi`,label:`Bintang terbanyak`},{id:`bintang-terendah`,label:`Bintang tersedikit`},{id:`harga-terendah`,label:`Harga terendah`},{id:`harga-tertinggi`,label:`Harga tertinggi`}],p=(t,n)=>t.length?e`<div class="pc-grid">${t.map((e,t)=>a(e,{index:t}))}</div>`:e`<div class="empty">
      <p class="t-h3">Belum ada tempat yang cocok.</p>
      <p class="t-body t-muted">${n.q?e`Pencarian “${n.q}” dengan saringan ini belum menemukan tempat dalam seleksi kami. `:``}Coba kurangi saringan, atau cari nama hidangan seperti rendang, soto, atau sate.</p>
      <button type="button" class="btn" data-reset>Hapus semua saringan</button>
    </div>`,m=t=>e`${t} tempat`,h=e=>i({text:e.q,occasion:e.momen,sort:e.urut});async function g(i){let{query:a}=i,l=Object.fromEntries(u.map(e=>[e,a.get(e)||``])),g=await h(l);return{title:`Panduan`,html:e`
      <section class="gd-hero" aria-labelledby="guide-title">
        <div class="wrap gd-hero-in">
          ${s(i,`/`)}
          <div class="ab-hero-copy gd-copy">
            <h1 id="guide-title" class="ab-title" data-reveal="lines">Cari tempat <em class="accent">makan</em></h1>
            <p class="ab-lead" data-reveal="rise" data-delay="150">Seleksi Bakul 9 tahun ini. Setiap tempat sudah kami datangi tiga kali, tanpa pemberitahuan.</p>
          </div>
        </div>
      </section>

      <section class="wrap gd-results" aria-labelledby="results-title">
        <div class="gd-bar" data-controls>
          <form class="gd-search" role="search" aria-label="Cari di Panduan" data-form>
            <label for="q" class="visually-hidden">Cari restoran, area, atau hidangan</label>
            ${o(`search`,`gd-search-icon`)}
            <input id="q" name="q" type="search" class="gd-search-input" value="${l.q}" placeholder="Cari restoran, area, atau hidangan" autocomplete="off" enterkeyhint="search" />
          </form>
          <div class="gd-right">
            <h2 id="results-title" class="visually-hidden" aria-live="polite" data-summary>${m(g.length)}</h2>
            <div class="gd-sort" data-sort>
              <button type="button" class="gd-chip gd-chip--icon${l.urut?` is-set`:``}" aria-haspopup="true" aria-expanded="false" aria-controls="gd-sort-menu" aria-label="Urutkan" data-sort-toggle>${o(`filter`)}</button>
              <fieldset class="gd-sort-menu" id="gd-sort-menu" hidden data-sort-menu>
                <legend class="visually-hidden">Urutkan</legend>
                ${f.map(t=>e`<label class="gd-opt"><input type="radio" name="urut" value="${t.id}" ${t.id===l.urut?`checked`:``} /><span>${t.label}</span></label>`)}
              </fieldset>
            </div>
            <div class="gd-pills-scroll">
              <fieldset class="gd-pills">
                <legend class="visually-hidden">Pilar</legend>
                ${d.map(t=>e`<label class="gd-pill"><input type="radio" name="momen" value="${t.id}" ${t.id===l.momen?`checked`:``} /><span class="gd-chip">${t.label}</span></label>`)}
              </fieldset>
            </div>
          </div>
        </div>
        <div data-results>${p(g,l)}</div>
      </section>`,mount(i,a){let o=i.querySelector(`[data-form]`),s=i.querySelector(`[data-controls]`),l=i.querySelector(`[data-results]`),u=i.querySelector(`[data-summary]`),d=i.querySelector(`#q`),f=0,g,_=()=>({q:d.value.trim(),momen:s.querySelector(`input[name="momen"]:checked`)?.value||``,urut:s.querySelector(`input[name="urut"]:checked`)?.value||``}),v=async()=>{let i=_();t(i);let a=++f;l.setAttribute(`aria-busy`,`true`),l.classList.add(`is-loading`);let o=setTimeout(()=>{a===f&&(l.innerHTML=e`<div class="pc-grid">${r(4)}</div>`.toString())},220),s=await h(i);clearTimeout(o),a===f&&(l.innerHTML=p(s,i).toString(),l.classList.remove(`is-loading`),l.removeAttribute(`aria-busy`),u.innerHTML=m(s.length).toString(),c(l),n(`${s.length} tempat ditemukan`))};o.addEventListener(`submit`,e=>{e.preventDefault(),d.blur(),v()}),d.addEventListener(`input`,()=>{clearTimeout(g),g=setTimeout(v,260)});let y=s.querySelector(`[data-sort]`),b=y.querySelector(`[data-sort-toggle]`),x=y.querySelector(`[data-sort-menu]`),S=e=>{x.hidden=!e,b.setAttribute(`aria-expanded`,String(e)),e&&(x.querySelector(`input:checked`)||x.querySelector(`input`)).focus()};b.addEventListener(`click`,()=>S(x.hidden));let C=e=>{!x.hidden&&!y.contains(e.target)&&S(!1)},w=e=>{e.key===`Escape`&&!x.hidden&&(S(!1),b.focus())};return document.addEventListener(`click`,C),document.addEventListener(`keydown`,w),x.addEventListener(`click`,e=>{e.target.closest(`.gd-opt`)&&e.detail>0&&(S(!1),b.focus())}),s.addEventListener(`change`,e=>{e.target.name===`urut`&&b.classList.toggle(`is-set`,!!e.target.value),v()}),i.addEventListener(`click`,e=>{e.target.closest(`[data-reset]`)&&(d.value=``,s.querySelector(`input[name="momen"][value=""]`).checked=!0,v(),d.focus())}),a.query.get(`fokus`)===`cari`&&(t({fokus:``}),requestAnimationFrame(()=>d.focus())),()=>{clearTimeout(g),document.removeEventListener(`click`,C),document.removeEventListener(`keydown`,w)}}}}export{g as render};