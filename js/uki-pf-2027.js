(function(){
  const card=document.querySelector('.uki-pf');
  if(!card||document.documentElement.classList.contains('uki-pf-expired'))return;
  const layer=card.querySelector('.uki-pf__weather'),button=card.querySelector('.uki-pf__pause');
  const media=window.matchMedia('(prefers-reduced-motion: reduce)');
  if(media.matches||!layer||!button)return;
  // Vločky mají odlišné rychlosti, hloubku a směr; bez externích knihoven.
  for(let i=0;i<38;i++){
    const flake=document.createElement('span'),size=1.1+Math.random()*2.9,duration=9+Math.random()*16;
    flake.className='uki-pf__flake';
    flake.style.setProperty('--x',(Math.random()*100).toFixed(2)+'%');
    flake.style.setProperty('--size',size.toFixed(2)+'px');
    flake.style.setProperty('--alpha',(.23+Math.random()*.55).toFixed(2));
    flake.style.setProperty('--duration',duration.toFixed(2)+'s');
    flake.style.setProperty('--delay',(-Math.random()*duration).toFixed(2)+'s');
    flake.style.setProperty('--drift',(-35+Math.random()*85).toFixed(1)+'px');
    layer.appendChild(flake);
  }
  button.hidden=false;
  button.addEventListener('click',function(){
    const paused=card.dataset.paused!=='true';
    card.dataset.paused=String(paused);
    button.setAttribute('aria-pressed',String(paused));
    const label=paused?'Spustit animaci':'Pozastavit animaci';
    button.title=label;
    button.setAttribute('aria-label',label);
    button.textContent=paused?'▶':'Ⅱ';
  });
})();
