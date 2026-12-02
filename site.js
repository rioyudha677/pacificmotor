(()=>{const b=document.getElementById('burger'),m=document.getElementById('menu');if(b)b.addEventListener('click',()=>m.classList.toggle('open'));
document.addEventListener('click',e=>{const a=e.target.closest('.wa-link');if(!a)return;a.href=PM.waUrl(a.dataset.msg||'Halo Pacific Motor 3');a.target='_blank';a.rel='noopener'},true)})();
