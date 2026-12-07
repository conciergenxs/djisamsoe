import{A as e,C as t,w as n}from"./index-HdXz3VzD.js";import{t as r}from"./back-GheeRFnO.js";import{n as i}from"./help-BetCnU-V.js";async function a(a){let o=n().map(e=>t(e));return{title:`Ketentuan & Privasi`,html:e`
      <section class="page-head page-head--back wrap" aria-labelledby="terms-title">
        <div class="page-back">${r(a,`/`)}</div>
        <h1 id="terms-title" class="t-h1" data-reveal="lines">Ketentuan & Privasi</h1>
        <p class="t-lead t-muted" data-reveal="rise" data-delay="150">Syarat program, ketentuan penukaran, kebijakan privasi, dan pedoman komunitas.</p>
      </section>
      <div class="wrap doc">
        <nav class="doc-nav" aria-label="Bagian ketentuan">
          <ul role="list">
            ${i.map(t=>e`<li><a href="#${t.id}">${t.name}</a></li>`)}
            <li><a href="#kredit-foto">Kredit foto</a></li>
          </ul>
        </nav>
        <div class="doc-body">
          ${i.map(t=>e`<section class="doc-section" id="${t.id}" aria-labelledby="h-${t.id}">
            <h2 id="h-${t.id}" class="t-h3">${t.name}</h2>
            ${t.body.map(t=>e`<p class="t-body">${t}</p>`)}
          </section>`)}
          <section class="doc-section" id="kredit-foto" aria-labelledby="h-kredit">
            <h2 id="h-kredit" class="t-h3">Kredit foto</h2>
            <p class="t-body">Foto berasal dari Unsplash dan dipakai di bawah Lisensi Unsplash.</p>
            <ol class="credits" role="list">${o.map((t,n)=>e`<li><a href="${t}" target="_blank" rel="noopener" class="u-underline">Foto ${n+1}</a></li>`)}</ol>
          </section>
        </div>
      </div>`}}export{a as render};