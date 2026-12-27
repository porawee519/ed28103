// เส้นตัดกลายเป็นเส้นสัมผัสของ y = x² ที่ P(1, 1)
(()=>{
const s=document.getElementById('sec'),q=document.getElementById('q'),ql=document.getElementById('ql'),r=document.getElementById('h'),o=document.getElementById('slope'),hv=document.getElementById('hv');
const X=x=>40+(x+.4)*130,Y=y=>247.2-(y+.4)*43;
function draw(){
 const t=+r.value/100,h=+(1.2*Math.pow(10,-3*t)).toPrecision(2),x=1+h,m=2+h,l=v=>1+m*(v-1);
 s.setAttribute('x1',X(.32));s.setAttribute('y1',Y(l(.32)));s.setAttribute('x2',X(2.3));s.setAttribute('y2',Y(l(2.3)));
 q.setAttribute('cx',X(x));q.setAttribute('cy',Y(x*x));ql.setAttribute('x',X(x)-14);ql.setAttribute('y',Y(x*x)-9);ql.style.opacity=h<.12?0:1;
 hv.textContent=+h.toPrecision(2);o.textContent=+(m).toFixed(4)}
r.addEventListener('input',draw);draw();
})();
