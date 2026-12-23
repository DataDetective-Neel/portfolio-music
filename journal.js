(()=>{
const put=(node,html,pos='beforeend')=>node.insertAdjacentHTML(pos,html)
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const path=d=>'<path d="'+d+'"/>'
const dot=(x,y,r)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'"/>'
const box=(x,y,w,h)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="2"/>'
const motion=s=>'<g class="moving">'+s+'</g>'
const earth=dot(85,80,54)+path('M35 61Q85 80 135 61M31 80H139M85 26Q25 68 85 134Q145 68 85 26M85 26V130')
const art={
pipe:path('M20 50H72Q85 50 85 35T98 20H148Q160 20 160 35T173 50H220M72 50Q85 50 85 65T98 80H148Q160 80 160 65T173 50')+many(4,i=>dot([20,120,120,220][i],[50,20,80,50][i],9))+motion(path('M115 20l4 4 7-9M115 80l4 4 7-9')),
geo:many(12,i=>'<ellipse cx="91" cy="54" rx="'+(12+i*10)+'" ry="'+(5+i*5)+'" transform="rotate('+(-20+i*2)+' 91 54)"/>')+path('M62 62Q124 -4 181 37L149 77Z')+motion(dot(62,62,6)+dot(181,37,6)+dot(149,77,6)),
coe:box(62,13,116,77)+many(3,i=>box(76,27+i*21,12,12)+path('M98 '+(33+i*21)+'h61')+motion(path('M78 '+(32+i*21)+'l5 4 10-12')))+many(6,i=>path('M'+(78+i*16)+' 7v12')),
aero:earth+'<g transform="rotate(28 169 27)">'+box(158,16,22,22)+box(125,20,33,14)+box(180,20,33,14)+path('M169 38v12')+'</g>'+motion(path('M161 42L92 66L129 90Z')),
doc:box(78,9,84,82)+path('M88 22h34M88 28h43')+many(6,i=>path('M88 '+(40+i*8)+'h62'))+motion(path('M88 49h44M101 73h49')),
ib:many(5,i=>path('M'+(i*50)+' 0l-60 100'))+path('M0 50H240M0 88H240')+dot(86,32,6)+path('M86 38v21l-8 16M86 59l9 16M75 48h22')+box(141,50,46,18)+dot(150,72,4)+dot(177,72,4)+motion(box(68,18,36,63)+box(135,44,58,37)),
pcb:box(94,24,52,52)+box(102,32,36,36)+many(6,i=>path('M94 '+(30+i*8)+'h-'+(12+i*5)+'l-20 -20H10M146 '+(30+i*8)+'h'+(12+i*5)+'l20 20H230'))+motion(dot(120,50,9)+path('M10 26H52L72 46H94')),
syn:box(72,19,111,52)+many(5,i=>box(79+20*i,26,16,20))+dot(96,76,8)+dot(161,76,8)+path('M12 85H230M74 57H181')+motion(many(3,i=>path('M'+(61-i*12)+' 24q-20 20 0 40')))
}
const seen=new Set(),read=new Set()
let notes=0
document.addEventListener('played',()=>notes++)
document.querySelectorAll('[data-project]').forEach(b=>{
 const id=b.dataset.project,svg=b.querySelector('svg:first-child')
 if(art[id])svg.innerHTML='<g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">'+art[id]+'</g>'
 b.addEventListener('click',()=>{
 seen.add(id)
 if(art[id]){
 const copy=svg.cloneNode(true)
 copy.classList.add('banner')
 copy.style.background=getComputedStyle(svg).backgroundColor
 $('#case-title').after(copy)
 }
 })
})
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(!e.isIntersecting)return
 observer.unobserve(e.target)
 if(reduce.matches)return
 e.target.querySelectorAll('path,ellipse').forEach((p,i)=>{
 const length=p.getTotalLength()
 p.animate([{strokeDasharray:length,strokeDashoffset:length},{strokeDasharray:length,strokeDashoffset:0}],{duration:850,delay:i*47,fill:'backwards'})
 })
 e.target.querySelector('.art-caption')?.animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],{delay:1600,duration:850,fill:'backwards'})
}))
document.querySelectorAll('.hero-art,.note,.other-work button').forEach(el=>observer.observe(el))
put($('header'),'<button id="lamp" aria-label="Evening mode" title="Evening mode"><svg width="42" height="46" viewBox="0 0 42 46" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 41h28M15 41L7 21 23 9M18 14l11-9 9 16-22 4Z"/><path class="cord" d="M32 23v12m0 0v4" stroke-width="2"/><path d="M22 25q5 10 11-2"/></svg></button>')
function theme(n){document.documentElement.classList.toggle('night',n);$('#lamp').setAttribute('aria-pressed',n)}
try{theme(localStorage.evening==='yes')}catch{theme(false)}
$('#lamp').onclick=()=>{const n=!document.documentElement.classList.contains('night');theme(n);try{localStorage.evening=n?'yes':'no'}catch{}}
put($('.about h2'),'<button id="lens" aria-label="Reveal hidden notes" aria-pressed="false"><svg width="30" height="30" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M17 17l10 10"/></svg></button>','afterbegin')
$('.about h2').append($('#lens'))
for(const [sel,line] of [['.hero-copy','Three names in these pages. Indraneel, DataDetective and Neel.'],['.projects','A payment check and an oral exam both start with the same question. What counts as evidence?'],['.about>div','Count the instruments on the slip beside me. Four of the seven are percussion.'],['#notes','Look for GeoPulse twice — once as a working system, once as a research question.']])put($(sel),'<p class="secret handwritten">'+line+'</p>')
$('#lens').onclick=()=>$('#lens').setAttribute('aria-pressed',document.body.classList.toggle('detective'))
$('footer .handwritten').textContent=['The code is still evolving. So am I.','I collect questions, instruments and occasionally, sleep.','Somewhere between a missed beat and a failed build, I learned to try again.'][Math.floor(Math.random()*3)]
const shelf=$('.publications')
const books=[
['Relative Aging','Relative Aging Comparisons of Two Coherent Systems under Dependent Identically Distributed Components and System Signatures','Cogniverse Press · April 2026','Two systems can use components with the same lifetime distribution and still age differently. How the parts depend on each other matters.','The chapter uses system signatures to compare aging in coherent systems with dependent components. A signature describes how the order of component failures relates to system failure.',many(5,i=>dot(84+18*i,50,29))],
['Hazard Rates','Hazard Rate Behavior of Extreme Order Statistics','Cogniverse Press · August 2026','A collection of lifetimes has two useful extremes — the first failure and the last. Hazard rates describe how the immediate risk changes with time.','This chapter studies theoretical bounds and conditions for preserving an increasing failure rate. It also proposes a predictive simulation framework for reliability and survival analysis.',many(10,i=>path('M40 85Q'+(60+i*15)+' 90 197 14'))],
['GeoPulse','GeoPulse — An AI-Driven Framework for Predicting Food Price Shocks from Geopolitical Conflict Signals Using Machine Learning','Raju Bhakta & Indraneel Chatterjee · Published chapter','Food prices may respond to events far from a market. The study asks whether conflict reports can provide an early warning of price shocks.','The research combines ACLED, GDELT, FAO and economic data. It compares recurrent networks, gradient boosting and stacked ensembles, with SHAP to explain the signals behind predictions.',art.geo],
['Air over Faridabad','Satellite-based PM2.5 Forecasting for Faridabad','Springer Nature · Accepted chapter · Artificial Intelligence for a Habitable Planet','A station measures particulate matter at a single point. Satellites observe a wider area, but their readings describe the atmosphere above the ground.','The project connects aerosol optical depth, weather and station measurements. Its retrospective five-day estimates leave open how well the approach will forecast future conditions in operation.',art.aero]]
put(document.body,'<dialog id="reader" aria-labelledby="bookname"><button class="dismiss" aria-label="Close book">×</button><small></small><h2 id="bookname"></h2><div id="pages" aria-live="polite"></div><div class="pager"><button id="prev">Previous</button><span></span><button id="next">Next page</button></div></dialog>')
const reader=$('#reader')
$('.dismiss').onclick=()=>reader.close()
const sources=[...shelf.querySelectorAll('a')].map(a=>a.href)
shelf.replaceChildren()
shelf.className='shelf'
books.forEach(([name,title,meta,idea,method,design],i)=>{
 put(shelf,`<button class="volume"><small>VOL. 0${i+1}</small><strong>${name}</strong><svg viewBox="0 0 240 100" fill="none" stroke="currentColor" stroke-width="1.4">${design}</svg><small>${i===3?'ACCEPTED':'PUBLISHED'} · OPEN</small></button>`)
 shelf.lastChild.onclick=()=>{
 read.add(i)
 let page=0
 function turn(){
 $('#bookname').textContent=name
 $('#reader small').textContent=['Publication','The question','Method & evidence'][page]
 $('#pages').textContent=[title,idea,method][page]
 put($('#pages'),'<p>'+meta+'</p>')
 if(sources[i])put($('#pages'),'<a class="text-link" target="_blank" rel="noopener" href="'+sources[i]+'">Read publication ↗</a>')
 $('.pager span').textContent=(page+1)+' / 3'
 $('#prev').disabled=!page
 $('#next').disabled=page===2
 if(!reduce.matches)$('#pages').animate([{opacity:.1,transform:'rotateY(-20deg)'},{opacity:1,transform:'none'}],300)
 }
 $('#prev').onclick=()=>{page--;turn()}
 $('#next').onclick=()=>{page++;turn()}
 turn();reader.showModal()
 }
})
put($('#tabla-note'),'<button id="ticket">Your visitor’s ticket · Save PNG</button>')
$('#ticket').onclick=()=>{
 const c=document.createElement('canvas');c.width=960;c.height=620
 const g=c.getContext('2d')
 g.fillStyle='#f6eedb';g.fillRect(0,0,960,620)
 g.strokeStyle='#863e41';g.lineWidth=3;g.strokeRect(24,24,912,572)
 g.fillStyle='#863e41';g.font='24px monospace';g.fillText('DATADETECTIVE    /    ADMIT ONE',70,90)
 g.font='italic 62px Georgia';g.fillText('A visitor’s ticket',70,176)
 g.setLineDash([9,9]);g.strokeRect(66,218,828,228)
 g.font='30px monospace';g.fillStyle='#302c26'
 ;[['Projects explored',seen.size],['Books opened',read.size],['Notes played',notes]].forEach(([k,v],i)=>g.fillText(k.padEnd(36,'.')+String(v).padStart(2,'0'),120,285+i*60))
 g.font='italic 36px Georgia';g.fillText('Thank you for being curious.     — Neel',70,540)
 const a=document.createElement('a');drawJourney(g);a.href=c.toDataURL();a.download='visitor-ticket.png';a.click()
}
})()
