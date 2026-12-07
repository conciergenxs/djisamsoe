import{S as e,_ as t,a as n,b as r,f as i,g as a,i as o,m as s,n as c,p as l,t as u,v as d}from"./index-BLDnGIt8.js";import{c as f,n as p,o as m,s as h,t as g}from"./motion-Oz3-t8rh.js";import{render as _}from"./not-found-BHOnMHHD.js";var v=(e,t,n)=>e.split(` `).map((e,i)=>r`${i?` `:``}<span class="w"><i style="--d:${n+i*t}">${e}</i></span>`),y=(e,t=``)=>r`<ul class="nc-tags ${t}">${e.map(e=>r`<li>${e}</li>`)}</ul>`,b=e=>`${Math.round(e/60)} menit`,x=(e,t)=>`https://cdn-images.dzcdn.net/images/cover/${e}/${t}x${t}-000000-80-0-0.jpg`,S=e=>{let t=s(e.id);return r`
  <section class="chh" data-item="${t.id}" aria-labelledby="chh-title">
    <div class="chh-bg" aria-hidden="true">
      <img src="${o(t.photo,2e3,1250)}" alt="" />
      <video class="chh-v" muted loop playsinline preload="none" data-src="${t.video}"></video>
    </div>
    <a class="chh-back" href="/" data-back><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m14.5 6-6 6 6 6"/></svg><span>Kembali ke A Wave</span></a>
    <div class="chh-ld bn-in">
      <p class="chh-top bn-fade" style="--d:200"><span class="bn-k"><i>A Wave</i>${e.short}</span><span class="chh-new">Episode terbaru</span></p>
      <h1 id="chh-title" class="bn-t chh-t">${v(t.title,55,320)}</h1>
      <div class="chh-more bn-fade" style="--d:600"><div>
        ${y([`Episode ${t.no}`,b(t.duration)],`chh-tags`)}
        <p class="bn-d">${t.desc}</p>
      </div></div>
      <div class="bn-row bn-fade" style="--d:740">${u(t,{cls:`btn btn--w`,text:`Play episode`})}</div>
    </div>
  </section>`},C=e=>r`
  <section class="ch-sec" aria-labelledby="eps-title">
    <div class="sec-head">
      <h2 id="eps-title" class="h3 ch-h rise" data-reveal>${v(`Semua episode`,80,0)}</h2>
    </div>
    <div class="eps">${l(e.id).map((e,t)=>r`<div class="ep" data-video="${e.video}" style="--i:${t%4}" data-reveal>${m(e)}${f(`ept-${e.id}`,`nc-fx`,1)}</div>`)}</div>
  </section>`,w=(e,t)=>r`
  <ol class="tl">${e.tracks.map((n,i)=>r`
    <li class="tl-r" data-track-row="${e.id}:${i}">
      <span class="tl-n">${String(i+1).padStart(2,`0`)}</span>
      <img class="tl-art" src="${x(n.art,112)}" alt="" loading="lazy" width="48" height="48" />
      <span class="tl-t"><b>${n.title}</b><span>${n.artist}</span></span>
      <span class="tl-d">${c(n.duration)}</span>
      ${t?u(e,{cls:`pb pb--sm`,track:i,label:`${n.title} oleh ${n.artist}`}):``}
    </li>`)}</ol>`,T=e=>[`${e.tracks.length} lagu`,b(e.duration)],E=(e,t)=>r`
  <article class="plc" data-pl="${e.id}" style="--i:${t%4}" data-reveal>
    ${h(e)}
    <div class="nc-body">
      <h3 class="nc-t"><button class="plc-open" type="button" aria-haspopup="dialog">${e.title}</button></h3>
      ${y(T(e))}
    </div>
    ${f(`ept-${e.id}`,`nc-fx`,1)}
  </article>`,D=e=>r`
  <dialog class="plm" aria-labelledby="plm-t">
    <div class="plm-bg" aria-hidden="true"><img src="${o(e.photo,900,900)}" alt="" /></div>
    <button class="plm-x" type="button" aria-label="Tutup"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
    <div class="plm-in">
      <div class="plm-side">
        ${h(e)}
        ${y(T(e),`plm-tags`)}
        <h2 id="plm-t" class="plm-t">${e.title}</h2>
        <p class="plm-o">${e.occasion}</p>
        ${u(e,{cls:`btn btn--w`,text:`Play playlist`})}
      </div>
      <div class="plm-list">${w(e,!0)}</div>
    </div>
  </dialog>`,O=e=>r`
  <section class="ch-sec" aria-labelledby="pls-title">
    <div class="sec-head">
      <h2 id="pls-title" class="h3 ch-h rise" data-reveal>${v(`Semua playlist`,80,0)}</h2>
    </div>
    <div class="plcs">${a(e.id).map(E)}</div>
  </section>`,k=(e,t)=>t===`playlists`?O(e):C(e),A=(t,n,r,i)=>{let o=a(n.id).find(e=>e.id===r);if(!o)return null;let s=document.createElement(`div`);s.innerHTML=D(o).toString();let c=s.firstElementChild;t.append(c),document.documentElement.classList.add(`has-modal`),c.showModal(),document.dispatchEvent(new CustomEvent(`awave:sync`));let l=!1,u=()=>{l||(l=!0,c.classList.add(`is-closing`),setTimeout(()=>{c.close(),c.remove(),document.documentElement.classList.remove(`has-modal`),i?.focus({preventScroll:!0})},e()?0:240))};return c.addEventListener(`cancel`,e=>{e.preventDefault(),u()}),c.addEventListener(`click`,e=>{(e.target===c||e.target.closest(`.plm-x`))&&u()}),u},j=(e,t)=>r`
  <div class="ctabs-bar">
    <nav class="ctabs" aria-label="Isi channel" data-on="${t}">
      <span class="ctabs-scale" aria-hidden="true"><span class="ctabs-ticks"></span></span>
      <span class="ctabs-needle" aria-hidden="true"></span>
      ${[[`podcasts`,`Podcasts`],[`playlists`,`Playlists`]].map(([n,i])=>r`
        <a class="ctab${t===n?` is-on`:``}" href="/${e.id}?tab=${n}" ${t===n?r`aria-current="page"`:``}>${i}</a>`)}
    </nav>
  </div>`,M=r=>{let i=t(`.chh-v`,r);if(!i||e())return()=>{};let a=t(`.chh`,r),o=!1,s=new IntersectionObserver(([e])=>{e.isIntersecting?(o||(o=!0,i.src=i.dataset.src,i.addEventListener(`playing`,()=>a.classList.add(`has-clip`),{once:!0})),i.play().catch(()=>{})):i.pause()},{threshold:.2});s.observe(a);let c=t(`.chh-ld`,a),l=0,u=!1,d=t(`.chh-t`,a),f=e=>{e&&a.style.setProperty(`--lift`,`${Math.round(d.offsetHeight*.32)}px`),a.classList.toggle(`is-settled`,e)},p=()=>{clearTimeout(l),!u&&!i.paused&&(l=setTimeout(()=>f(!0),4500))},m=()=>{u=!0,clearTimeout(l),f(!1)},h=()=>{u=!1,p()};i.addEventListener(`playing`,p),i.addEventListener(`pause`,()=>{clearTimeout(l),f(!1)}),c.addEventListener(`pointerenter`,m),c.addEventListener(`pointerleave`,h),c.addEventListener(`focusin`,m),c.addEventListener(`focusout`,h);let g=n(e=>{e.playing&&e.item?.kind===`episode`&&i.pause()});return()=>{s.disconnect(),g(),clearTimeout(l),i.pause(),i.removeAttribute(`src`)}},N=n=>{if(e()||!matchMedia(`(hover: hover) and (pointer: fine)`).matches)return()=>{};let r=d(`.ep`,n).map(e=>{let n=t(`.nc-media`,e),r=0,i=null,a=()=>{r=setTimeout(()=>{i=document.createElement(`video`),Object.assign(i,{muted:!0,loop:!0,playsInline:!0,src:e.dataset.video,className:`ep-v`}),i.addEventListener(`playing`,()=>i?.classList.add(`is-on`),{once:!0}),n.append(i),i.play().catch(()=>{})},350)},o=()=>{clearTimeout(r),i?.remove(),i=null};return e.addEventListener(`mouseenter`,a),e.addEventListener(`mouseleave`,o),()=>{o(),e.removeEventListener(`mouseenter`,a),e.removeEventListener(`mouseleave`,o)}});return()=>r.forEach(e=>e())},P=e=>{let n=t(`.ctabs`,e),r=n&&t(`.ctab.is-on`,n);r&&n.style.setProperty(`--x`,`${r.offsetLeft+r.offsetWidth/2}px`)},F=n=>{let r=t(`.paper--ch`,n),i=t(`.chh`,n),a=matchMedia(`(min-width: 861px)`);if(!r||!i||e())return()=>{};let o=0,s=()=>{if(o=0,!a.matches){r.style.removeProperty(`--pin`),i.style.removeProperty(`--out`);return}let e=innerHeight,t=r.getBoundingClientRect().top,n=Math.max(0,Math.min(1,(e-t)/(e*.67)));r.style.setProperty(`--pin`,(n*n*(3-2*n)).toFixed(3));let s=i.offsetHeight,c=i.getBoundingClientRect().top;i.style.setProperty(`--out`,Math.max(0,Math.min(1,1-(t-c)/s)).toFixed(3))},c=()=>{o||=requestAnimationFrame(s)};return addEventListener(`scroll`,c,{passive:!0}),addEventListener(`resize`,c),s(),()=>{cancelAnimationFrame(o),removeEventListener(`scroll`,c),removeEventListener(`resize`,c)}},I=32,L=(e,t,n,r,i,a)=>{let o=[],s=(e,t,n,a,s,c,l,u)=>{for(let d=0;d<=I;d++){let f=d/I,p=Math.sin(Math.PI*f)*(i+r*Math.sin(f*Math.PI*2*l+u));o.push(`${(e+(n-e)*f+s*p).toFixed(1)} ${(t+(a-t)*f+c*p).toFixed(1)}`)}},c=a,l=``;return s(c,0,e-c,0,0,1,2,n*2.2),l+=`M${o.join(`L`)}Q${e} 0 ${e} ${c}`,o.length=0,s(e,c,e,t-c,-1,0,1.5,n*1.9+1.3),l+=`L${o.join(`L`)}Q${e} ${t} ${e-c} ${t}`,o.length=0,s(e-c,t,c,t,0,-1,2,n*2.1+2.6),l+=`L${o.join(`L`)}Q0 ${t} 0 ${t-c}`,o.length=0,s(0,t-c,0,c,1,0,1.5,n*2.4+3.9),l+=`L${o.join(`L`)}Q0 0 ${c} 0Z`,`path('${l}')`},R=n=>{let r=t(`.eps, .plcs`,n);if(!r||e()||!matchMedia(`(hover: hover) and (pointer: fine)`).matches)return()=>{};let i=d(`.ep, .plc`,r).map((e,n)=>{let r=t(`filter[id^="ept-"]`,e),i=e.classList.contains(`ep`)?t(`.nc-media`,e):null;return{el:e,i:n,t:t(`.nc-t`,e),disp:t(`feDisplacementMap`,r),turb:t(`feTurbulence`,r),fid:r.id,amp:0,on:!1,media:i,shape:0}}),a=null,o=0,s=0,c=0,l=0,u=0,f=0,p=e=>{f=0;let t=e/1e3;u+=(Math.min(80,Math.hypot(o-c,s-l))-u)*.12,c+=(o-c)*.17,l+=(s-l)*.17;let n=!1;i.forEach(e=>{let r=e===a?9+Math.min(60,u)*.2:0;if(e.amp+=(r-e.amp)*(r>e.amp?.22:.07),e.media){if(e.shape+=(+(e===a)-e.shape)*.12,e.shape<.01&&e!==a)e.media.style.clipPath&&(e.media.style.clipPath=``),e.shape=0;else{let r=e.media.offsetWidth,i=e.media.offsetHeight;r&&i&&(e.media.style.clipPath=L(r,i,t,(.6+Math.min(e.amp,25)*.05)*e.shape,Math.min(r,i)*.014*e.shape,10)),n=!0}}e.amp<.15&&!r?e.on&&=(e.t.style.filter=``,e.disp.setAttribute(`scale`,`0`),!1):(n=!0,e.on||=(e.t.style.filter=`url(#${e.fid})`,!0),e.disp.setAttribute(`scale`,e.amp.toFixed(1)),e.turb.setAttribute(`baseFrequency`,`0.0018 ${(.024+Math.sin(t*1.4+e.i)*.007).toFixed(4)}`))}),n&&(f=requestAnimationFrame(p))},m=()=>{f||=requestAnimationFrame(p)},h=e=>{e!==a&&(!a&&e&&(c=o,l=s),a=e,i.forEach(e=>e.el.classList.toggle(`is-hot`,e===a)))},g=e=>{if(e.pointerType!==`mouse`)return;o=e.clientX,s=e.clientY;let t=e.target.closest(`.ep, .plc`);h(t&&i.find(e=>e.el===t)||null),m()},_=()=>{h(null),m()};return r.addEventListener(`pointermove`,g),r.addEventListener(`pointerleave`,_),()=>{cancelAnimationFrame(f),r.removeEventListener(`pointermove`,g),r.removeEventListener(`pointerleave`,_)}},z=e=>{let n=i(e.params.channel);if(!n)return _(e);let a=e.query.get(`tab`)===`playlists`?`playlists`:`podcasts`;return{title:n.name,html:r`
    <div class="chh-pin">${S(n)}</div>
    <div class="paper paper--ch">
      <div class="ch-sheet" aria-hidden="true"></div>
      ${j(n,a)}
      <div class="panel" id="panel">${k(n,a)}</div>
    </div>`,mount(e){let r=[],i=()=>{r.forEach(e=>e()),r=[g(e),p(e),N(e),R(e)]};i();let a=M(e),o=F(e);P(e),requestAnimationFrame(()=>t(`.ctabs`,e)?.classList.add(`is-ready`));let s=()=>P(e);addEventListener(`resize`,s),document.fonts?.ready.then(()=>P(e));let c=e=>{let n=e.target.closest(`.tl-r`);n&&!e.target.closest(`a, button`)&&t(`.pb`,n)?.click()};e.addEventListener(`click`,c);let l=null,u=r=>{let i=r.target.closest(`.plc`);!i||r.target.closest(`a, button`)&&!r.target.closest(`.plc-open`)||(r.stopPropagation(),l=A(e,n,i.dataset.pl,t(`.plc-open`,i)))};return e.addEventListener(`click`,u,!0),{cleanup:()=>{r.forEach(e=>e()),a(),o(),removeEventListener(`resize`,s),e.removeEventListener(`click`,c),e.removeEventListener(`click`,u,!0),l?.()},update(r){let a=r.query.get(`tab`)===`playlists`?`playlists`:`podcasts`,o=t(`.ctabs`,e);o.dataset.on=a,d(`.ctab`,o).forEach(e=>{let t=e.getAttribute(`href`).endsWith(`tab=${a}`);e.classList.toggle(`is-on`,t),t?e.setAttribute(`aria-current`,`page`):e.removeAttribute(`aria-current`)}),P(e),t(`#panel`,e).innerHTML=k(n,a).toString(),i(),document.dispatchEvent(new CustomEvent(`awave:sync`));let s=t(`.ctabs-bar`,e).getBoundingClientRect(),c=t(`#panel`,e).getBoundingClientRect().top;c<s.bottom&&window.scrollTo({top:window.scrollY+c-s.bottom,behavior:`instant`}),t(`.ctab.is-on`,e)?.focus({preventScroll:!0})}}}}};export{z as render};