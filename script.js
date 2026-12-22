const progress=document.querySelector('.progress');
window.addEventListener('scroll',()=>{const h=document.documentElement.scrollHeight-innerHeight;progress.style.width=(h?scrollY/h*100:0)+'%'});
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const scene=document.querySelector('.scene');
scene?.addEventListener('mousemove',e=>{const r=scene.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;scene.querySelector('.card').style.transform=`rotateY(${x*18}deg) rotateX(${y*-14}deg)`});
scene?.addEventListener('mouseleave',()=>scene.querySelector('.card').style.transform='rotateY(-8deg)');
