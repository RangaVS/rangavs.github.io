const icons={
"app":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M3 9h18\"/><path d=\"M9 21V9\"/>","drive":"<path d=\"M10 16h.01\"/><path d=\"M2.212 11.577a2 2 0 0 0-.212.896V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5.527a2 2 0 0 0-.212-.896L18.55 5.11A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z\"/><path d=\"M21.946 12.013H2.054\"/><path d=\"M6 16h.01\"/>",
"network":"<rect x=\"16\" y=\"16\" width=\"6\" height=\"6\" rx=\"1\"/><rect x=\"2\" y=\"16\" width=\"6\" height=\"6\" rx=\"1\"/><rect x=\"9\" y=\"2\" width=\"6\" height=\"6\" rx=\"1\"/><path d=\"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3\"/><path d=\"M12 12V8\"/>","router":"<rect width=\"20\" height=\"8\" x=\"2\" y=\"14\" rx=\"2\"/><path d=\"M6.01 18H6\"/><path d=\"M10.01 18H10\"/><path d=\"M15 10v4\"/><path d=\"M17.84 7.17a4 4 0 0 0-5.66 0\"/><path d=\"M20.66 4.34a8 8 0 0 0-11.31 0\"/>","shield":"<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"/><path d=\"m9 12 2 2 4-4\"/>","cloud":"<path d=\"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z\"/>","academy":"<path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\"/><path d=\"M22 10v6\"/><path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\"/>","search":"<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\"/><path d=\"M14 2v5a1 1 0 0 0 1 1h5\"/><circle cx=\"11.5\" cy=\"14.5\" r=\"2.5\"/><path d=\"M13.3 16.3 15 18\"/>","code":"<path d=\"m18 16 4-4-4-4\"/><path d=\"m6 8-4 4 4 4\"/><path d=\"m14.5 4-5 16\"/>","scale":"<path d=\"M12 3v18\"/><path d=\"m19 8 3 8a5 5 0 0 1-6 0zV7\"/><path d=\"M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1\"/><path d=\"m5 8 3 8a5 5 0 0 1-6 0zV7\"/><path d=\"M7 21h10\"/>","projects":"<path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\"/><path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\"/><path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\"/>","pause":"<rect x=\"14\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\"/><rect x=\"5\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\"/>","play":"<path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\"/>",
 mail:'<rect x="2.5" y="4.5" width="19" height="15" rx="3"/><path d="m3.5 6.5 7.3 5.3q1.2 1 2.4 0l7.3-5.3"/>',
 download:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v4q0 2 2 2h12q2 0 2-2v-4"/>',
 pin:'<path d="M19.5 10c0 5.5-7.5 12-7.5 12S4.5 15.5 4.5 10a7.5 7.5 0 1 1 15 0Z"/><circle cx="12" cy="10" r="2.6"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2"/>',
 menu:'<path d="M3 8h18M3 16h18"/>',plus:'<path d="M5 12h14M12 5v14"/>',close:'<path d="M6 6l12 12M6 18 18 6"/>',
 linkedin:'<path fill="currentColor" stroke="none" d="M3 1.9h18q1.2 0 1.2 1.3v17.6q0 1.3-1.2 1.3H3q-1.2 0-1.2-1.3V3.2Q1.8 1.9 3 1.9Zm1.9 7.7v9.5h3V9.6Zm1.5-4.8a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0-3.5Zm3.6 4.8v9.5h3v-5.2c0-2.65 3.55-2.82 3.55 0v5.2h3v-6c0-4.4-4.64-4.8-6.6-2.3V9.6Z" fill-rule="evenodd"/>',
 github:'<path fill="currentColor" stroke="none" d="M12 1.4a10.8 10.8 0 0 0-3.42 21.04c.54.1.74-.23.74-.52v-2c-3.03.66-3.67-1.29-3.67-1.29-.49-1.25-1.2-1.58-1.2-1.58-.98-.67.08-.66.08-.66 1.08.08 1.65 1.12 1.65 1.12.97 1.65 2.54 1.17 3.17.9.1-.7.38-1.18.69-1.46-2.42-.27-4.96-1.2-4.96-5.36 0-1.2.43-2.16 1.12-2.92-.11-.27-.48-1.38.11-2.88 0 0 .91-.29 3 1.11a10.44 10.44 0 0 1 5.45 0c2.08-1.4 2.99-1.11 2.99-1.11.59 1.5.22 2.61.11 2.88.7.76 1.12 1.72 1.12 2.92 0 4.17-2.55 5.08-4.98 5.35.4.34.75 1 .75 2.02v2.96c0 .29.2.63.75.52A10.8 10.8 0 0 0 12 1.4Z"/>'
}
function paint(el,name){el.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[name]+'</svg>'}
document.querySelectorAll('[data-icon]').forEach(el=>paint(el,el.dataset.icon))
const nav=document.querySelector('nav'),toggle=document.querySelector('.menu')
function menu(open){
 nav.classList.toggle('open',open)
 toggle.setAttribute('aria-expanded',String(open))
 paint(toggle.firstElementChild,open?'close':'menu')
}
toggle.onclick=()=>menu(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(!e.composedPath().includes(toggle)&&nav.classList.contains('open'))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);toggle.focus()}})
document.addEventListener('focusin',e=>{if(!e.target.closest('header')&&nav.classList.contains('open'))menu(false)})
const anchors=Array.from(nav.querySelectorAll('a')),sections=anchors.map(a=>document.querySelector(a.hash))
let positions=[],navFrame=0,current=-1
function indicate(){
 navFrame=0
 let active=0
 const line=scrollY+Math.min(innerHeight*.33,180)
 positions.forEach((top,i)=>{if(top<line)active=i})
 if(active===current)return
 if(current>=0)anchors[current].removeAttribute('aria-current')
 anchors[active].setAttribute('aria-current','location');current=active
}
function scheduleNav(){if(!navFrame)navFrame=requestAnimationFrame(indicate)}
function measureNav(){positions=sections.map(el=>el.getBoundingClientRect().top+scrollY);scheduleNav()}
addEventListener('scroll',scheduleNav,{passive:true})
addEventListener('resize',measureNav)
new ResizeObserver(measureNav).observe(document.body)
measureNav()
document.querySelectorAll('[data-case]').forEach(b=>{
 const dialog=document.getElementById(b.dataset.case)
 b.onclick=()=>{dialog.showModal();dialog.scrollTop=0}
 dialog.querySelector('.close').onclick=()=>dialog.close()
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
})
const copy=document.querySelector('#copy'),address=document.querySelector('.email')
let reset
copy.onclick=async()=>{
 const status=copy.querySelector('span')
 try{await navigator.clipboard.writeText(address.textContent);status.textContent='Email copied'}
 catch{const selection=window.getSelection();selection.selectAllChildren(address);status.textContent='Email selected'}
 clearTimeout(reset)
 reset=setTimeout(()=>status.textContent='Copy email',2300)
}
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const appear=new IntersectionObserver(entries=>{
  entries.forEach(({target,isIntersecting})=>{
   if(!isIntersecting)return
   target.classList.add('arrive')
   target.addEventListener('animationend',e=>{if(e.target===target)target.classList.remove('arrive')},{once:true})
   appear.unobserve(target)
  })
 },{threshold:.05})
 document.querySelectorAll('.block>h2,.pair article,#education .job,.skills>div,.training li,.contactrow').forEach(item=>{
  if(item.getBoundingClientRect().top>innerHeight)appear.observe(item)
 })
}
