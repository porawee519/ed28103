// เลเซอร์พอยเตอร์: กดปุ่มหรือปุ่ม L เพื่อเปิดและปิด, Esc เพื่อปิด
(()=>{
const css=document.createElement('style');
css.textContent=`.laser-btn{display:inline-flex;align-items:center;gap:8px;font:600 16px/1.3 Sarabun,sans-serif;cursor:pointer}
.laser-btn i{width:11px;height:11px;border-radius:50%;background:#e8112d;box-shadow:0 0 0 3px #e8112d40;flex:none}
.laser-btn.float{position:fixed;right:18px;bottom:18px;z-index:900;min-height:46px;padding:8px 18px;border:2px solid #003767;border-radius:23px;background:#fff;color:#003767;box-shadow:0 2px 10px #0033}
.laser-btn[aria-pressed=true]{background:#b00020!important;color:#fff!important;border-color:#b00020!important}
.laser-btn[aria-pressed=true] i{background:#fff;box-shadow:0 0 0 3px #fff5}
.laser-btn:focus-visible{outline:3px solid #00a4e4;outline-offset:2px}
.laser-on,.laser-on *{cursor:none!important}.laser-on svg,.laser-on canvas{touch-action:none}
#laser{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147483000}
@media print{.laser-btn,#laser{display:none!important}}`;
document.head.append(css);
const btn=document.createElement('button');btn.type='button';btn.className='laser-btn';btn.title='เปิดหรือปิดเลเซอร์พอยเตอร์ (ปุ่ม L)';
btn.setAttribute('aria-pressed','false');btn.innerHTML='<i></i>เลเซอร์';
const full=document.getElementById('full');
if(full)full.before(btn);else{btn.classList.add('float');document.body.append(btn)}
const cv=document.createElement('canvas');cv.id='laser';cv.setAttribute('aria-hidden','true');
const c=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,TAIL=still?0:260;
let on=false,trail=[],pos=null,raf=0;
const size=()=>{const r=devicePixelRatio||1;cv.width=innerWidth*r;cv.height=innerHeight*r;c.setTransform(r,0,0,r,0,0)};
function frame(){
  raf=0;const t=performance.now();trail=trail.filter(p=>t-p.t<TAIL);c.clearRect(0,0,innerWidth,innerHeight);
  c.lineCap='round';
  for(let i=1;i<trail.length;i++){const k=1-(t-trail[i].t)/TAIL;c.strokeStyle=`rgba(232,17,45,${.55*k})`;c.lineWidth=2+8*k;c.beginPath();c.moveTo(trail[i-1].x,trail[i-1].y);c.lineTo(trail[i].x,trail[i].y);c.stroke()}
  if(pos){const g=c.createRadialGradient(pos.x,pos.y,3,pos.x,pos.y,22);g.addColorStop(0,'rgba(255,30,60,.75)');g.addColorStop(1,'rgba(255,30,60,0)');
    c.fillStyle=g;c.beginPath();c.arc(pos.x,pos.y,22,0,7);c.fill();
    c.fillStyle='#e8112d';c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.arc(pos.x,pos.y,7,0,7);c.fill();c.stroke()}
  if(trail.length)ask();
}
const ask=()=>{raf||=requestAnimationFrame(frame)};
const move=(x,y)=>{pos={x,y};if(TAIL)trail.push({x,y,t:performance.now()});ask()};
const lift=()=>{pos=null;ask()};
function set(v){on=v;btn.setAttribute('aria-pressed',v);document.documentElement.classList.toggle('laser-on',v);
  if(v){document.body.append(cv);size();ask()}else{pos=null;trail=[];cv.remove()}}
btn.addEventListener('click',e=>{set(!on);if(on&&e.detail)move(e.clientX,e.clientY)});
addEventListener('resize',()=>on&&size());
// ใช้เมาส์: ชี้ไปพร้อมกับกดปุ่มหรือเลื่อนแถบได้  ใช้นิ้ว: แตะบนกราฟเพื่อชี้โดยกราฟไม่ขยับตาม
for(const n of['pointerdown','pointermove','pointerup'])addEventListener(n,e=>{
  if(!on)return;
  if(n==='pointerup'){if(e.pointerType==='touch')lift();return}
  move(e.clientX,e.clientY);
  if(e.pointerType==='touch'&&e.target.closest?.('svg,canvas')&&!e.target.closest('button,a'))e.stopPropagation();
},{capture:true,passive:true});
addEventListener('pointercancel',()=>on&&lift(),true);
document.documentElement.addEventListener('pointerleave',()=>on&&lift());
addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||e.repeat||e.target.matches?.('input:not([type=range]),textarea,select'))return;
  if(e.code==='KeyL')set(!on);else if(e.key==='Escape'&&on)set(false);
});
})();
