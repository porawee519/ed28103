(()=>{
const root=document.currentScript.dataset.root||'';
const nav=document.querySelector('.main'),mb=document.querySelector('.menu');
mb&&mb.addEventListener('click',()=>mb.setAttribute('aria-expanded',nav.classList.toggle('open')));
// ค้นหาหัวข้อ
const box=document.querySelector('.search'),inp=box.querySelector('input'),out=box.querySelector('.hits');
const norm=s=>s.toLowerCase().replace(/\s+/g,'');
function find(){
 const q=norm(inp.value);out.replaceChildren();out.hidden=!q;if(!q)return[];
 const hit=SEARCH.filter(e=>norm(e[0]+e[1]+(e[3]||'')).includes(q)).slice(0,12);
 for(const [t,s,u] of hit){const li=document.createElement('li'),a=document.createElement('a'),m=document.createElement('small');a.href=root+u;a.textContent=t;m.textContent=s;a.append(m);li.append(a);out.append(li)}
 if(!hit.length){const p=document.createElement('p');p.textContent='ไม่พบหัวข้อนี้ ลองคำสั้นลง เช่น ลิมิต หรือ อนุพันธ์';out.append(p)}
 return hit}
inp.addEventListener('input',find);inp.addEventListener('focus',find);
box.addEventListener('submit',e=>{e.preventDefault();const h=find();if(h.length)location.href=root+h[0][2]});
document.addEventListener('click',e=>{if(!box.contains(e.target))out.hidden=true});
box.addEventListener('keydown',e=>{if(e.key==='Escape')out.hidden=true});
document.querySelectorAll('[data-print]').forEach(b=>b.addEventListener('click',()=>print()));
})();
