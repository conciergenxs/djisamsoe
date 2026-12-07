import{b as e,c as t,l as n,s as r,u as i}from"./index-BLDnGIt8.js";import{a,n as o,o as s,t as c}from"./motion-Oz3-t8rh.js";var l=l=>{let u=l.path.replace(/\/$/,``)===`/podcast`,d=u?`Podcast`:`Playlist`,f=u?n:t,p=[...f,...(u?r:i).filter(e=>!f.includes(e))];return{title:d,html:e`
    <div class="paper lib">
      <header class="lib-head">
        <nav class="crumb" aria-label="Lokasi"><a href="/">A Wave</a><i aria-hidden="true">/</i><span aria-current="page">${d}</span></nav>
        <h1 class="lib-t">${d} di <em>A Wave</em></h1>
        <p>${u?`${p.length} episode dari tiga channel.`:`${p.length} playlist dari tiga channel.`}</p>
      </header>
      <div class="lib-grid">${p.map(u?s:a)}</div>
    </div>`,mount(e){let t=o(e),n=c(e);return()=>{t(),n()}}}};export{l as render};