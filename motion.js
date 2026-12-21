// Each project has a live illustration. The WebP covers remain available without canvas.
;(()=>{
const root=document.documentElement
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const paused=()=>root.classList.contains('paused')||reduce.matches
const entries=[...document.querySelectorAll('.cover')].map((cover,i)=>{
 const canvas=document.createElement('canvas')
 canvas.width=1200
 canvas.height=480
 canvas.setAttribute('aria-hidden','true')
 const c=canvas.getContext('2d')
 if(!c)return null
 c.scale(2,2)
 const backdrop=c.createRadialGradient(440,115,0,440,115,330)
 backdrop.addColorStop(0,i?'#402d8c':'#093f87')
 backdrop.addColorStop(1,i?'#130d2d':'#071532')
 cover.append(canvas)
 return {cover,canvas,c,backdrop,draw:i?cubes:waves,visible:false,focus:0}
}).filter(Boolean)
const {sin,cos,exp,PI}=Math
function drawLine(c,x,y,x1,y1,color,w=.65){
 c.beginPath();c.moveTo(x,y);c.lineTo(x1,y1);c.lineWidth=w;c.strokeStyle=color;c.stroke()
}
function glow(c,x,y,r,colour){
 const g=c.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,colour);g.addColorStop(1,'transparent')
 c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)
}
let seed=17
function random(){return (seed=seed*16807%2147483647)/2147483647}
const stars=Array.from({length:600},()=>[random()*600,random()*240,random()+.15])
function waves(c,t,f){
 for(let x=10;x<600;x+=24)drawLine(c,x,0,x,240,'#4a99ef44')
 for(let y=0;y<240;y+=24)drawLine(c,0,y,600,y,'#4a99ef44')
 c.fillStyle='#aadeff88'
 for(const [x,y,r] of stars)c.fillRect(x,y,r,r)
 const scan=(t*100)%770-70
 const a=430+sin(t*.85)*20,b=264+cos(t)*22
 const curve=(x,u)=>118+110*u+sin(x*.022+u*4-.95*t)*13-
   (130+12*f)*exp(-(((x-a-65*u)/65)**2))*(.83+.17*sin(7*u+t))-
   45*exp(-(((x-b-96*u)/54)**2))*(.8+.2*cos(12*u-t))-
   65*exp(-(((x-620+38*u)/47)**2))
 for(let i=0;i<52;i++){
  const u=i/52
  c.beginPath()
  for(let x=0;x<=600;x+=4)c.lineTo(x,curve(x,u))
  c.lineWidth=.67;c.strokeStyle=i%6?'#68cfffda':'#c2faff';c.stroke()
  c.lineTo(600,305);c.lineTo(0,305);c.fillStyle='#0014472b';c.fill()
  c.fillStyle='#d4f6ffac'
  for(let x=(t*15+i*.82)%8;x<=600;x+=8)c.fillRect(x,curve(x,u),1.05,1.05)
 }
 const band=c.createLinearGradient(scan-52,0,scan+22,0)
 band.addColorStop(0,'#218cff00');band.addColorStop(.7,'#41ceff44');band.addColorStop(1,'#99daff00')
 c.fillStyle=band;c.fillRect(scan-52,0,74,240)
 drawLine(c,scan,0,scan,240,'#a0ecffa6',.9)
 for(const [x,u] of [[344,.12],[429,.04],[505,.53],[242,.4],[565,.84]]){
  const y=curve(x,u),intensity=exp(-(((x-scan)/50)**2))
  drawLine(c,x,0,x,240,'#89dfff66')
  glow(c,x,y,12+intensity*16,'#4edaff')
  c.fillStyle='#eefaff';c.beginPath();c.arc(x,y,2.35,0,PI*2);c.fill()
 }
}
function cubes(c,t,f){
 const angle=.785+.103*sin(t*.72)+.08*f,cs=cos(angle),sn=sin(angle)
 const point=(x,y,z)=>[424+(x*cs-y*sn)*52,130+(x*sn+y*cs)*26-z*42]
 for(let i=-15;i<=15;i++){
  drawLine(c,...point(i,-17,-1),...point(i,17,-1),'#9d85fa48')
  drawLine(c,...point(-17,i,-1),...point(17,i,-1),'#9d85fa48')
 }
 const list=[]
 function cube(x,y,z,r,hot){
  const corners=[[-1,-1],[1,-1],[1,1],[-1,1]]
  const [a,b,d,e]=corners.map(([dx,dy])=>point(x+r*dx,y+r*dy,z+r))
  const [,bb,dd,ee]=corners.map(([dx,dy])=>point(x+r*dx,y+r*dy,z-r))
  const cols=hot?['#dedfff','#7962ec','#4d3edc']:['#6752c7','#302069','#211953']
  for(const [i,face] of [[a,b,d,e],[d,e,ee,dd],[b,d,dd,bb]].entries()){
   c.beginPath();face.forEach(p=>c.lineTo(...p));c.closePath()
   const grad=c.createLinearGradient(...face[0],...face[2])
   grad.addColorStop(0,cols[i]);grad.addColorStop(1,i?'#100d3490':'#ffffff28')
   c.fillStyle=cols[i];c.fill();c.fillStyle=grad;c.fill()
   c.strokeStyle=hot?'#eeeaff':'#b4aaffca';c.lineWidth=.89;c.stroke()
  }
 }
 for(const [x,y] of [[-4,1],[-2,3],[0,5],[2,-3],[4,-1],[-1,-4],[3,1],[1,4],[-4,-2]])cube(x,y,-.8,.27,false)
 let space=.5-.5*cos(1.32*t)
 const spread=1+space*.115+f*.16
 for(let z=-1;z<=1;z++)for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++){
  const detached=z===1&&(Math.abs(x-y)===2||(x===1&&y===1))
  const floating=detached?(.5+.5*sin(t*1.45+2*x+y))*.63+.23+f*.4:0
  const u=x*(spread+floating),v=y*(spread+floating),h=z*(1.04+.13*space)+floating*.75
  list.push([u,v,h,.463,(z===1&&(x+y===1||detached&&x!==y))||(z===0&&x+y===2)])
 }
 const depth=([x,y,z])=>x*sn+y*cs+z*.65
 list.sort((a,b)=>depth(a)-depth(b)).forEach(p=>cube(...p))
 for(const [x,y,h] of [[-2.5,1,1.2],[-1,3,0],[2,-2,2],[1,-3,.2],[3,1,1.5],[2,3,1]]){
  const z=h+.39*sin(t*1.85+x)
  drawLine(c,...point(x,y,-3),...point(x,y,z),'#d6c5ff85')
  glow(c,...point(x,y,z),17,'#aa85ff88')
  cube(x,y,z,.127,true)
 }
}
let last=0,time=0,frame=0
function tick(now){
 frame=0
 if(document.hidden||paused()||!entries.some(a=>a.visible)){last=0;return}
 if(now-last>=1000/26){
  time+=last?Math.min(.08,(now-last)/1000):0;last=now
  for(const a of entries){
   if(!a.visible)continue
   const {c,draw,cover,canvas,backdrop}=a
   a.focus+=((cover.parentNode.matches(':hover,:focus-within')?1:0)-a.focus)*.12
   c.fillStyle=backdrop;c.fillRect(0,0,600,240)
   draw(c,time,a.focus)
   canvas.classList.add('painted')
  }
 }
 frame=requestAnimationFrame(tick)
}
function wake(){if(!frame)frame=requestAnimationFrame(tick)}
const visible=new IntersectionObserver(changes=>{
 changes.forEach(e=>entries.find(a=>a.cover===e.target).visible=e.isIntersecting)
 wake()
})
entries.forEach(a=>visible.observe(a.cover))
document.addEventListener('visibilitychange',wake)
new MutationObserver(wake).observe(root,{attributes:true,attributeFilter:['class']})
reduce.addEventListener('change',wake)

const reveals=new IntersectionObserver(changes=>{
 for(const e of changes)if(e.isIntersecting){
  if(!paused())e.target.classList.add('draw')
  reveals.unobserve(e.target)
 }
},{threshold:.05})
document.querySelectorAll('#experience .job,.practice>div').forEach(el=>reveals.observe(el))
function progress(){
 const area=document.documentElement.scrollHeight-innerHeight
 document.querySelector('header').style.setProperty('--read',area?Math.min(1,Math.max(0,scrollY/area)):0)
}
addEventListener('scroll',progress,{passive:true})
new ResizeObserver(progress).observe(document.body)
progress()
})()
