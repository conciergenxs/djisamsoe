import{A as e,y as t}from"./index-HdXz3VzD.js";import{t as n}from"./back-GheeRFnO.js";import{t as r}from"./help-BetCnU-V.js";async function i(i){return{title:`FAQ & Bantuan`,html:e`
      <section class="page-head page-head--back wrap" aria-labelledby="help-title">
        <div class="page-back">${n(i,`/`)}</div>
        <h1 id="help-title" class="t-h1" data-reveal="lines">FAQ & Bantuan</h1>
        <p class="t-lead t-muted" data-reveal="rise" data-delay="150">Jawaban untuk pertanyaan tentang penilaian, akun, poin, penukaran, pengiriman, dan event pass.</p>
      </section>
      <div class="wrap doc">
        <nav class="doc-nav" aria-label="Topik bantuan">
          <ul role="list">${r.map(t=>e`<li><a href="#${t.id}">${t.name}</a></li>`)}</ul>
        </nav>
        <div class="doc-body">
          ${r.map(n=>e`<section class="faq-group" id="${n.id}" aria-labelledby="h-${n.id}">
            <h2 id="h-${n.id}" class="t-h3">${n.name}</h2>
            ${n.items.map(n=>e`<details class="faq">
              <summary><span class="faq-q">${n.q}</span>${t(`plus`,`faq-icon`)}</summary>
              <div class="faq-a">
                <p class="t-body">${n.a}</p>
              </div>
            </details>`)}
          </section>`)}
        </div>
      </div>`}}export{i as render};