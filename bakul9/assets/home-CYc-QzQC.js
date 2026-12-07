import{A as e,S as t,a as n,b as r,c as i,g as a,j as o,n as s,p as c,r as l,s as u,t as d,y as f}from"./index-HdXz3VzD.js";import{r as p}from"./frame-TOCy6qMI.js";import{t as m}from"./deck-CRJWYKBj.js";import{t as h}from"./rise-CGyyNYlz.js";import{t as g}from"./standards-Bj7DfxaF.js";var _={keluarga:{image:`pilarKeluarga`,head:e`Satu meja, <em class="poster-em">semua kebagian</em>`,layout:`tr`,position:`50% 40%`},berdua:{image:`pilarBerdua`,head:e`Meja <em class="poster-em">untuk dua</em>, tanpa buru-buru`,layout:`br`,position:`50% 40%`},sendiri:{image:`pilarSendiri`,head:e`Datang <em class="poster-em">sendiri</em>, tetap dijamu`,layout:`tc`,position:`50% 40%`}},v=6e3,y=e=>String(e).padStart(2,`0`),b=t=>{let n=0,r=(t,r)=>t.split(` `).map((t,i)=>e`${i?` `:``}<span class="cw"><span class="cwi${r&&i===0?` cover-em`:``}" style="--i:${n++}">${t}</span></span>`);return e`${r(t[0],!0)}${t[1]?e`<br />${r(t[1],!1)}`:``}`},x=`cubic-bezier(0.45, 0, 0.55, 1)`,S=`cubic-bezier(0.65, 0, 0.35, 1)`,C=e=>Math.max(0,Math.min(1,e)),w=e=>e*e*e*(e*(e*6-15)+10),T={bilah:{dur:2100,build(e){let t=[];for(let n=0;n<=60;n+=1){let r=n/60,i=[`0% 100%`];for(let t=0;t<9;t+=1){let n=((1-w(C((r-(e>0?t:8-t)*.035)/.72)))*100).toFixed(2);i.push(`${(t/9*100).toFixed(2)}% ${n}%`,`${((t+1)/9*100).toFixed(2)}% ${n}%`)}i.push(`100% 100%`),t.push({clipPath:`polygon(${i.join(`,`)})`,offset:r})}return{b:[t,{easing:`linear`}],a:[[{transform:`scale(1)`,opacity:1},{transform:`scale(1.05)`,opacity:.5}],{easing:x}]}}},tirai:{dur:1900,build(e){return{b:[[{clipPath:e>0?`inset(0 0 0 85%)`:`inset(0 85% 0 0)`,transform:`translate3d(${e*15}%, 0, 0)`},{clipPath:`inset(0 0 0 0)`,transform:`translate3d(0, 0, 0)`}],{easing:S}],a:[[{transform:`translate3d(0, 0, 0)`,opacity:1},{transform:`translate3d(${-e*8}%, 0, 0)`,opacity:.55}],{easing:S}]}}},fokus:{dur:2200,build(){return{b:[[{opacity:0,filter:`blur(14px)`,transform:`scale(1.06)`},{opacity:1,filter:`blur(0px)`,transform:`scale(1)`}],{easing:x}],a:[[{filter:`blur(0px)`,transform:`scale(1)`},{filter:`blur(6px)`,transform:`scale(1.03)`}],{easing:x}]}}}},E=()=>{let e=new URLSearchParams(location.search).get(`fx`);return T[e]?e:`bilah`},D=n=>e`
  <section class="cover" data-cover data-fx="${E()}" aria-roledescription="carousel" aria-label="Pilihan editor dan tempat dalam seleksi" style="--interval:${v}ms">
    <h1 class="visually-hidden">Bakul 9, panduan kuliner Indonesia</h1>
    <div class="cover-media">
      ${n.map((n,r)=>e`
        <div class="cover-slide media graded ${r===0?`is-active`:``}" data-vt="${n.restaurant.slug}" style="--pos:${n.position}; --pos-m:${n.mobilePosition||n.position}; --vig:${n.vignette??.4}" ${r?e`aria-hidden="true"`:``}>
          ${t(n.image,{alt:n.alt,sizes:`100vw`,eager:r===0})}
        </div>`)}
    </div>
    <div class="cover-shade" aria-hidden="true"></div>
    <div class="cover-body wrap">
      <!-- Pager: small chevrons either side of the counter, beside the title -->
      <div class="cover-count cover-nav">
        <button type="button" class="cover-arrow" data-cover-prev aria-label="Tempat sebelumnya"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M14.5 6 8.5 12l6 6"/></svg></button>
        <p class="cover-count-num"><span class="cover-count-roll"><span data-cover-current>01</span></span><span class="cover-count-total"> / ${y(n.length)}</span></p>
        <button type="button" class="cover-arrow" data-cover-next aria-label="Tempat berikutnya"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="m9.5 6 6 6-6 6"/></svg></button>
      </div>
      ${n.map((t,i)=>{let a=t.restaurant;return e`<div class="cover-set ${i===0?`is-active`:``}" data-slide="${i}" role="group" aria-roledescription="slide" aria-label="${i+1} dari ${n.length}: ${a.name}" ${i?e`aria-hidden="true" inert`:``}>
          <div class="cover-mask"><h2 class="cover-name">${b(t.lines||[a.name])}</h2></div>
          <p class="cover-rating">${r(a.stars,`cover-stars`)}</p>
        </div>`})}
      <!-- Foot: pinned to the bottom so it never pushes the title off centre.
           Location, copy and arrows share one top line. -->
      <div class="cover-foot">
        ${n.map((t,n)=>{let r=t.restaurant;return e`<div class="cover-set ${n===0?`is-active`:``}" data-slide="${n}" ${n?e`aria-hidden="true" inert`:``}>
            <p class="cover-place">${f(`pin`)}${r.area}, ${r.city}</p>
            <div class="cover-copy">
              <p class="cover-desc">${r.note}</p>
              <a href="/tempat/${r.slug}" class="cover-read" data-vt-link="${r.slug}">Baca ulasan<span class="visually-hidden"> ${r.name}</span></a>
            </div>
          </div>`})}
      </div>
    </div>
  </section>`,O=e=>{let t=e.querySelector(`[data-cover]`);if(!t)return()=>{};let n=[...t.querySelectorAll(`.cover-slide`)],r=[...t.querySelectorAll(`.cover-set`)],i=t.querySelector(`.cover-count-roll`),a=T[t.dataset.fx]||T.bilah,s=n.length,c=0,l=null,u=null,d=null,f=!1,p=(e,t,n)=>{t.classList.add(`is-entering`),t.removeAttribute(`aria-hidden`);let r=[],i=!1,s=()=>{i||(i=!0,r.forEach(e=>e.cancel()),e.classList.remove(`is-active`),e.setAttribute(`aria-hidden`,`true`),t.classList.remove(`is-entering`),t.classList.add(`is-active`),d=null)};if(o()||!t.animate){s();return}let c=a.build(n),l={duration:a.dur,fill:`both`};r=[t.animate(c.b[0],{...l,...c.b[1]}),e.animate(c.a[0],{...l,...c.a[1]})],r[0].finished.then(s,()=>{}),d={finish:s}},m=(e,t)=>{r.forEach(n=>{let r=Number(n.dataset.slide);n.classList.toggle(`is-active`,r===e),n.classList.toggle(`is-leaving`,r===t),n.toggleAttribute(`inert`,r!==e),r===e?n.removeAttribute(`aria-hidden`):n.setAttribute(`aria-hidden`,`true`)}),clearTimeout(u),u=setTimeout(()=>r.forEach(e=>e.classList.remove(`is-leaving`)),1300)},h=(e,t)=>{[...i.children].slice(0,-1).forEach(e=>e.remove());let n=i.lastElementChild;if(o()){n.textContent=y(e+1);return}let r=document.createElement(`span`);r.textContent=y(e+1),r.setAttribute(`data-cover-current`,``),n.removeAttribute(`data-cover-current`),i.append(r);let a={duration:1100,easing:`cubic-bezier(0.65, 0, 0.35, 1)`,fill:`both`};n.animate([{transform:`translateY(0)`},{transform:`translateY(${-t*110}%)`}],a).finished.then(()=>n.remove(),()=>{}),r.animate([{transform:`translateY(${t*110}%)`},{transform:`none`}],{...a,delay:150})},g=(e,t=1)=>{let r=c,i=(e+s)%s;i!==r&&(d?.finish(),c=i,p(n[r],n[i],t),m(i,r),h(i,t))};r.filter(e=>e.dataset.slide===`0`).forEach(e=>{e.classList.remove(`is-active`),e.offsetWidth,requestAnimationFrame(()=>e.classList.add(`is-active`))});let _=()=>{clearTimeout(l),f||document.hidden||(l=setTimeout(()=>{g(c+1,1),_()},v))},b=e=>{f=e,_()},x=e=>{g(c+e,e),_()},S=t.querySelector(`.cover-nav`),C=e=>{e.target.closest(`[data-cover-prev]`)&&x(-1),e.target.closest(`[data-cover-next]`)&&x(1)},w=e=>{if(!e.target.closest(`.cover-nav`))return;let t={ArrowRight:1,ArrowLeft:-1}[e.key];t&&(e.preventDefault(),x(t))},E=null,D=e=>{E=e.touches[0].clientX},O=e=>{if(E==null)return;let t=e.changedTouches[0].clientX-E;Math.abs(t)>50&&x(t<0?1:-1),E=null},k=()=>b(!0),A=()=>b(t.contains(document.activeElement)&&document.activeElement.matches(`:focus-visible`)),j=e=>{e.target.matches(`:focus-visible`)&&b(!0)},M=e=>{t.contains(e.relatedTarget)||b(!1)},N=()=>_();return t.addEventListener(`click`,C),t.addEventListener(`keydown`,w),t.addEventListener(`touchstart`,D,{passive:!0}),t.addEventListener(`touchend`,O),S.addEventListener(`pointerenter`,k),S.addEventListener(`pointerleave`,A),t.addEventListener(`focusin`,j),t.addEventListener(`focusout`,M),document.addEventListener(`visibilitychange`,N),_(),()=>{clearTimeout(l),clearTimeout(u),d?.finish(),document.removeEventListener(`visibilitychange`,N)}},k=n=>e`
  <section class="doors" aria-labelledby="doors-title">
    <div class="ma-stage wrap">
      ${p({id:`fr-ma`})}
      <div class="ma">
      <h2 id="doors-title" class="ma-title" data-reveal="lines">Kami menilai,<br />bukan <em class="accent">memuji</em></h2>
      <div class="ma-copy" data-reveal="rise" data-delay="200">
        <p>Bakul 9 adalah lembaga penilai tempat makan di Indonesia. Setiap tempat kami datangi tanpa pemberitahuan, kami bayar sendiri, lalu kami catat dengan 9 kriteria. Hasilnya kami susun menurut siapa yang duduk di meja: bareng keluarga, berdua, atau sendiri.</p>
        <a href="/tentang" class="btn-gold ma-more">Lihat detail ${f(`arrow`)}</a>
      </div>
      </div>
    </div>
    <ul class="deck" data-reveal="deal" data-deck role="list" aria-label="Tiga koleksi">
      ${g.map((r,i)=>{let a=_[r.id];return e`<li class="poster poster--${a.layout}" style="--k:${i}">
          <a href="/panduan?momen=${r.id}" class="poster-link">
            <span class="poster-media media">${t(a.image,{alt:``,sizes:`(min-width: 760px) 26vw, 78vw`,position:a.position})}</span>
            <span class="poster-shade" aria-hidden="true"></span>
            <span class="poster-glare" aria-hidden="true"></span>
            <h3 class="poster-head">${a.head}</h3>
            <span class="poster-tag">
              <span class="poster-tag-name">${r.short}</span>
              <span class="poster-tag-count"><b>${n[r.id]||0}</b> tempat</span>
              <span class="poster-tag-go" aria-hidden="true">${f(`arrow`)}</span>
            </span>
          </a>
        </li>`})}
    </ul>
  </section>`,A=e=>h(e.querySelector(`[data-cover]`),e.querySelector(`.doors`),[{prop:`--lift-count`,depth:.5,ease:.12},{prop:`--lift-title`,depth:.68,ease:.07},{prop:`--lift-rating`,depth:.78,ease:.055},{prop:`--lift-foot`,depth:.95,ease:.09}]),j=(n,r,o)=>{let s=r.find(e=>e.id===n.pillar),c=n.format===`video`;return e`<li class="blade${o===0?` is-open`:``}">
    <a href="/cerita/${n.slug}" class="blade-link">
      <span class="blade-media media graded">${t(n.cover,{alt:``,sizes:`(min-width: 960px) 30rem, 78vw`,ratio:.8,max:1080})}</span>
      <span class="blade-shade" aria-hidden="true"></span>
      <span class="blade-strip" aria-hidden="true">
        <span class="blade-no">${y(o+1)}</span>
        <span class="blade-short">${n.short||n.title}</span>
      </span>
      <span class="blade-body">
        <span class="blade-tags">
          ${s?e`<span class="blade-tag">${s.name}</span>`:``}
          ${c?e`<span class="blade-tag">${f(`play`)}Video</span>`:``}
        </span>
        <span class="blade-text">
          <span class="blade-date t-meta">${a(n.date)}</span>
          <h3 class="blade-title">${i(n)}</h3>
          <span class="blade-summary">${n.summary}</span>
          <span class="blade-foot">
            <span class="blade-cta">${c?`Tonton video`:`Baca cerita`} ${f(`arrow`)}</span>
            <span class="blade-length">${c?n.duration:`${n.minutes} menit baca`}</span>
          </span>
        </span>
      </span>
    </a>
  </li>`},M=(t,n)=>e`
  <section class="kitchen section" aria-labelledby="kitchen-title">
    <div class="wrap kitchen-grid">
      <div class="kitchen-intro">
        <div class="kitchen-head">
          <h2 id="kitchen-title" class="kitchen-title" data-reveal="lines">Cerita dari<br /><em class="accent">Dapur</em></h2>
          <p class="kitchen-copy" data-reveal="rise" data-delay="150">Juru masak, hidangan, dan teknik di balik tempat-tempat dalam seleksi kami. Setiap cerita kami tulis setelah melihat langsung prosesnya di dapur, dari bahan pertama sampai hidangan tersaji.</p>
        </div>
        <a href="/cerita" class="btn-gold btn-gold--lg kitchen-all" data-reveal="rise" data-delay="250">Lihat semua cerita ${f(`arrow`)}</a>
      </div>
      <ul class="blades" data-blades role="list" aria-label="Tiga cerita terbaru" data-reveal="rise" data-delay="120">
        ${t.slice(0,3).map((e,t)=>j(e,n,t))}
      </ul>
    </div>
  </section>`,N=e=>{let t=e.querySelector(`[data-blades]`);if(!t)return()=>{};let n=[...t.querySelectorAll(`.blade`)],r=window.matchMedia(`(min-width: 960px)`),i=e=>{e&&!e.classList.contains(`is-open`)&&n.forEach(t=>t.classList.toggle(`is-open`,t===e))},a=e=>{e.pointerType===`mouse`&&r.matches&&i(e.target.closest(`.blade`))},o=e=>{r.matches&&i(e.target.closest(`.blade`))},s=e=>{let t=e.target.closest(`.blade`);r.matches&&t&&!t.classList.contains(`is-open`)&&(e.preventDefault(),i(t))};return t.addEventListener(`pointerover`,a),t.addEventListener(`focusin`,o),t.addEventListener(`click`,s),()=>{t.removeEventListener(`pointerover`,a),t.removeEventListener(`focusin`,o),t.removeEventListener(`click`,s)}},P=5,F=n=>e`<li class="taste">
    <a href="/tempat/${n.slug}" class="taste-link" data-vt-link="${n.slug}">
      <span class="taste-media media" data-vt="${n.slug}">${t(n.hero,{alt:``,sizes:`(min-width: 760px) 19rem, 68vw`,ratio:.75,max:1080})}</span>
      <span class="taste-shade" aria-hidden="true"></span>
      <span class="taste-body">
        ${r(n.stars,`taste-stars`)}
        <span class="taste-name">${n.name}</span>
        <span class="taste-place">${f(`pin`)}${n.area}, ${n.city}</span>
      </span>
    </a>
    <span class="taste-save">${c(n,{variant:`icon`})}</span>
  </li>`,I=(n,r)=>{let i=n.filter(e=>!r.includes(e.slug)).sort((e,t)=>t.stars-e.stars).slice(0,P),a=n.filter(e=>!i.includes(e)).slice(0,3);return e`
  <section class="explore section" aria-labelledby="explore-title" data-explore>
    <div class="wrap explore-head">
      <div class="explore-copy">
        <h2 id="explore-title" class="explore-title" data-reveal="lines">Cari meja <em class="accent">berikutnya</em></h2>
      </div>
      <!-- Right column: the description, with the arrows under it -->
      <div class="explore-side">
        <p class="explore-text" data-reveal="rise" data-delay="150">Yang tampil di sini baru sebagian. Di Panduan, setiap tempat punya tingkat, catatan 9 kriteria, dan cerita dari kunjungan kami.</p>
        <div class="explore-nav">
        <button type="button" class="explore-arrow" data-explore-prev aria-label="Tempat sebelumnya" disabled><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M14.5 6 8.5 12l6 6"/></svg></button>
        <button type="button" class="explore-arrow" data-explore-next aria-label="Tempat berikutnya"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="m9.5 6 6 6-6 6"/></svg></button>
        </div>
      </div>
    </div>
    <ul class="explore-track" data-explore-track role="list" aria-label="Sebagian tempat dalam Panduan">
      ${i.map(F)}
      <li class="taste taste--all">
        <a href="/panduan" class="taste-all">
          <span class="taste-all-fan" aria-hidden="true">${a.map(n=>e`<span class="taste-all-thumb media">${t(n.hero,{alt:``,sizes:`8rem`,ratio:.8,max:480})}</span>`)}</span>
          <span class="taste-all-foot">
            <span class="taste-all-title">Lihat semua <em class="accent">tempat</em></span>
            <span class="taste-all-go" aria-hidden="true">${f(`arrow`)}</span>
          </span>
        </a>
      </li>
    </ul>
      ${p({id:`fr-close`,className:`frame--foot`})}
  </section>`},L=e=>{let t=e.querySelector(`[data-explore]`);if(!t)return()=>{};let n=t.querySelector(`[data-explore-track]`),r=t.querySelector(`[data-explore-prev]`),i=t.querySelector(`[data-explore-next]`),a=()=>{let e=n.querySelector(`.taste`),t=parseFloat(getComputedStyle(n).columnGap)||0;return e?e.getBoundingClientRect().width+t:n.clientWidth*.8},s=()=>{let e=n.scrollWidth-n.clientWidth,t=n.scrollLeft;r.disabled=t<=2,i.disabled=t>=e-2},c=e=>n.scrollBy({left:e*a(),behavior:o()?`auto`:`smooth`});return r.addEventListener(`click`,()=>c(-1)),i.addEventListener(`click`,()=>c(1)),n.addEventListener(`scroll`,s,{passive:!0}),addEventListener(`resize`,s),s(),()=>removeEventListener(`resize`,s)};async function R(){let[t,r,i,a]=await Promise.all([s(),n(),l(),u({})]),o=d();return{title:``,theme:`over-hero`,html:e`<div class="cover-stage">${D(t)}${k(o)}</div>${M(r,i)}${I(a,t.map(e=>e.slug))}`,mount(e){let t=O(e),n=L(e),r=m(e),i=A(e),a=N(e);return()=>{t(),n(),r(),i(),a()}}}}export{R as render};