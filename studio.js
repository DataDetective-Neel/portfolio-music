(()=>{
$('#found').insertAdjacentHTML('afterend','<div id="studio"><p id="take" role="status">Record up to 15 seconds</p><button id="rec">Record</button><button id="listen" disabled>Replay</button><button id="wav" disabled>Save WAV</button><button id="erase" disabled>Hold to clear</button></div>')
let events=[],recording=false,start,timer,clearTimer,playing=false
function status(text){$('#take').textContent=text}
function buttons(){
 $('#erase').disabled=recording||!events.length||(playing&&replay.state!=='suspended')
 $('#listen').disabled=recording||!events.length
 $('#wav').disabled=recording||!events.length
 $('#rec').disabled=playing||(!recording&&events.length>0)
 $('#rec').textContent=recording?'Stop':'Record'
}
function stop(){
 recording=false;clearInterval(timer);buttons()
 status(events.length?['Monsoon Letters','Jaipur at Dusk','The Unfinished Wednesday'][events.length%3]+' · '+events.length+' notes':'Play a key while recording')
}
$('#rec').onclick=()=>{
 if(recording)return stop()
 instrument.unlock()
 if(!$('#keys button'))$('#piano').click()
 recording=true;start=performance.now();buttons()
 timer=setInterval(()=>{
 const t=performance.now()-start
 status('Recording · '+(t/1000).toFixed(1)+' / 15s')
 if(t>=15000)stop()
 },100)
}
document.addEventListener('played',e=>{
 const t=(performance.now()-start)/1000
 if(recording&&t<15)events.push({...e.detail,t})
})
let replay,frame
const listen=$('#listen')
listen.onclick=async()=>{
 cancel()
 erase.disabled=true
 listen.disabled=true
 try{
  if(playing){
   if(replay.state==='running')await replay.suspend()
   else await replay.resume()
  }else{
   replay=new AudioContext()
   await replay.resume()
   playing=true
   const origin=replay.currentTime
   let index=0,end=0
   for(const e of events){
    instrument.sound(replay,origin+e.t,e.n,e.mode)
    end=Math.max(end,e.t+(e.mode==='bowls'?2.3:1.65))
   }
   function follow(){
    const elapsed=replay.currentTime-origin
    while(index<events.length&&events[index].t<=elapsed){
     const e=events[index++]
     instrument.highlight(e.n,e.mode)
    }
    if(elapsed>=end){
     replay.close()
     playing=false
     listen.textContent='Replay'
     buttons()
    }else frame=requestAnimationFrame(follow)
   }
   follow()
  }
  listen.textContent=replay.state==='running'?'Pause':'Resume'
 }catch{
  cancelAnimationFrame(frame)
  replay?.close()
  playing=false
  listen.textContent='Replay'
  status('Playback interrupted. Try replaying your melody.')
 }finally{buttons()}
}
$('#wav').onclick=()=>exportNotes(events,'my-melody.wav')
window.exportNotes=async(events,filename)=>{
 const rate=44100
 const ctx=new OfflineAudioContext(1,Math.ceil((events.at(-1).t+2.4)*rate),rate)
 events.forEach(e=>instrument.sound(ctx,e.t,e.n,e.mode))
 const samples=(await ctx.startRendering()).getChannelData(0)
 const bytes=new ArrayBuffer(44+2*samples.length),view=new DataView(bytes)
 function str(at,s){[...s].forEach((c,i)=>view.setUint8(at+i,c.charCodeAt(0)))}
 str(0,'RIFF');str(8,'WAVEfmt ');str(36,'data')
 for(const [i,v] of [[4,bytes.byteLength-8],[16,16],[24,rate],[28,rate*2],[40,bytes.byteLength-44]])view.setUint32(i,v,true)
 for(const [i,v] of [[20,1],[22,1],[32,2],[34,16]])view.setUint16(i,v,true)
 samples.forEach((x,i)=>view.setInt16(44+2*i,32767*Math.max(-1,Math.min(1,x)),true))
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([bytes],{type:'audio/wav'}));a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
const erase=$('#erase')
function cancel(){clearTimeout(clearTimer);erase.classList.remove('charging')}
function hold(){
 if(erase.disabled)return
 cancel()
 erase.classList.add('charging')
 clearTimer=setTimeout(()=>{
  cancel()
  if(playing){
   cancelAnimationFrame(frame)
   replay.close()
   playing=false
   listen.textContent='Replay'
  }
  events=[]
  buttons()
  status('Record up to 15 seconds')
 },1200)
}
erase.onpointerdown=e=>{erase.setPointerCapture(e.pointerId);hold()}
erase.onkeydown=e=>{if(!e.repeat&&['Enter',' '].includes(e.key))hold()}
erase.onkeyup=erase.onblur=erase.onpointerup=erase.onpointercancel=cancel
})()
