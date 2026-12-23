const $=s=>document.querySelector(s);
$('#year').textContent=new Date().getFullYear();
let toastTimer;
function toast(message){$('#toast').textContent=message;$('#toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('visible'),2800)}
const projects={
 agent:['AgentWatch','DataDetective-Neel/AgentWatch'],
 recall:['RecallLoop','DataDetective-Neel/RecallLoop'],pipe:['PipelineIQ','thelegendaryarticuno/hacktofuture4-D02'],
 geo:['GeoPulse'],coe:['CoEET Task Manager'],aero:['AeroSphinx','DataDetective-Neel/AeroSphinx'],
 doc:['DocuMentor','DataDetective-Neel/DocuMentor'],ib:['IBVAP'],
 pcb:['PCB Inspection','DataDetective-Neel/IndustryAI_Project'],syn:['Synapse','DataDetective-Neel/Synapse-prototype']
}
const dialog=$('#project-dialog');let opener;
document.querySelectorAll('[data-project]').forEach(b=>b.addEventListener('click',()=>{opener=b;const id=b.dataset.project
 const [name,repo]=projects[id]
 const [question,summary,...sections]=stories[id]
 const stack=sections.pop()
 const content=$('#dialog-content')
 content.replaceChildren()
 function add(tag,text,cls=''){
  const el=document.createElement(tag)
  el.textContent=text
  el.className=cls
  content.append(el)
  return el
 }
 add('p','PROJECT NOTES / '+(repo?'CODE AVAILABLE':'OVERVIEW'),'eyebrow')
 add('h2',name).id='case-title'
 add('h3',question)
 add('p',summary)
 for(const section of sections){
  const [heading,body]=section.split('|')
  add('h4',heading)
  add('p',body)
 }
 add('p',stack,'case-stack')
 if(repo){
  const a=add('a','Explore on GitHub ↗','button primary')
  a.href='https://github.com/'+repo
  a.target='_blank'
  a.rel='noopener'
 }
 dialog.setAttribute('aria-labelledby','case-title')
 dialog.showModal()
 dialog.scrollTop=0
 document.body.style.overflow='hidden'
}))
function closeDialog(){dialog.close()}
$('.close-dialog').addEventListener('click',closeDialog);dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDialog()}});dialog.addEventListener('close',()=>{document.body.style.overflow='';opener?.focus()});
$('#copy-email').addEventListener('click',async()=>{const email='indraneelchatterjee007@gmail.com';try{await navigator.clipboard.writeText(email);toast('Email copied. Say hello!');}catch{toast(email)}});
function updateProgress(){const height=document.documentElement.scrollHeight-innerHeight;$('.progress').style.width=(height>0?scrollY/height*100:0)+'%'}addEventListener('scroll',updateProgress,{passive:true});updateProgress();
if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('reveal');observer.unobserve(e.target)}}),{threshold:.07});document.querySelectorAll('.section-heading,.project,.about>div,.publications').forEach(el=>observer.observe(el));const activeObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id))}}),{rootMargin:'-15% 0px -55% 0px'});document.querySelectorAll('section[id]').forEach(el=>activeObserver.observe(el))}
// Use drawn icons so arrows remain crisp across font and platform fallbacks.
const iconPaths={'↗':'M4 16 16 4M4 4h12v12','↘':'M4 4 16 16M4 16h12V4','↓':'M10 3v14M4 11l6 6 6-6','↑':'M10 17V3M4 9l6-6 6 6','⧉':'M7 7h10v10H7zM3 12V3h9'};
function drawIcons(root){const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const nodes=[];while(walker.nextNode())if(/[↗↘↓↑⧉]/.test(walker.currentNode.nodeValue))nodes.push(walker.currentNode);nodes.forEach(node=>{const frag=document.createDocumentFragment();node.nodeValue.split(/([↗↘↓↑⧉])/).forEach(part=>{if(iconPaths[part]){const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 20 20');svg.setAttribute('aria-hidden','true');svg.classList.add('inline-icon');const path=document.createElementNS(svg.namespaceURI,'path');path.setAttribute('d',iconPaths[part]);svg.append(path);frag.append(svg)}else frag.append(document.createTextNode(part))});node.replaceWith(frag)})}drawIcons(document.body);
