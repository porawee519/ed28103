// ลิมิตที่อนันต์: f(x) = (2x + 1)/x เข้าใกล้ 2 เมื่อ x มากขึ้น ลากจุดบนกราฟหรือเลื่อนแถบได้
(()=>{
const $=i=>document.getElementById(i),r=$('xs'),svg=$('plot'),ends=[...document.querySelectorAll('.ends button')],f=x=>2+1/x,L=44,R=408,B=226,Y=y=>B-y*50;
if(!r||!svg)return;
const fmt=(v,d)=>v.toLocaleString('en-US',{maximumFractionDigits:d});
let W=10;
function axis(){
 const X=v=>L+v/W*(R-L);let g='',k='',d='';
 for(const y of[1,2,3,4])g+=`<path d="M${L} ${Y(y)}H${R}"/>`;
 for(const q of[.2,.4,.6,.8,1]){g+=`<path d="M${X(q*W)} 8V${B}"/>`;if(W<1e4||q===.4||q===1)k+=`<text x="${q===1?R+8:X(q*W)}" y="248" text-anchor="${q===1?'end':'middle'}">${fmt(q*W,0)}</text>`}
 $('grid').innerHTML=g;$('ticks').innerHTML=k;
 for(let q=L;q<=R;q+=.5){const v=(q-L)/(R-L)*W;if(v>0&&f(v)<=4.35)d+=(d?'L':'M')+q+' '+Y(f(v)).toFixed(2)}
 $('curve').setAttribute('d',d);
 ends.forEach(b=>b.setAttribute('aria-pressed',+b.dataset.w===W));draw()}
function draw(){
 const u=+r.value/100,x=+(u*W).toPrecision(6),px=L+u*(R-L),y=f(x);
 $('drop').setAttribute('d',`M${px} ${Y(y)+9}V${B}`);$('pt').setAttribute('cx',px);$('pt').setAttribute('cy',Y(y));$('hit').setAttribute('cx',px);$('hit').setAttribute('cy',Y(y));
 const n=Math.max(1,Math.ceil(Math.log10(x)))+1,s=+y.toFixed(n);
 $('xv').textContent=fmt(x,2);$('fx').textContent=(Math.abs(s-y)>1e-12?'≈ ':'')+fmt(s,n);
 r.setAttribute('aria-valuetext','x เท่ากับ '+fmt(x,2))}
r.addEventListener('input',draw);
ends.forEach(b=>b.addEventListener('click',()=>{W=+b.dataset.w;axis()}));
// ลากบนกราฟ: จุดตามตำแหน่งแนวนอนของเมาส์หรือนิ้ว
let drag=false;
const at=e=>{const m=svg.getScreenCTM(),x=(e.clientX-m.e)/m.a;r.value=(x-L)/(R-L)*100;draw()};
svg.addEventListener('pointerdown',e=>{if(e.button)return;drag=true;try{svg.setPointerCapture(e.pointerId)}catch{}at(e);e.preventDefault()});
svg.addEventListener('pointermove',e=>{if(drag)at(e)});
for(const n of['pointerup','pointercancel','lostpointercapture'])svg.addEventListener(n,()=>drag=false);
axis();
})();
