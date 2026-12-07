import{A as e,S as t,a as n,c as r,g as i,h as a,k as o,o as s,r as c,y as l}from"./index-HdXz3VzD.js";import{t as u}from"./back-GheeRFnO.js";import{r as d}from"./frame-TOCy6qMI.js";import{t as f}from"./rise-CGyyNYlz.js";import{render as p}from"./not-found-BTt3MonD.js";var m=n=>n.type===`p`?e`<p data-reveal="rise">${n.text}</p>`:n.type===`quote`?e`<blockquote class="st-quote" data-reveal="rise">
      <p><span class="st-quote-mark" aria-hidden="true">&ldquo;</span>${n.text}<span class="st-quote-mark" aria-hidden="true">&rdquo;</span></p>
      <footer>${n.by}</footer>
    </blockquote>`:n.type===`image`?e`<figure class="st-figure">
      <div class="st-figure-media media media--3x2 graded" data-reveal="unveil">${t(n.key,{alt:n.alt,sizes:`(min-width: 1000px) 54rem, 92vw`,ratio:1.5})}</div>
      ${n.caption?e`<figcaption>${n.caption}</figcaption>`:``}
    </figure>`:``;async function h(h){let g=await s(h.params.slug);if(!g)return p(h);let[_,v]=await Promise.all([c(),n()]),y=_.find(e=>e.id===g.pillar),b=v.findIndex(e=>e.slug===g.slug),x=[...v.slice(b+1),...v.slice(0,b)].slice(0,4),S=g.format===`video`;return{title:g.title,theme:`over-hero`,html:e`
      <article class="st-page" aria-labelledby="story-title">
        <div class="st-progress" aria-hidden="true"><span data-progress></span></div>
        <div class="rp-stage">
        <header class="rp-hero p-hero st-hero" data-st-hero>
          <div class="p-hero-media">
            <div class="media graded">${t(g.cover,{alt:g.coverAlt,sizes:`100vw`,eager:!0,position:g.coverPosition})}</div>
          </div>
          <div class="st-shade" aria-hidden="true"></div>
          <div class="wrap rp-top">
            ${u(h,`/cerita`)}
          </div>
          <div class="wrap rp-hero-in st-hero-in">
            ${y?e`<p class="st-hero-tags" data-reveal="fade"><span class="blade-tag">${y.name}</span></p>`:``}
            <h1 id="story-title" class="st-title" data-reveal="lines" data-delay="80">${r(g)}</h1>
            <p class="st-standfirst" data-reveal="rise" data-delay="160">${g.summary}</p>
            ${S?e`<button type="button" class="st-play" data-reveal="rise" data-delay="220">
              <span class="st-play-ring" aria-hidden="true">${l(`play`)}</span>
              <span>Putar video</span><span class="st-play-time">${g.duration}</span>
            </button>`:``}
            <p class="st-byline" data-reveal="fade" data-delay="260">
              <span>Oleh ${g.contributor}</span><span class="st-byline-meta"><span>${i(g.date)}</span>${S?``:e`<span>${g.minutes} menit baca</span>`}</span>
            </p>
          </div>
        </header>

        <section class="rp-ed st-body" aria-label="Cerita" data-story-body>
          <div class="rp-ed-stage">
            ${d({id:`fr-st`})}
            <div class="wrap">
              <div class="st-prose">
                ${g.body.map(m)}
                <footer class="st-end" data-reveal="rise">
                  <button type="button" class="rp-act" data-share>${l(`share`)}<span data-share-label>Bagikan cerita</span></button>
                </footer>
              </div>
            </div>
          </div>
        </section>
        </div>

        <section class="rp-more" aria-labelledby="more-title">
          <div class="wrap">
            <div class="rp-more-head">
              <h2 id="more-title" class="rp-h2" data-reveal="lines">Cerita <em class="accent">lainnya</em></h2>
            </div>
            <div class="pc-grid">${x.map((e,t)=>a(e,_,{index:t}))}</div>
            <div class="rp-more-foot" data-reveal="rise"><a href="/cerita" class="btn-gold">Lihat semua cerita ${l(`arrow`)}</a></div>
          </div>
          ${d({id:`fr-st-close`,className:`frame--foot`})}
        </section>
      </article>`,mount(e){let t=f(e.querySelector(`[data-st-hero]`),e.querySelector(`[data-story-body]`),[{prop:`--lift-back`,depth:.5,ease:.12},{prop:`--lift-tags`,depth:.8,ease:.12,easeBack:.065},{prop:`--lift-title`,depth:.8,ease:.09,easeBack:.09},{prop:`--lift-foot`,depth:.8,ease:.065,easeBack:.12}]),n=e.querySelector(`[data-progress]`),r=e.querySelector(`[data-story-body]`),i=0,a=()=>{i=0;let e=r.getBoundingClientRect(),t=Math.min(1,Math.max(0,(innerHeight-e.top)/e.height));n.style.transform=`scaleX(${t.toFixed(4)})`},s=()=>{i||=requestAnimationFrame(a)};addEventListener(`scroll`,s,{passive:!0}),addEventListener(`resize`,s),a();let c=e.querySelector(`[data-share-label]`),l=async()=>{let e={title:`${g.title}, Bakul 9`,text:g.summary,url:location.href};if(navigator.share)try{await navigator.share(e)}catch{}else try{await navigator.clipboard.writeText(location.href),c.textContent=`Tautan disalin`,o(`Tautan disalin`),setTimeout(()=>{c.textContent=`Bagikan cerita`},2200)}catch{o(`Tautan tidak bisa disalin`)}},u=e=>{e.target.closest(`[data-share]`)&&l()};return e.addEventListener(`click`,u),()=>{t(),cancelAnimationFrame(i),removeEventListener(`scroll`,s),removeEventListener(`resize`,s),e.removeEventListener(`click`,u)}}}}export{h as render};