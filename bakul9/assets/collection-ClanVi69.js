import{A as e,D as t,S as n,f as r,k as i,l as a,s as o,y as s}from"./index-HdXz3VzD.js";import{t as c}from"./back-GheeRFnO.js";import{t as l}from"./hydrate-B0cOvSBM.js";import{i as u,t as d}from"./standards-Bj7DfxaF.js";import{render as f}from"./not-found-BTt3MonD.js";var p=(t,n)=>e`<div class="r-grid">${t.map((e,t)=>r(e,{index:t,extra:a(e,n)}))}</div>`;async function m(r){let a=u(r.params.id);if(!a)return f(r);let m=await o({occasion:a.id}),h=[...new Set(m.map(e=>e.city))].sort((e,t)=>e.localeCompare(t,`id`)),g=h.includes(r.query.get(`kota`))?r.query.get(`kota`):``,_=g?m.filter(e=>e.city===g):m,v=d.filter(e=>e.id!==a.id);return{title:a.name,theme:`over-hero`,html:e`
      <section class="c-hero c-hero--${a.id}" aria-labelledby="c-title">
        <div class="c-hero-media media graded" data-parallax="0.06">${n(a.image,{alt:a.imageAlt,sizes:`100vw`,eager:!0})}</div>
        <div class="c-hero-shade" aria-hidden="true"></div>
        <div class="wrap c-top">${c(r,`/panduan`)}</div>
        <div class="wrap c-hero-content">
          <p class="hero-kicker" data-reveal="fade">Mau makan sama siapa?</p>
          <h1 id="c-title" class="t-display c-title" data-reveal="lines" data-delay="100">${a.name}</h1>
          ${a.subtitle?e`<p class="t-h4 t-italic t-muted" data-reveal="fade" data-delay="300">dan ${a.subtitle}</p>`:``}
        </div>
      </section>

      <section class="wrap c-intro section-tight" aria-labelledby="c-watch">
        <p class="t-lead c-intro-text" data-reveal="rise">${a.intro}</p>
        <div class="c-watch">
          <h2 id="c-watch" class="t-h4">Yang kami catat untuk momen ini</h2>
          <ol class="watch-list" role="list">
            ${a.watch.map((t,n)=>e`<li data-reveal="rise" data-delay="${n*90}"><span class="watch-n" aria-hidden="true">${n+1}</span><div><p class="t-label">${t.label}</p><p class="t-small t-muted">${t.body}</p></div></li>`)}
          </ol>
        </div>
      </section>

      <section class="wrap results" aria-labelledby="c-results">
        <div class="results-bar">
          <h2 id="c-results" class="results-summary" aria-live="polite" data-summary><span class="results-count">${_.length} tempat</span></h2>
          <div class="choices" role="radiogroup" aria-label="Saring berdasarkan kota">
            ${[``,...h].map(t=>e`<label class="choice"><input type="radio" name="kota" value="${t}" ${t===g?`checked`:``} /><span>${t||`Semua kota`}</span></label>`)}
          </div>
        </div>
        <div data-results>${p(_,a.id)}</div>
      </section>

      <section class="wrap other-moments section" aria-labelledby="other-title">
        <h2 id="other-title" class="t-meta">Momen lain</h2>
        <ul role="list" class="other-list">
          ${v.map(t=>e`<li><a href="/koleksi/${t.id}" class="big-link">
            <span class="big-link-media media media--3x2 graded" aria-hidden="true">${n(t.image,{alt:``,sizes:`240px`,ratio:1.5,max:720})}</span>
            <span class="t-h2">${t.name}</span>${s(`arrow`,`big-link-arrow`)}
          </a></li>`)}
        </ul>
      </section>`,mount(e){let n=e.querySelector(`[data-results]`),r=e.querySelector(`[data-summary]`);e.querySelector(`.results-bar`).addEventListener(`change`,e=>{if(e.target.name!==`kota`)return;let o=e.target.value;t({kota:o});let s=o?m.filter(e=>e.city===o):m;n.innerHTML=p(s,a.id).toString(),r.innerHTML=`<span class="results-count">${s.length} tempat</span>`,l(n),i(`${s.length} tempat`)})}}}export{m as render};