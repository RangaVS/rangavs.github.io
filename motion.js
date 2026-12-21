// Project artwork uses its original WebP and native transform/opacity effects.
;(()=>{
const root=document.documentElement
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const paused=()=>root.classList.contains('paused')||reduce.matches
let scrollTimer=0
const visible=new IntersectionObserver(changes=>{
 changes.forEach(e=>e.target.classList.toggle('in-view',e.isIntersecting))
})
document.querySelectorAll('.cover').forEach(cover=>visible.observe(cover))
addEventListener('scroll',()=>{
 if(!root.classList.contains('scrolling'))root.classList.add('scrolling')
 clearTimeout(scrollTimer)
 scrollTimer=setTimeout(()=>root.classList.remove('scrolling'),150)
},{passive:true})
const reveals=new IntersectionObserver(changes=>{
 for(const e of changes)if(e.isIntersecting){
  if(!paused())e.target.classList.add('draw')
  reveals.unobserve(e.target)
 }
},{threshold:.05})
document.querySelectorAll('#experience .job,.practice>div').forEach(el=>reveals.observe(el))
const header=document.querySelector('header')
let progressFrame=0,area=0
function progress(){
 progressFrame=0
 header.style.setProperty('--read',area?Math.min(1,Math.max(0,scrollY/area)):0)
}
function scheduleProgress(){if(!progressFrame)progressFrame=requestAnimationFrame(progress)}
function measure(){area=document.documentElement.scrollHeight-innerHeight;scheduleProgress()}
addEventListener('scroll',scheduleProgress,{passive:true})
new ResizeObserver(measure).observe(document.body)
measure()
})()
