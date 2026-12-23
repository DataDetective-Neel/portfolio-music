const motionOK=()=>!matchMedia('(prefers-reduced-motion: reduce)').matches
let journey=[]
function drawJourney(g){
 g.strokeStyle='#863e41';g.setLineDash([]);g.lineWidth=3
 for(let i=0;i<96;i++){
 const note=journey[Math.floor(i*journey.length/96)]
 const h=note?3+Math.abs(Math.sin(i*(note.n+2)*.14))*18:1
 g.beginPath();g.moveTo(65+i*8.7,486-h);g.lineTo(65+i*8.7,486+h);g.stroke()
 }
}
;(()=>{
const insert=(el,s,pos='beforeend')=>el.insertAdjacentHTML(pos,s)
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const song=window.turntable=new Audio()
song.crossOrigin='anonymous'
song.volume=.65
const picks=[0,7,19].map(i=>songs[i])
let current=0
recordPlayer.addEventListener('play',()=>{song.pause();reset()})
song.addEventListener('play',()=>recordPlayer.pause())
song.onerror=()=>toast('Preview unavailable. Try the record shelf below.')
let live
function context(){
 live??=new AudioContext()
 live.resume()
 return live
}
function play(n,mode){
 const c=context()
 instrument.sound(c,c.currentTime,n,mode)
 document.dispatchEvent(new CustomEvent('played',{detail:{n,mode}}))
}
const pitch=[0,4,7,9,12,7,2]
for(const [k,place] of ['#work','#notes','#contact'].entries()){
 insert($(place),'<div class="score"><svg viewBox="0 0 900 90" preserveAspectRatio="none" fill="none" stroke="currentColor">'+repeat(5,j=>'<path d="M0 '+(25+8*j)+' q180 -19 350 0t270 0l25 -7 10 14 14 -20 15 24 12 -11q95 10 204 0"/>')+'</svg>'+repeat(7,i=>'<button aria-label="Play '+['C','E','G','A','high C','G','D'][(i+k)%7]+'" style="left:'+[6,20,34,48,60,82,93][i]+'%;top:'+([30,24,31,52,58,47,44][i]-pitch[(i+k)%7]*.65)+'px;transition-delay:'+i*70+'ms"><i></i></button>')+'</div>','beforebegin')
 const score=$(place).previousElementSibling
 score.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>play(pitch[(i+k)%7],'piano'))
 const o=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){score.classList.add('written');o.disconnect()}})
 o.observe(score)
}
try{
 if(!sessionStorage.signed&&motionOK()){
 sessionStorage.signed='1'
 insert($('.intro'),'<span class="signature">Indraneel<svg viewBox="0 0 140 30"><path d="M0 15h25l6 -9 4 18 6 -23 7 27 7 -21 5 13 6 -5h74" stroke="currentColor" fill="none"/></svg></span>')
 }
}catch{}
insert($('.toolbox'),`<section id="room"><div class="deck"><div class="vinyl"><b>IC</b></div><div class="arm"></div></div><div class="playlist"><p class="eyebrow">SIDE A / FAVOURITE SONGS · PREVIEWS</p><h2>Neel’s listening room</h2><div id="meter">${repeat(18,()=>'<i></i>')}</div>${picks.map(([title,artist],i)=>'<button data-song="'+i+'"><span class="sleeve">'+['☂','◉','☾'][i]+'</span><span class="pick">'+title+'<small>'+artist+'</small></span><span class="action">Play</span></button>').join('')}<input type="range" min="0" max="1000" value="0" id="seek" aria-label="Track position"></div></section>`,'beforebegin')
let analyser,bins,spin=0,velocity=0,last=0
const rows=[...document.querySelectorAll('[data-song]')]
function sync(){
 const active=!song.paused
 $('#room').classList.toggle('spinning',active)
 const index=current
 $('#room').style.setProperty('--label',['#eec2a6','#abcec3','#beb0d1'][index])
 rows.forEach((b,i)=>{
 b.classList.toggle('selected',i===index)
 b.querySelector('.action').textContent=i===index&&active?'Pause':'Play'
 })
}
function animate(t){
 const dt=Math.min(70,t-last);last=t
 velocity+=(song.paused?-velocity:1-velocity)*.08
 if(motionOK()){
 spin+=velocity*dt*.118
 $('.vinyl').style.transform='rotate('+spin+'deg)'
 analyser.getByteFrequencyData(bins)
 $('#meter').querySelectorAll('i').forEach((el,i)=>el.style.height=3+bins[i]*.105+'px')
 }
 if(!song.paused||velocity>.01)frame=requestAnimationFrame(animate)
}
let frame
song.addEventListener('playing',()=>{
 if(!analyser){
 const c=context()
 analyser=c.createAnalyser();analyser.fftSize=1024
 bins=new Uint8Array(analyser.frequencyBinCount)
 c.createMediaElementSource(song).connect(analyser).connect(c.destination)
 }
 sync();cancelAnimationFrame(frame);frame=requestAnimationFrame(animate)
})
song.addEventListener('pause',sync)
song.addEventListener('timeupdate',()=>$('#seek').value=1000*song.currentTime/(song.duration||1))
$('#seek').oninput=e=>{if(song.duration)song.currentTime=song.duration*e.target.value/1000}
rows.forEach((b,i)=>b.onclick=()=>{
 context()
 if(i===current&&!song.paused){song.pause();return}
 if(i!==current||!song.src||song.error){current=i;song.src=picks[i][2]}
 song.play().catch(e=>{if(e.name!=='AbortError')toast('Preview unavailable. Try the record shelf below.')})
})
sync()
const map={agent:[0,'piano'],recall:[7,'bowls'],pipe:[4,'piano'],geo:[9,'piano'],coe:[4,'bowls'],aero:[12,'piano'],doc:[2,'piano'],ib:[9,'bowls'],pcb:[0,'bowls'],syn:[7,'piano']}
insert($('#ticket'),'<div id="trail"><h3>You’ve been composing all along.</h3><p></p><button id="hear">Play my journey</button><button id="saveTrail">Save WAV</button></div>','beforebegin')
function update(){
 $('#trail p').textContent=journey.length?'Your project visits became a melody. Each one left a note.':'Open a project to add your first note.'
 $('#hear').disabled=$('#saveTrail').disabled=!journey.length
}
update()
document.querySelectorAll('[data-project]').forEach(b=>b.addEventListener('click',()=>{
 const [n,mode]=map[b.dataset.project]
 journey.push({n,mode})
 if(journey.length>48)journey.shift()
 update()
}))
function composition(){
 const seq=journey.flatMap(({n,mode},i)=>{
 const t=i*.55
 return [{n,mode,t},{n:n-12,mode:'piano',t:t+.23}]
 })
 seq.push({n:0,mode:'piano',t:journey.length*.55})
 return seq
}
let mix,end
function reset(){
 clearTimeout(end);mix?.close();mix=null;$('#hear').textContent='Play my journey'
}
$('#hear').onclick=()=>{
 if(mix){reset();return}
 song.pause();recordPlayer.pause()
 mix=new AudioContext();mix.resume()
 const seq=composition(),base=mix.currentTime
 seq.forEach(e=>instrument.sound(mix,base+e.t,e.n,e.mode))
 $('#hear').textContent='Stop melody'
 end=setTimeout(reset,seq.at(-1).t*1000+2000)
}
$('#saveTrail').onclick=()=>exportNotes(composition(),'my-journey.wav')
song.addEventListener('play',reset)
new MutationObserver(()=>{if($('#tabla-note').hidden)reset()}).observe($('#tabla-note'),{attributes:true,attributeFilter:['hidden']})
document.addEventListener('visibilitychange',()=>{if(document.hidden)reset()})
})()
