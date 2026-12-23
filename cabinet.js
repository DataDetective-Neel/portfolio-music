(()=>{

const albums=[
['सफ़र','The Wanderer','For the journeys without a destination.',0,7,'#b6cdd9','M0 64L45 23 74 51 110 12 160 62M0 69H160M35 100L92 69 63 100M47 94H69M63 85H78M77 77H84M12 53V11H147V46'],
['यादों का शहर','City of Memories','Some conversations never really end.',7,13,'#e5ccaa','M22 42H117V63Q117 91 69 91T22 63ZM117 48Q156 42 137 64L114 73M10 93H142M48 34C26 22 61 18 45 5M72 33C51 21 89 16 70 2M94 35Q82 21 96 13'],
['ज़िंदगी','The Art of Living','For the questions that stay with us.',13,19,'#deb09a','M0 64H160M0 72H39M113 82H158M24 89H102M33 57Q76 71 128 51L111 75H50ZM79 60V9L112 50 79 54M75 17L47 50H74ZM14 23Q22 18 29 28Q34 18 43 20'],
['सुकून','A Little Stillness','For evenings when the world can wait.',19,songs.length,'#c1cfb5','M23 80V9H139V80M80 9V78M24 42H139M10 81H151V90H10ZM36 31L44 16M60 24L66 13M98 33L107 16M116 38L125 22M40 71L50 51M100 69L110 50M117 72L126 57']]
const cabinet=document.createElement('section')
cabinet.id='cabinet'
$('#room').after(cabinet)
cabinet.innerHTML=`<p class="eyebrow">SIDE B / PERSONAL FAVOURITES</p><h2>From my record shelf.</h2><div class="covers">${albums.map(([local,en,,,end,color,d],i)=>`<button style="--cover:${color}" aria-controls="tracks"><i></i><span><small>NEEL / 0${i+1}</small><b lang="hi">${local}</b><svg viewBox="0 0 160 100" stroke="currentColor" stroke-width="1.7" fill="none" aria-hidden="true"><path d="${d}"/></svg>${en}</span></button>`).join('')}</div><div class="liner"><div><h3></h3><p class="handwritten"></p><div id="sample"></div></div><div id="tracks"></div></div>`
const covers=[...cabinet.querySelectorAll('.covers button')]
const preview=new Audio()
preview.controls=true
preview.preload='none'
function resetPreview(){
 preview.pause()
 $('#tracks .chosen')?.classList.remove('chosen')
 $('#sample').textContent='Choose a title to hear a preview here. Search for the full song on Spotify or YouTube Music.'
}
preview.onerror=()=>$('#sample').textContent='Preview unavailable. Try Spotify or YouTube Music.'
preview.onplay=()=>recordPlayer.pause();turntable.pause()
function select(i){
 const [,name,note,start,end,color]=albums[i]
 covers.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 resetPreview()
 $('.liner h3').textContent=name
 $('.liner p').textContent=note
 $('#tracks').replaceChildren()
 songs.slice(start,end).forEach(([title,artist,url],j)=>{
 const row=document.createElement('div')
 const btn=document.createElement('button')
 btn.innerHTML='<small>0'+(j+1)+'</small><span></span>'
 btn.lastChild.textContent=title
 const sub=document.createElement('small');sub.textContent=artist;btn.lastChild.append(sub)
 const links=document.createElement('div')
 const query=encodeURIComponent(title+' '+artist)
 for(const [service,href] of [['Spotify','https://open.spotify.com/search/'],['YouTube Music','https://music.youtube.com/search?q=']]){
  const a=document.createElement('a')
  a.href=href+query;a.target='_blank';a.rel='noopener'
  a.textContent=service+' ↗'
  a.setAttribute('aria-label','Search '+service+' for '+title)
  links.append(a)
 }
 btn.setAttribute('aria-label','Preview '+title)
 btn.onclick=()=>{
  recordPlayer.pause();turntable.pause()
  if(btn.classList.contains('chosen')){
   if(preview.paused)preview.play().catch(()=>{})
   else preview.pause()
   return
  }
  resetPreview()
  btn.classList.add('chosen')
  preview.src=url
  preview.setAttribute('aria-label',title)
  const label=document.createElement('strong')
  label.textContent=title+' · iTunes preview'
  $('#sample').replaceChildren(label,preview)
  preview.play().catch(e=>{if(e.name==='NotSupportedError')preview.onerror()})
  preview.scrollIntoView({block:'nearest'})
 }
 row.append(btn,links);$('#tracks').append(row)
 })
 if(!recordPlayer.paused)return
 $('.vinyl b').textContent='0'+(i+1)
 $('#room').style.setProperty('--label',color)
}
covers.forEach((b,i)=>b.onclick=()=>{select(i);if(motionOK())$('.liner').animate([{opacity:.2,transform:'translateY(-8px)'},{opacity:1,transform:'none'}],320)})
turntable.addEventListener('play',()=>{resetPreview();$('.vinyl b').textContent='IC'})
select(0)
})()
