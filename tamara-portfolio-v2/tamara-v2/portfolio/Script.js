const cur=document.getElementById('cursor'),ring=document.getElementById('cursorRing');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;cur.style.left=mx+'px';cur.style.top=my+'px'});
(function loop(){rx+=(mx-rx)*.12;ry+=(my-ry)*.12;ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(loop)})();
document.querySelectorAll('a,button').forEach(el=>{
  el.addEventListener('mouseenter',()=>{cur.style.width='6px';cur.style.height='6px';ring.style.width='56px';ring.style.height='56px';ring.style.opacity='.3'});
  el.addEventListener('mouseleave',()=>{cur.style.width='12px';cur.style.height='12px';ring.style.width='36px';ring.style.height='36px';ring.style.opacity='.5'});
});

// Stagger reveal
const els=document.querySelectorAll('.skill-cell,.proj-row,.edu-card');
const io=new IntersectionObserver(entries=>{
  entries.forEach((e,i)=>{if(e.isIntersecting){e.target.style.transition=`opacity .5s ease ${i*0.07}s, transform .5s ease ${i*0.07}s`;e.target.style.opacity='1';e.target.style.transform='translateY(0)'}});
},{threshold:.1});
els.forEach(el=>{el.style.opacity='0';el.style.transform='translateY(20px)';io.observe(el)});