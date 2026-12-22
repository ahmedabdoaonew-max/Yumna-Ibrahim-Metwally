document.querySelectorAll('.slider').forEach(s=>{
  const f=[...s.children], box=s.parentElement.nextElementSibling;
  const d=f.map(()=>box.appendChild(document.createElement('i')));
  let n=0;
  const show=k=>{f[n].classList.remove('on');d[n].classList.remove('on');n=k%f.length;f[n].classList.add('on');d[n].classList.add('on')};
  show(0);
  setInterval(()=>{if(zoom.hidden)show(n+1)},2000);
});
const zoom=document.getElementById('zoom');
document.querySelectorAll('figure img').forEach(i=>i.onclick=()=>{zoom.firstChild.src=i.src;zoom.hidden=false});
zoom.onclick=()=>zoom.hidden=true;
const seq=document.getElementById('seq'),list=['vid/v2.mp4','vid/v3.mp4'];
let now=0;
seq.addEventListener('ended',()=>{now=(now+1)%list.length;seq.src=list[now];seq.play().catch(()=>{})});
