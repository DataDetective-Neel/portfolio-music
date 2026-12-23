(()=>{
const ring=(r,opacity=1,dash='none',width=1)=>`<circle cx="260" cy="250" r="${r}" stroke="currentColor" fill="none" opacity="${opacity}" stroke-dasharray="${dash}" stroke-width="${width}"/>`
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const ray=(i,n,r,length,w)=>`<line x1="260" y1="${250-r}" x2="260" y2="${250-r-length}" transform="rotate(${360*i/n} 260 250)" stroke="currentColor" stroke-width="${w}"/>`
$('#radar').innerHTML=ring(225,.4)+ring(205,.6,'1 5')+ring(168,.45)+ring(125,.4,'4 6')+ring(109)+repeat(120,i=>ray(i,120,210,i%5?5:15,1))+
'<g class="spin">'+repeat(75,i=>`<g opacity="${i/270}">${ray(i,360,110,95,4)}</g>`)+ray(75,360,110,100,2)+ '</g>'+
repeat(7,i=>`<g transform="rotate(${i*137} 260 250) translate(260 ${60+i*10})"><circle r="5" fill="currentColor"/><circle r="11" fill="none" stroke="currentColor" opacity=".6"/></g>`)
$('#disc').innerHTML=ring(232,.45,'1 5')+ring(98)+ring(93)+
'<g class="spin">'+repeat(216,i=>`<g transform="rotate(${i*360/216} 260 250)">${ray(0,1,105,32+Math.abs(Math.sin(i*.13)*Math.cos(i*.045))*69+19*Math.sin(i*3),3)}</g>`)+ '</g>'+ring(82,.5,'2 3')
const amount=$('#amount'),gate=$('.watch .readout')
function verdict(status,message,color){
 gate.querySelector('strong').textContent=status
 gate.querySelector('span').textContent=message
 $('.watch').style.setProperty('--signal',color)
}
amount.oninput=()=>{
 $('#price').textContent='$'+amount.value
 verdict('Pending','Awaiting check','#305c50')
}
$('#run').onclick=()=>{
 const excess=Number(amount.value)-500
 if(excess>0)verdict('Blocked','$'+excess+' over limit','#894943')
 else verdict('Allowed','Within limit','#305c50')

}
const stages=[
 ['First take',$('blockquote').textContent,'Reveal the missing idea'],
 ['Feedback','“How does the model perform on data it hasn’t seen before?”','See a second attempt'],
 ['Second take','“It fits the training data closely but performs poorly on new examples.”','Start again']
]
let stage=0
$('#retry').onclick=()=>{
 stage=(stage+1)%3
 $('.loop').dataset.stage=stage
 const [label,text,action]=stages[stage]
 $('.loop .readout strong').textContent='0'+(stage+1)
 $('.loop .readout span').textContent=label
 $('blockquote').textContent=text
 $('#retry').textContent=action+' ↗'
 drawIcons($('#retry'))

}
})()
document.querySelectorAll('.other-work button > svg:first-child').forEach((svg,i)=>{
 const colors=['#dce3ed','#cfe2dd','#e5dbeb','#efdacc','#eee1c4','#dfe4cb','#d3e4ea','#ecd7d7']
 svg.parentElement.style.setProperty('--wash',colors[i])
 svg.style.color=['#586c8b','#367263','#745987','#966446','#916b35','#667444','#456f86','#935458'][i]
})