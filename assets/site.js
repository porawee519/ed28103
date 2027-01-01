(()=>{
const root=document.currentScript.dataset.root||'';
const nav=document.querySelector('.main'),mb=document.querySelector('.menu');
mb&&mb.addEventListener('click',()=>mb.setAttribute('aria-expanded',nav.classList.toggle('open')));
// ค้นหาหัวข้อ
const box=document.querySelector('.search'),inp=box.querySelector('input'),out=box.querySelector('.hits');
const norm=s=>s.toLowerCase().replace(/\s+/g,'');
function find(){
 const q=norm(inp.value);out.replaceChildren();out.hidden=!q;if(!q)return[];
 const hit=SEARCH.filter(e=>(!e[4]||Date.now()>=Date.parse(e[4]))&&norm(e[0]+e[1]+(e[3]||'')).includes(q)).slice(0,12);
 for(const [t,s,u] of hit){const li=document.createElement('li'),a=document.createElement('a'),m=document.createElement('small');a.href=root+u;a.textContent=t;m.textContent=s;a.append(m);li.append(a);out.append(li)}
 if(!hit.length){const p=document.createElement('p');p.textContent='ไม่พบหัวข้อนี้ ลองคำสั้นลง เช่น ลิมิต หรือ อนุพันธ์';out.append(p)}
 return hit}
inp.addEventListener('input',find);inp.addEventListener('focus',find);
box.addEventListener('submit',e=>{e.preventDefault();const h=find();if(h.length)location.href=root+h[0][2]});
document.addEventListener('click',e=>{if(!box.contains(e.target))out.hidden=true});
box.addEventListener('keydown',e=>{if(e.key==='Escape')out.hidden=true});
// แสดงเมื่อถึงเวลาที่กำหนด: data-open = เริ่มแสดง, data-until = แสดงจนถึงเวลานั้น
const timed=()=>{let next=Infinity;const now=Date.now();document.querySelectorAll('[data-open],[data-until]').forEach(e=>{const t=Date.parse(e.dataset.open||e.dataset.until);e.hidden=e.dataset.open?now<t:now>=t;if(t>now)next=Math.min(next,t)});if(next<Infinity)setTimeout(timed,Math.min(next-now+500,3600000))};
timed();
document.querySelectorAll('[data-print]').forEach(b=>b.addEventListener('click',()=>print()));
})();
