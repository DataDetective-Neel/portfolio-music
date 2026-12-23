(()=>{
let ctx,mode,timer,last
const notes=['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B','C']
const natural=[0,2,4,5,7,9,11,12]
function unlock(){
 ctx??=new (window.AudioContext||window.webkitAudioContext)()
 if(ctx.state!=='running')ctx.resume()
}
function strike(n,replay=false){
 unlock()
 if(!replay)document.dispatchEvent(new CustomEvent('played',{detail:{n,mode}}))
 sound(ctx,ctx.currentTime,n,mode)
 light(n)
}
function sound(ctx,now,n,mode){
 

 const bowl=mode==='bowls'
 const harmonics=bowl?[1,2.71,4.15]:[1,2.001,3.004,4.011,5.02]
 harmonics.forEach((ratio,i)=>{
 const osc=ctx.createOscillator(),gain=ctx.createGain()
 osc.frequency.value=261.626*2**(n/12)*ratio*(bowl?2:1)
 const end=now+(bowl?2.3:1.65)/(1+i*.42)
 gain.gain.setValueAtTime(0,now)
 gain.gain.linearRampToValueAtTime(.135/(i+1)**1.6,now+.006)
 gain.gain.exponentialRampToValueAtTime(.00001,end)
 osc.connect(gain).connect(ctx.destination)
 osc.start(now);osc.stop(end)
 })
}
window.instrument={sound,render,unlock,highlight(n,id){if(mode!==id)render(id);light(n)}}
function light(n){
 const key=$('#keys [data-pitch="'+n+'"]')
 key?.classList.add('hit')
 setTimeout(()=>key?.classList.remove('hit'),260)
}
function render(id){
 mode=id
 $('#keys').replaceChildren()
 for(const name of ['piano','bowls'])$('#'+name).setAttribute('aria-expanded',name===id)
 $('#hint').textContent=!id?'Try a piano or seven water-tuned bowls.':id==='piano'?'Tap any key or use A W S E D F T G Y H U J K.':'Jal tarang · Tap a bowl or use A S D F G H J.'
 if(!id)return
 notes.slice(0,id==='piano'?13:12).forEach((name,n)=>{
 const sharp=!natural.includes(n)
 if(sharp&&id==='bowls')return
 const b=document.createElement('button')
 b.dataset.pitch=n
 b.textContent=sharp?'':name
 b.setAttribute('aria-label',name+(id==='bowls'?5:n===12?5:4))
 if(sharp){b.className='sharp';b.style.left=(natural.filter(x=>x<n).length*12.5-4)+'%'}
 if(id==='bowls')b.className='bowl'
 b.onpointerdown=e=>{if(e.button===0)strike(n)}
 b.onclick=e=>{if(!e.detail)strike(n)}
 $('#keys').append(b)
 })
}
for(const id of ['piano','bowls'])$('#'+id).onclick=()=>{unlock();render(mode===id?null:id)}
document.addEventListener('keydown',e=>{
 if(!mode||e.repeat||e.altKey||e.ctrlKey||e.metaKey||$('dialog[open]')||!$('#tabla-note').hidden||!$('.note').contains(document.activeElement))return
 const n='awsedftgyhujk'.indexOf(e.key.toLowerCase())
 if(n>=0&&$('#keys [data-pitch="'+n+'"]'))strike(n)
})
const find=$('#find')
function cancel(){clearTimeout(timer);timer=null;find.classList.remove('charging')}
function hold(){
 if(timer)return
 unlock()
 find.classList.add('charging')
 $('#found').textContent='Listening…'
 timer=setTimeout(()=>{
 cancel()
 if(!mode)render('piano')
 const pool=natural.slice(0,7).filter(n=>n!==last)
 last=pool[Math.floor(Math.random()*pool.length)]
 strike(last)
 $('#found').textContent='Your note is '+notes[last]
 },2000)
}
function release(){if(timer)$('#found').textContent='';cancel()}
find.onpointerdown=e=>{if(e.button===0){find.setPointerCapture(e.pointerId);hold()}}
find.onpointercancel=find.onpointerup=find.onblur=release
find.onkeydown=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();if(!e.repeat)hold()}}
find.onkeyup=e=>{if([' ','Enter'].includes(e.key))release()}
window.addEventListener('blur',release)
})()
