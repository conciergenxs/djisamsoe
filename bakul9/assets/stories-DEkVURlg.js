import{A as e,D as t,a as n,h as r,k as i,r as a,y as o}from"./index-HdXz3VzD.js";import{t as s}from"./back-GheeRFnO.js";import{t as c}from"./hydrate-B0cOvSBM.js";var l=[`q`,`topik`,`urut`],u=[{id:``,label:`Terbaru`},{id:`terlama`,label:`Terlama`},{id:`singkat`,label:`Paling singkat`}],d=e=>e.toLowerCase().normalize(`NFD`).replace(/[̀-ͯ]/g,``),f=(e,{q:t,topik:n,urut:r})=>{let i=d(t).split(/\s+/).filter(Boolean),a=e.filter(e=>{if(n===`video`?e.format!==`video`:n&&e.pillar!==n)return!1;let t=d([e.title,e.summary,e.contributor].join(` `));return i.every(e=>t.includes(e))});return r===`terlama`?a.reverse():r===`singkat`?a.sort((e,t)=>e.minutes-t.minutes):a},p=(t,n,i)=>t.length?e`<div class="pc-grid">${t.map((e,t)=>r(e,i,{index:t}))}</div>`:e`<div class="empty">
      <p class="t-h3">Belum ada cerita yang cocok.</p>
      <p class="t-body t-muted">${n.q?e`Pencarian “${n.q}” dengan saringan ini belum menemukan cerita. `:``}Coba kurangi saringan, atau cari nama hidangan seperti rendang, soto, atau sate.</p>
      <button type="button" class="btn" data-reset>Hapus semua saringan</button>
    </div>`,m=t=>e`${t} cerita`;async function h(r){let{query:d}=r,[h,g]=await Promise.all([n(),a()]),_=[{id:``,label:`Semua`},...g.map(e=>({id:e.id,label:e.name})),{id:`video`,label:`Video`}],v=Object.fromEntries(l.map(e=>[e,d.get(e)||``]));_.some(e=>e.id===v.topik)||(v.topik=``),u.some(e=>e.id===v.urut)||(v.urut=``);let y=f(h,v);return{title:`Cerita dari Dapur`,html:e`
      <section class="gd-hero" aria-labelledby="stories-title">
        <div class="wrap gd-hero-in">
          ${s(r,`/`)}
          <div class="ab-hero-copy gd-copy">
            <h1 id="stories-title" class="ab-title" data-reveal="lines">Cerita dari <em class="accent">Dapur</em></h1>
            <p class="ab-lead" data-reveal="rise" data-delay="150">Juru masak, bahan, dan teknik di balik tempat-tempat dalam seleksi kami. Ditulis dan direkam oleh tim penilai.</p>
          </div>
        </div>
      </section>

      <section class="wrap gd-results" aria-labelledby="results-title">
        <div class="gd-bar" data-controls>
          <form class="gd-search" role="search" aria-label="Cari cerita" data-form>
            <label for="q" class="visually-hidden">Cari cerita, juru masak, atau hidangan</label>
            ${o(`search`,`gd-search-icon`)}
            <input id="q" name="q" type="search" class="gd-search-input" value="${v.q}" placeholder="Cari cerita, juru masak, atau hidangan" autocomplete="off" enterkeyhint="search" />
          </form>
          <div class="gd-right">
            <h2 id="results-title" class="visually-hidden" aria-live="polite" data-summary>${m(y.length)}</h2>
            <div class="gd-sort" data-sort>
              <button type="button" class="gd-chip gd-chip--icon${v.urut?` is-set`:``}" aria-haspopup="true" aria-expanded="false" aria-controls="st-sort-menu" aria-label="Urutkan" data-sort-toggle>${o(`filter`)}</button>
              <fieldset class="gd-sort-menu" id="st-sort-menu" hidden data-sort-menu>
                <legend class="visually-hidden">Urutkan</legend>
                ${u.map(t=>e`<label class="gd-opt"><input type="radio" name="urut" value="${t.id}" ${t.id===v.urut?`checked`:``} /><span>${t.label}</span></label>`)}
              </fieldset>
            </div>
            <div class="gd-pills-scroll">
              <fieldset class="gd-pills">
                <legend class="visually-hidden">Topik</legend>
                ${_.map(t=>e`<label class="gd-pill"><input type="radio" name="topik" value="${t.id}" ${t.id===v.topik?`checked`:``} /><span class="gd-chip">${t.label}</span></label>`)}
              </fieldset>
            </div>
          </div>
        </div>
        <div data-results>${p(y,v,g)}</div>
      </section>`,mount(e){let n=e.querySelector(`[data-form]`),r=e.querySelector(`[data-controls]`),a=e.querySelector(`[data-results]`),o=e.querySelector(`[data-summary]`),s=e.querySelector(`#q`),l,u=()=>({q:s.value.trim(),topik:r.querySelector(`input[name="topik"]:checked`)?.value||``,urut:r.querySelector(`input[name="urut"]:checked`)?.value||``}),d=()=>{let e=u();t(e);let n=f(h,e);a.innerHTML=p(n,e,g).toString(),o.innerHTML=m(n.length).toString(),c(a),i(`${n.length} cerita ditemukan`)};n.addEventListener(`submit`,e=>{e.preventDefault(),s.blur(),d()}),s.addEventListener(`input`,()=>{clearTimeout(l),l=setTimeout(d,260)});let _=r.querySelector(`[data-sort]`),v=_.querySelector(`[data-sort-toggle]`),y=_.querySelector(`[data-sort-menu]`),b=e=>{y.hidden=!e,v.setAttribute(`aria-expanded`,String(e)),e&&(y.querySelector(`input:checked`)||y.querySelector(`input`)).focus()};v.addEventListener(`click`,()=>b(y.hidden));let x=e=>{!y.hidden&&!_.contains(e.target)&&b(!1)},S=e=>{e.key===`Escape`&&!y.hidden&&(b(!1),v.focus())};return document.addEventListener(`click`,x),document.addEventListener(`keydown`,S),y.addEventListener(`click`,e=>{e.target.closest(`.gd-opt`)&&e.detail>0&&(b(!1),v.focus())}),r.addEventListener(`change`,e=>{e.target.name===`urut`&&v.classList.toggle(`is-set`,!!e.target.value),e.target.name!==`q`&&d()}),e.addEventListener(`click`,e=>{e.target.closest(`[data-reset]`)&&(s.value=``,r.querySelector(`input[name="topik"][value=""]`).checked=!0,d(),s.focus())}),()=>{clearTimeout(l),document.removeEventListener(`click`,x),document.removeEventListener(`keydown`,S)}}}}export{h as render};