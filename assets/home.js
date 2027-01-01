// ลิมิตที่อนันต์: f(x) = (2x + 1)/x เข้าใกล้ 2 เมื่อ x มากขึ้น แกน x ย่อลงให้เห็นจุดที่เลือกเสมอ
(()=>{
const $=i=>document.getElementById(i),r=$('xs'),f=x=>2+1/x,L=44,R=412,B=226,Y=y=>B-y*50;
const fmt=(v,d)=>v.toLocaleString('en-US',{maximumFractionDigits:d});
function draw(){
 const t=+r.value/20,x=+(10**t).toPrecision(2),W=x*1.25,X=v=>L+v/W*(R-L);
 const p=10**Math.floor(Math.log10(W)),m=W/p,h=(m<2?.5:m<5?1:2)*p;
 let g='',k='';for(const y of[1,2,3,4])g+=`<path d="M${L} ${Y(y)}H${R}"/>`;
 for(let v=h;v<=W*1.0001;v+=h){g+=`<path d="M${X(v)} 8V${B}"/>`;if(X(v)<R-(fmt(v,1).length*3.6)+6)k+=`<text x="${X(v)}" y="248">${fmt(v,1)}</text>`}
 $('grid').innerHTML=g;$('ticks').innerHTML=k;
 let d='';for(let q=L;q<=R;q+=.5){const v=(q-L)/(R-L)*W;if(v>0&&f(v)<=4.35)d+=(d?'L':'M')+q+' '+Y(f(v)).toFixed(2)}
 $('curve').setAttribute('d',d);$('drop').setAttribute('d',`M${X(x)} ${Y(f(x))+9}V${B}`);
 $('pt').setAttribute('cx',X(x));$('pt').setAttribute('cy',Y(f(x)));
 $('xv').textContent=fmt(x,1);
 const e=1/x,n=Math.max(0,Math.ceil(-Math.log10(e)))+1,s=+f(x).toFixed(n);$('fx').textContent=(Math.abs(s-f(x))>1e-12?'≈ ':'')+fmt(s,n);
 r.setAttribute('aria-valuetext','x เท่ากับ '+fmt(x,1))}
r.addEventListener('input',draw);draw();
})();
